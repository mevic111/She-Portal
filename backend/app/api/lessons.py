from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from app.database import get_db
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.models.lesson import Lesson, LessonProgress
from app.models.enrollment import Enrollment

router = APIRouter(prefix="/lessons", tags=["Lessons"])

@router.post("/{lesson_id}/complete")
def mark_lesson_complete(
    lesson_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Mark a lesson as complete"""
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")
    
    # Check if user is enrolled in the course
    enrollment = db.query(Enrollment).filter(
        Enrollment.user_id == current_user.id,
        Enrollment.course_id == lesson.module.course_id
    ).first()
    
    if not enrollment:
        raise HTTPException(status_code=403, detail="Must be enrolled in the course")
    
    # Update or create progress record
    progress = db.query(LessonProgress).filter(
        LessonProgress.user_id == current_user.id,
        LessonProgress.lesson_id == lesson_id
    ).first()
    
    if not progress:
        progress = LessonProgress(
            user_id=current_user.id,
            lesson_id=lesson_id,
            is_completed=True,
            completed_at=datetime.utcnow()
        )
        db.add(progress)
    else:
        progress.is_completed = True
        progress.completed_at = datetime.utcnow()
    
    # Update overall course progress
    course_id = lesson.module.course_id
    total_lessons = db.query(Lesson).join(Lesson.module).filter(
        Lesson.module.has(course_id=course_id)
    ).count()
    
    completed_lessons = db.query(LessonProgress).join(Lesson).join(Lesson.module).filter(
        LessonProgress.user_id == current_user.id,
        Lesson.module.has(course_id=course_id),
        LessonProgress.is_completed == True
    ).count()
    
    overall_progress = (completed_lessons / total_lessons * 100) if total_lessons > 0 else 0
    
    enrollment.overall_progress = overall_progress
    if overall_progress == 100 and not enrollment.is_completed:
        enrollment.is_completed = True
        enrollment.completed_at = datetime.utcnow()
    
    db.commit()
    
    return {
        "message": "Lesson marked as complete",
        "course_progress": overall_progress
    }

@router.post("/{lesson_id}/progress")
def update_lesson_progress(
    lesson_id: int,
    position: float,  # in seconds
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Update video watch position for a lesson"""
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")
    
    progress = db.query(LessonProgress).filter(
        LessonProgress.user_id == current_user.id,
        LessonProgress.lesson_id == lesson_id
    ).first()
    
    if not progress:
        progress = LessonProgress(
            user_id=current_user.id,
            lesson_id=lesson_id,
            last_position=position
        )
        db.add(progress)
    else:
        progress.last_position = position
    
    db.commit()
    
    return {"message": "Progress updated", "position": position}