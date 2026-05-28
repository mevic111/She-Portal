from pydantic_settings import BaseSettings
from pydantic import ConfigDict
from typing import List, Optional
import json

class Settings(BaseSettings):
    # Database
    DATABASE_URL: str = "sqlite:///./she_portal.db"
    
    # JWT
    SECRET_KEY: str = "dev-secret-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    ADMIN_CREATE_SECRET: Optional[str] = None
    
    # App
    APP_NAME: str = "She-Portal API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False
    API_V1_PREFIX: str = "/api/v1"
    
    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:5173", "http://localhost:3000"]
    
    model_config = ConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()