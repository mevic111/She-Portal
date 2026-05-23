from pydantic import BaseModel
from typing import Optional, List, Dict
from datetime import datetime

class QuestionOption(BaseModel):
    key: str
    text: str

class QuestionResponse(BaseModel):
    id: int
    text: str
    options: List[QuestionOption]
    order: int

class QuizStartResponse(BaseModel):
    quiz_id: int
    title: str
    description: Optional[str]
    questions: List[QuestionResponse]
    time_limit_minutes: Optional[int]
    attempt_id: int

class QuizSubmitRequest(BaseModel):
    answers: Dict[int, str]  # question_id -> selected answer key

class QuizSubmitResponse(BaseModel):
    attempt_id: int
    score: float
    passed: bool
    correct_count: int
    total_questions: int
    message: str

class QuizResultResponse(BaseModel):
    attempt_id: int
    quiz_title: str
    score: float
    passed: bool
    correct_count: int
    total_questions: int
    completed_at: datetime
    time_spent_minutes: Optional[int]