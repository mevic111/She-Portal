from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.dependencies.auth import get_current_active_user, get_current_user
from app.models.user import User
from app.models.enrollment import Enrollment
from app.models.quiz import QuizAttempt
from app.schemas.user import (
    UserProfileResponse, UserProfileUpdate, 
    PasswordChangeRequest, UserStatsResponse
)
from app.utils.security import verify_password, get_password_hash

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/me", response_model=UserProfileResponse)
def get_current_user_profile(current_user: User = Depends(get_current_active_user)):
    """Get current user's profile"""
    return UserProfileResponse(
        id=current_user.id,
        email=current_user.email,
        full_name=current_user.full_name,
        role=current_user.role.value,
        bio=current_user.bio,
        avatar_url=current_user.avatar_url,
        created_at=current_user.created_at
    )

@router.put("/me", response_model=UserProfileResponse)
def update_current_user_profile(
    update_data: UserProfileUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update current user's profile"""
    if update_data.full_name is not None:
        current_user.full_name = update_data.full_name
    if update_data.bio is not None:
        current_user.bio = update_data.bio
    if update_data.avatar_url is not None:
        current_user.avatar_url = update_data.avatar_url
    
    db.commit()
    db.refresh(current_user)
    
    return UserProfileResponse(
        id=current_user.id,
        email=current_user.email,
        full_name=current_user.full_name,
        role=current_user.role.value,
        bio=current_user.bio,
        avatar_url=current_user.avatar_url,
        created_at=current_user.created_at
    )

@router.post("/me/change-password")
def change_password(
    request: PasswordChangeRequest,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Change user's password"""
    # Verify current password
    if not verify_password(request.current_password, current_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Current password is incorrect"
        )
    
    # Check new password match
    if request.new_password != request.confirm_new_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New passwords do not match"
        )
    
    # Update password
    current_user.hashed_password = get_password_hash(request.new_password)
    db.commit()
    
    return {"message": "Password changed successfully"}

@router.get("/me/stats", response_model=UserStatsResponse)
def get_user_stats(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get user's learning statistics"""
    # Get enrollments
    enrollments = db.query(Enrollment).filter(Enrollment.user_id == current_user.id).all()
    
    courses_enrolled = len(enrollments)
    courses_completed = sum(1 for e in enrollments if e.is_completed)
    certificates_earned = sum(1 for e in enrollments if e.certificate_issued)
    overall_progress = sum(e.overall_progress for e in enrollments) / courses_enrolled if courses_enrolled > 0 else 0
    
    # Calculate total learning hours from completed lessons (simplified)
    # You can expand this based on actual lesson completion data
    total_learning_hours = courses_completed * 10  # Placeholder calculation
    
    return UserStatsResponse(
        courses_enrolled=courses_enrolled,
        courses_completed=courses_completed,
        certificates_earned=certificates_earned,
        overall_progress=overall_progress,
        total_learning_hours=total_learning_hours
    )