from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None

class PasswordChangeRequest(BaseModel):
    current_password: str
    new_password: str
    confirm_new_password: str

class UserProfileResponse(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    role: str
    bio: Optional[str] = None
    avatar_url: Optional[str] = None
    created_at: datetime

class UserStatsResponse(BaseModel):
    courses_enrolled: int
    courses_completed: int
    certificates_earned: int
    overall_progress: float
    total_learning_hours: float