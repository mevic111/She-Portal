from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from typing import Dict, List
from app.database import get_db
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.models.quiz import Quiz, Question, QuizAttempt
from app.models.enrollment import Enrollment
from app.schemas.quiz import (
    QuizStartResponse, QuizSubmitRequest, QuizSubmitResponse,
    QuestionResponse, QuestionOption, QuizResultResponse
)

router = APIRouter(prefix="/quizzes", tags=["Quizzes"])
COURSE_COMPLETION_SCORE = 60

@router.get("/{quiz_id}/start", response_model=QuizStartResponse)
def start_quiz(
    quiz_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Start a quiz and get questions"""
    quiz = db.query(Quiz).filter(Quiz.id == quiz_id).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")
    
    # Check if user is enrolled in the course
    enrollment = db.query(Enrollment).filter(
        Enrollment.user_id == current_user.id,
        Enrollment.course_id == quiz.module.course_id
    ).first()
    
    if not enrollment:
        raise HTTPException(status_code=403, detail="Must be enrolled in the course")
    
    # Create attempt
    attempt = QuizAttempt(
        user_id=current_user.id,
        quiz_id=quiz_id,
        started_at=datetime.utcnow()
    )
    db.add(attempt)
    db.commit()
    db.refresh(attempt)
    
    # Get questions
    questions = db.query(Question).filter(Question.quiz_id == quiz_id).order_by(Question.order).all()
    
    question_responses = []
    for q in questions:
        options = [QuestionOption(key=opt["key"], text=opt["text"]) for opt in q.options]
        question_responses.append(QuestionResponse(
            id=q.id,
            text=q.text,
            options=options,
            order=q.order
        ))
    
    return QuizStartResponse(
        quiz_id=quiz.id,
        title=quiz.title,
        description=quiz.description,
        questions=question_responses,
        time_limit_minutes=quiz.time_limit_minutes,
        attempt_id=attempt.id
    )

@router.post("/attempt/{attempt_id}/submit", response_model=QuizSubmitResponse)
def submit_quiz(
    attempt_id: int,
    request: QuizSubmitRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Submit quiz answers and get score"""
    attempt = db.query(QuizAttempt).filter(
        QuizAttempt.id == attempt_id,
        QuizAttempt.user_id == current_user.id
    ).first()
    
    if not attempt:
        raise HTTPException(status_code=404, detail="Quiz attempt not found")
    
    if attempt.completed_at:
        raise HTTPException(status_code=400, detail="Quiz already submitted")
    
    # Get all questions for this quiz
    questions = db.query(Question).filter(Question.quiz_id == attempt.quiz_id).all()
    question_dict = {q.id: q for q in questions}
    
    # Calculate score
    correct_count = 0
    total_questions = len(questions)
    
    for q_id, answer in request.answers.items():
        if q_id in question_dict and question_dict[q_id].correct_answer == answer:
            correct_count += 1
    
    score = (correct_count / total_questions) * 100 if total_questions > 0 else 0
    passed = score >= attempt.quiz.passing_score
    
    # Update attempt
    attempt.score = score
    attempt.passed = passed
    attempt.answers = request.answers
    attempt.completed_at = datetime.utcnow()

    # Mark enrollment completed when quiz score reaches threshold.
    if score >= COURSE_COMPLETION_SCORE:
        course_id = attempt.quiz.module.course_id
        enrollment = db.query(Enrollment).filter(
            Enrollment.user_id == current_user.id,
            Enrollment.course_id == course_id
        ).first()
        if enrollment:
            enrollment.overall_progress = 100
            enrollment.is_completed = True
            if not enrollment.completed_at:
                enrollment.completed_at = datetime.utcnow()
    
    db.commit()
    
    return QuizSubmitResponse(
        attempt_id=attempt.id,
        score=score,
        passed=passed,
        correct_count=correct_count,
        total_questions=total_questions,
        message="Quiz completed successfully!" if passed else "Keep practicing! You can retake the quiz."
    )

@router.get("/attempt/{attempt_id}/result", response_model=QuizResultResponse)
def get_quiz_result(
    attempt_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Get quiz result details"""
    attempt = db.query(QuizAttempt).filter(
        QuizAttempt.id == attempt_id,
        QuizAttempt.user_id == current_user.id
    ).first()
    
    if not attempt:
        raise HTTPException(status_code=404, detail="Quiz attempt not found")
    
    return QuizResultResponse(
        attempt_id=attempt.id,
        quiz_title=attempt.quiz.title,
        score=attempt.score,
        passed=attempt.passed,
        correct_count=attempt.correct_count if hasattr(attempt, 'correct_count') else 0,
        total_questions=len(attempt.quiz.questions),
        completed_at=attempt.completed_at,
        time_spent_minutes=None
    )