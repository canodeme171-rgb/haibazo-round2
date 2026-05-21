from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
 
from app import crud, schemas
from app.database import get_db
 
router = APIRouter(prefix="/authors", tags=["Authors"])
 
 
@router.get("/", response_model=list[schemas.AuthorOut])
def get_authors(db: Session = Depends(get_db)):
    return crud.list_authors(db)
 
 
@router.post("/", response_model=schemas.AuthorOut)
def post_author(payload: schemas.AuthorCreate, db: Session = Depends(get_db)):
    return crud.create_author(db, payload)
 
 
@router.put("/{author_id}", response_model=schemas.AuthorOut)
def put_author(author_id: int, payload: schemas.AuthorUpdate, db: Session = Depends(get_db)):
    return crud.update_author(db, author_id, payload)
 
 
@router.delete("/{author_id}")
def remove_author(author_id: int, db: Session = Depends(get_db)):
    return crud.delete_author(db, author_id)
