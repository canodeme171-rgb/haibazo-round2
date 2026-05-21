from pydantic_settings import BaseSettings
 
 
class Settings(BaseSettings):
    database_url: str = "postgresql+psycopg://bookreview:bookreview@localhost:5432/book_review"
 
    class Config:
        env_file = ".env"
 
 
settings = Settings()
