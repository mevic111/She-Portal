from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func
from typing import List, Optional
from app.database import get_db
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.models.course import Course, Module
from app.models.lesson import Lesson, LessonProgress
from app.models.enrollment import Enrollment
from app.schemas.course import (
    CourseBase, CourseDetailResponse, CourseListResponse,
    ModuleWithLessons, LessonBase, EnrollmentResponse
)

router = APIRouter(prefix="/courses", tags=["Courses"])

@router.get("/", response_model=CourseListResponse)
def get_courses(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    category: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Get list of courses with filtering"""
    query = db.query(Course).filter(Course.is_published == True)
    
    if category:
        query = query.filter(Course.category == category)
    
    if search:
        query = query.filter(
            (Course.title.ilike(f"%{search}%")) |
            (Course.description.ilike(f"%{search}%"))
        )
    
    total = query.count()
    courses = query.offset(skip).limit(limit).all()
    
    # Get user's enrollments to mark progress
    enrollments = {
        e.course_id: e.overall_progress 
        for e in db.query(Enrollment).filter(Enrollment.user_id == current_user.id).all()
    }
    
    course_list = []
    for course in courses:
        course_base = CourseBase(
            id=course.id,
            title=course.title,
            description=course.description,
            category=course.category,
            level=course.level,
            duration_hours=course.duration_hours,
            price=course.price,
            discount_price=course.discount_price,
            rating=course.rating,
            rating_count=course.rating_count,
            instructor_name=course.instructor_name,
            instructor_title=course.instructor_title,
            instructor_bio=course.instructor_bio,
            instructor_avatar=course.instructor_avatar,
            thumbnail_url=course.thumbnail_url,
            what_you_learn=course.what_you_learn
        )
        course_list.append(course_base)
    
    return CourseListResponse(
        courses=course_list,
        total=total,
        page=skip // limit + 1,
        per_page=limit
    )

@router.get("/{course_id}", response_model=CourseDetailResponse)
def get_course_detail(
    course_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Get detailed course information including modules and lessons"""
    course = db.query(Course).filter(Course.id == course_id, Course.is_published == True).first()
    
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Get modules with lessons
    modules = db.query(Module).filter(Module.course_id == course_id).order_by(Module.order).all()
    
    # Get lesson progress for user
    lesson_ids = [lesson.id for module in modules for lesson in module.lessons]
    progress_records = {
        p.lesson_id: p.is_completed 
        for p in db.query(LessonProgress).filter(
            LessonProgress.user_id == current_user.id,
            LessonProgress.lesson_id.in_(lesson_ids)
        ).all()
    }
    
    modules_with_lessons = []
    for module in modules:
        lessons = []
        for lesson in module.lessons:
            lessons.append(LessonBase(
                id=lesson.id,
                title=lesson.title,
                description=lesson.description,
                video_url=lesson.video_url,
                video_duration=lesson.video_duration,
                order=lesson.order,
                is_completed=progress_records.get(lesson.id, False)
            ))
        module_quiz = module.quizzes[0] if module.quizzes else None
        modules_with_lessons.append(ModuleWithLessons(
            id=module.id,
            title=module.title,
            description=module.description,
            order=module.order,
            quiz_id=module_quiz.id if module_quiz else None,
            lessons=lessons
        ))
    
    # Check enrollment status
    enrollment = db.query(Enrollment).filter(
        Enrollment.user_id == current_user.id,
        Enrollment.course_id == course_id
    ).first()
    
    enrollment_status = "enrolled" if enrollment else "not_enrolled"
    overall_progress = enrollment.overall_progress if enrollment else 0
    
    return CourseDetailResponse(
        id=course.id,
        title=course.title,
        description=course.description,
        category=course.category,
        level=course.level,
        duration_hours=course.duration_hours,
        price=course.price,
        discount_price=course.discount_price,
        rating=course.rating,
        rating_count=course.rating_count,
        instructor_name=course.instructor_name,
        instructor_title=course.instructor_title,
        instructor_bio=course.instructor_bio,
        instructor_avatar=course.instructor_avatar,
        thumbnail_url=course.thumbnail_url,
        what_you_learn=course.what_you_learn,
        modules=modules_with_lessons,
        enrollment_status=enrollment_status,
        overall_progress=overall_progress
    )

@router.post("/{course_id}/enroll")
def enroll_in_course(
    course_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Enroll user in a course"""
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    existing_enrollment = db.query(Enrollment).filter(
        Enrollment.user_id == current_user.id,
        Enrollment.course_id == course_id
    ).first()
    
    if existing_enrollment:
        raise HTTPException(status_code=400, detail="Already enrolled in this course")
    
    enrollment = Enrollment(
        user_id=current_user.id,
        course_id=course_id
    )
    
    db.add(enrollment)
    db.commit()
    
    return {"message": "Successfully enrolled in course"}

@router.get("/me/enrollments", response_model=List[EnrollmentResponse])
def get_my_enrollments(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Get user's enrolled courses"""
    enrollments = db.query(Enrollment).filter(
        Enrollment.user_id == current_user.id
    ).all()
    
    result = []
    for enrollment in enrollments:
        result.append(EnrollmentResponse(
            id=enrollment.id,
            course_id=enrollment.course_id,
            course_title=enrollment.course.title,
            enrolled_at=enrollment.enrolled_at,
            overall_progress=enrollment.overall_progress,
            is_completed=enrollment.is_completed,
            certificate_issued=enrollment.certificate_issued
        ))
    
    return result