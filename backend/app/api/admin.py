from fastapi import APIRouter, Depends, Header, HTTPException, Query, status
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func, and_
from typing import List, Optional
from datetime import datetime, timedelta
from app.database import get_db
from app.dependencies.auth import get_current_admin_user
from app.models.user import User, UserRole
from app.models.course import Course
from app.models.enrollment import Enrollment
from app.models.quiz import QuizAttempt
from app.schemas.user import UserProfileResponse, UserStatsResponse
from app.schemas.auth import AdminCreateRequest, StudentCreateRequest
from app.config import settings
from app.utils.security import get_password_hash

router = APIRouter(prefix="/admin", tags=["Admin"])


def _format_time_ago(timestamp: datetime) -> str:
    """Convert timestamp to simple relative time text."""
    delta = datetime.utcnow() - timestamp
    minutes = int(delta.total_seconds() // 60)

    if minutes < 1:
        return "just now"
    if minutes < 60:
        return f"{minutes} minute{'s' if minutes != 1 else ''} ago"

    hours = minutes // 60
    if hours < 24:
        return f"{hours} hour{'s' if hours != 1 else ''} ago"

    days = hours // 24
    return f"{days} day{'s' if days != 1 else ''} ago"


def _format_change(current: int, previous: int) -> str:
    """Return percentage change string like +12.5%."""
    if previous <= 0:
        if current <= 0:
            return "0%"
        return "+100%"

    change = ((current - previous) / previous) * 100
    sign = "+" if change >= 0 else ""
    return f"{sign}{change:.1f}%"

@router.post("/create", status_code=status.HTTP_201_CREATED)
def create_admin_user(
    request: AdminCreateRequest,
    admin_create_secret: str = Header(default="", alias="X-Admin-Create-Secret"),
    db: Session = Depends(get_db),
    admin_user: User = Depends(get_current_admin_user)
):
    """Create a new admin user (requires admin auth + creation secret)."""
    configured_secret = settings.ADMIN_CREATE_SECRET

    if not configured_secret:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Admin creation is disabled. Configure ADMIN_CREATE_SECRET."
        )

    if admin_create_secret != configured_secret:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Invalid admin creation secret."
        )

    if request.password != request.confirm_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Passwords do not match."
        )

    existing_user = db.query(User).filter(User.email == request.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered."
        )

    new_admin = User(
        email=request.email,
        full_name=request.full_name,
        hashed_password=get_password_hash(request.password),
        role=UserRole.ADMIN
    )

    db.add(new_admin)
    db.commit()
    db.refresh(new_admin)

    return {
        "message": "Admin user created successfully.",
        "admin": {
            "id": new_admin.id,
            "email": new_admin.email,
            "full_name": new_admin.full_name,
            "role": new_admin.role.value
        }
    }

@router.get("/students", response_model=List[dict])
def get_all_students(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    status: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    admin_user: User = Depends(get_current_admin_user)
):
    """Get all students (admin only)"""
    query = db.query(User).filter(User.role == UserRole.STUDENT)
    
    if search:
        query = query.filter(
            (User.full_name.ilike(f"%{search}%")) |
            (User.email.ilike(f"%{search}%"))
        )
    
    total = query.count()
    students = query.offset(skip).limit(limit).all()
    
    result = []
    for student in students:
        # Get enrollment stats
        enrollments = db.query(Enrollment).filter(Enrollment.user_id == student.id).all()
        completed_courses = sum(1 for e in enrollments if e.is_completed)
        
        # Get latest activity
        latest_attempt = db.query(QuizAttempt).filter(
            QuizAttempt.user_id == student.id
        ).order_by(QuizAttempt.completed_at.desc()).first()
        
        # Determine status based on activity (simplified)
        student_status = "active"
        if latest_attempt and latest_attempt.completed_at:
            days_since_activity = (datetime.utcnow() - latest_attempt.completed_at).days
            if days_since_activity > 30:
                student_status = "inactive"
            elif days_since_activity > 7:
                student_status = "idle"
        else:
            student_status = "inactive"
        
        # Apply status filter
        if status and status.lower() != student_status:
            continue
        
        result.append({
            "id": student.id,
            "name": student.full_name,
            "email": student.email,
            "joined": student.created_at.strftime("Joined %b %d, %Y"),
            "enrolled": f"{len(enrollments)} Courses",
            "active_course": enrollments[0].course.title if enrollments else "None",
            "progress": enrollments[0].overall_progress if enrollments else 0,
            "status": student_status.upper(),
            "avatar": student.avatar_url
        })
    
    return result

