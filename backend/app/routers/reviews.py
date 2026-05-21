from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
 
from app import crud, schemas
from app.database import get_db
 
router = APIRouter(prefix="/reviews", tags=["Reviews"])
 
 
@router.get("/", response_model=list[schemas.ReviewOut])
def get_reviews(db: Session = Depends(get_db)):
    return crud.list_reviews(db)
 
 
@router.post("/", response_model=schemas.ReviewOut)
def post_review(payload: schemas.ReviewCreate, db: Session = Depends(get_db)):
    return crud.create_review(db, payload)
 
 
@router.put("/{review_id}", response_model=schemas.ReviewOut)
def put_review(review_id: int, payload: schemas.ReviewUpdate, db: Session = Depends(get_db)):
    return crud.update_review(db, review_id, payload)
 
 
@router.delete("/{review_id}")
def remove_review(review_id: int, db: Session = Depends(get_db)):
    return crud.delete_review(db, review_id)
