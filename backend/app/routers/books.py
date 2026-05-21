from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
 
from app import crud, schemas
from app.database import get_db
 
router = APIRouter(prefix="/books", tags=["Books"])
 
 
@router.get("/", response_model=list[schemas.BookOut])
def get_books(db: Session = Depends(get_db)):
    return crud.list_books(db)
 
 
@router.post("/", response_model=schemas.BookOut)
def post_book(payload: schemas.BookCreate, db: Session = Depends(get_db)):
    return crud.create_book(db, payload)
 
 
@router.put("/{book_id}", response_model=schemas.BookOut)
def put_book(book_id: int, payload: schemas.BookUpdate, db: Session = Depends(get_db)):
    return crud.update_book(db, book_id, payload)
 
 
@router.delete("/{book_id}")
def remove_book(book_id: int, db: Session = Depends(get_db)):
    return crud.delete_book(db, book_id)