@router.post("/students", status_code=status.HTTP_201_CREATED)
def create_student_user(
    request: StudentCreateRequest,
    db: Session = Depends(get_db),
    admin_user: User = Depends(get_current_admin_user)
):
    """Create a new student user (admin only)."""
    if request.password != request.confirm_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Passwords do not match."
        )

    existing_user = db.query(User).filter(User.email == request.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered."
        )

    new_student = User(
        email=request.email,
        full_name=request.full_name,
        hashed_password=get_password_hash(request.password),
        role=UserRole.STUDENT,
        is_active=True
    )

    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    return {
        "message": "Student created successfully.",
        "student": {
            "id": new_student.id,
            "email": new_student.email,
            "full_name": new_student.full_name,
            "role": new_student.role.value
        }
    }

@router.get("/students/{student_id}", response_model=dict)
def get_student_detail(
    student_id: int,
    db: Session = Depends(get_db),
    admin_user: User = Depends(get_current_admin_user)
):
    """Get detailed information about a specific student"""
    student = db.query(User).filter(
        User.id == student_id,
        User.role == UserRole.STUDENT
    ).first()
    
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    enrollments = db.query(Enrollment).filter(
        Enrollment.user_id == student.id
    ).options(joinedload(Enrollment.course)).all()
    
    # Calculate stats
    completed_courses = sum(1 for e in enrollments if e.is_completed)
    total_progress = sum(e.overall_progress for e in enrollments) / len(enrollments) if enrollments else 0
    
    # Get quiz performance
    quiz_attempts = db.query(QuizAttempt).filter(
        QuizAttempt.user_id == student.id
    ).all()
    avg_quiz_score = sum(a.score for a in quiz_attempts if a.score) / len(quiz_attempts) if quiz_attempts else 0
    
    enrolled_courses = []
    for enrollment in enrollments:
        enrolled_courses.append({
            "title": enrollment.course.title,
            "enrollment_date": enrollment.enrolled_at.strftime("%b %d, %Y"),
            "progress": enrollment.overall_progress,
            "status": "Completed" if enrollment.is_completed else "In Progress",
            "latest_activity": enrollment.last_accessed_at.strftime("%b %d, %Y") if enrollment.last_accessed_at else "Never"
        })
    
    return {
        "id": student.id,
        "name": student.full_name,
        "email": student.email,
        "joined": student.created_at.strftime("Joined %b %d, %Y • Seattle, WA"),
        "bio": student.bio,
        "avatar": student.avatar_url,
        "stats": {
            "courses_enrolled": len(enrollments),
            "courses_completed": completed_courses,
            "certificates_earned": completed_courses,
            "overall_progress": total_progress,
            "avg_quiz_score": avg_quiz_score
        },
        "enrolled_courses": enrolled_courses
    }

