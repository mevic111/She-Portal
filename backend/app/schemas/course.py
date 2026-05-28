from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class ModuleBase(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    order: int

class LessonBase(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    video_url: Optional[str] = None
    video_duration: Optional[int] = None
    order: int
    is_completed: Optional[bool] = False

class ModuleWithLessons(ModuleBase):
    quiz_id: Optional[int] = None
    lessons: List[LessonBase] = []

class CourseBase(BaseModel):
    id: int
    title: str
    description: str
    category: str
    level: str
    duration_hours: int
    price: float
    discount_price: Optional[float] = None
    rating: float
    rating_count: int
    instructor_name: str
    instructor_title: str
    instructor_bio: Optional[str] = None
    instructor_avatar: Optional[str] = None
    thumbnail_url: Optional[str] = None
    what_you_learn: Optional[str] = None

class CourseDetailResponse(CourseBase):
    modules: List[ModuleWithLessons] = []
    enrollment_status: Optional[str] = None
    overall_progress: Optional[float] = None

class CourseListResponse(BaseModel):
    courses: List[CourseBase]
    total: int
    page: int
    per_page: int

class EnrollmentResponse(BaseModel):
    id: int
    course_id: int
    course_title: str
    enrolled_at: datetime
    overall_progress: float
    is_completed: bool
    certificate_issued: bool