from fastapi import APIRouter, Depends, HTTPException, Query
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

router = APIRouter(prefix="/admin", tags=["Admin"])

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
    total_students = db.query(User).filter(User.role == UserRole.STUDENT).count()
    
    # Active learners (logged in or had activity in last 7 days)
    seven_days_ago = datetime.utcnow() - timedelta(days=7)
    active_learners = db.query(QuizAttempt).filter(
        QuizAttempt.completed_at >= seven_days_ago
    ).distinct(QuizAttempt.user_id).count()
    
    # Completed courses
    completed_courses = db.query(Enrollment).filter(
        Enrollment.is_completed == True
    ).count()
    
    # Certificates issued
    certificates_issued = db.query(Enrollment).filter(
        Enrollment.certificate_issued == True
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
    
    # Recent activity
    recent_attempts = db.query(QuizAttempt).order_by(
        QuizAttempt.completed_at.desc()
    ).limit(5).all()
    
    recent_activity = []
    for attempt in recent_attempts:
        if attempt.completed_at:
            recent_activity.append({
                "message": f"{attempt.user.full_name} completed '{attempt.quiz.title}'",
                "time": attempt.completed_at
            })
    
    return {
        "stats": {
            "total_students": total_students,
            "active_learners": active_learners,
            "completed_courses": completed_courses,
            "certificates_issued": certificates_issued,
            "trends": {"students": "+12%", "active": "+5.4%", "completed": "+8%", "certificates": "+15%"}
        },
        "engagement": engagement_data,
        "recent_activity": [
            {
                "message": f"Sarah J. started 'UI Fundamentals'",
                "time_ago": "2 minutes ago"
            },
            {
                "message": f"Elena R. completed 'Leadership 101'",
                "time_ago": "1 hour ago"
            }
        ]
    }