@router.get("/dashboard/stats")
def get_admin_dashboard_stats(
    db: Session = Depends(get_db),
    admin_user: User = Depends(get_current_admin_user)
):
    """Get dashboard statistics for admin"""
    now = datetime.utcnow()
    seven_days_ago = now - timedelta(days=7)
    fourteen_days_ago = now - timedelta(days=14)

    total_students = db.query(User).filter(User.role == UserRole.STUDENT).count()
    
    # Active learners (logged in or had activity in last 7 days)
    active_learners = db.query(QuizAttempt.user_id).join(
        User, QuizAttempt.user_id == User.id
    ).filter(
        User.role == UserRole.STUDENT,
        QuizAttempt.completed_at.isnot(None),
        QuizAttempt.completed_at >= seven_days_ago
    ).distinct().count()
    
    # Completed courses
    completed_courses = db.query(Enrollment).filter(
        Enrollment.is_completed == True
    ).count()
    
    # Certificates issued
    certificates_issued = db.query(Enrollment).filter(
        Enrollment.certificate_issued == True
    ).count()

    students_this_period = db.query(User).filter(
        User.role == UserRole.STUDENT,
        User.created_at >= seven_days_ago
    ).count()
    students_previous_period = db.query(User).filter(
        User.role == UserRole.STUDENT,
        User.created_at >= fourteen_days_ago,
        User.created_at < seven_days_ago
    ).count()

    active_this_period = db.query(QuizAttempt.user_id).join(
        User, QuizAttempt.user_id == User.id
    ).filter(
        User.role == UserRole.STUDENT,
        QuizAttempt.completed_at.isnot(None),
        QuizAttempt.completed_at >= seven_days_ago
    ).distinct().count()
    active_previous_period = db.query(QuizAttempt.user_id).join(
        User, QuizAttempt.user_id == User.id
    ).filter(
        User.role == UserRole.STUDENT,
        QuizAttempt.completed_at.isnot(None),
        QuizAttempt.completed_at >= fourteen_days_ago,
        QuizAttempt.completed_at < seven_days_ago
    ).distinct().count()

    completed_this_period = db.query(Enrollment).filter(
        Enrollment.is_completed == True,
        Enrollment.completed_at.isnot(None),
        Enrollment.completed_at >= seven_days_ago
    ).count()
    completed_previous_period = db.query(Enrollment).filter(
        Enrollment.is_completed == True,
        Enrollment.completed_at.isnot(None),
        Enrollment.completed_at >= fourteen_days_ago,
        Enrollment.completed_at < seven_days_ago
    ).count()

    certificates_this_period = db.query(Enrollment).filter(
        Enrollment.certificate_issued == True,
        Enrollment.completed_at.isnot(None),
        Enrollment.completed_at >= seven_days_ago
    ).count()
    certificates_previous_period = db.query(Enrollment).filter(
        Enrollment.certificate_issued == True,
        Enrollment.completed_at.isnot(None),
        Enrollment.completed_at >= fourteen_days_ago,
        Enrollment.completed_at < seven_days_ago
    ).count()
    
    # Course engagement data
    courses = db.query(Course).limit(4).all()
    engagement_data = []
    for course in courses:
        enrollments_count = db.query(Enrollment).filter(Enrollment.course_id == course.id).count()
        avg_progress = db.query(func.avg(Enrollment.overall_progress)).filter(
            Enrollment.course_id == course.id
        ).scalar() or 0
        
        engagement_data.append({
            "title": course.title,
            "score": round(avg_progress, 1),
            "tone": "strong" if avg_progress > 70 else "soft" if avg_progress > 50 else "dark"
        })
    
    # Recent activity (dynamic)
    recent_attempts = db.query(QuizAttempt).filter(
        QuizAttempt.completed_at.isnot(None)
    ).order_by(QuizAttempt.completed_at.desc()).limit(5).all()

    recent_activity = [
        {
            "message": f"{attempt.user.full_name} completed '{attempt.quiz.title}'",
            "time_ago": _format_time_ago(attempt.completed_at)
        }
        for attempt in recent_attempts
    ]
    
    return {
        "stats": {
            "total_students": total_students,
            "active_learners": active_learners,
            "completed_courses": completed_courses,
            "certificates_issued": certificates_issued,
            "trends": {
                "students": _format_change(students_this_period, students_previous_period),
                "active": _format_change(active_this_period, active_previous_period),
                "completed": _format_change(completed_this_period, completed_previous_period),
                "certificates": _format_change(certificates_this_period, certificates_previous_period)
            }
        },
        "engagement": engagement_data,
        "recent_activity": recent_activity
    }