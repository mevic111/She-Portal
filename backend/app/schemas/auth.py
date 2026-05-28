from pydantic import BaseModel, EmailStr
from typing import Optional

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class RegisterRequest(BaseModel):
    email: EmailStr
    full_name: str
    password: str
    confirm_password: str

class AdminCreateRequest(BaseModel):
    email: EmailStr
    full_name: str
    password: str
    confirm_password: str

class StudentCreateRequest(BaseModel):
    email: EmailStr
    full_name: str
    password: str
    confirm_password: str

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"

class UserInfo(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    role: str
    is_active: bool
    bio: Optional[str] = None
    avatar_url: Optional[str] = None

class LoginResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str
    user: UserInfo

class RefreshTokenRequest(BaseModel):
    refresh_token: str