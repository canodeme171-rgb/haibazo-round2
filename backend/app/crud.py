from fastapi import HTTPException
from sqlalchemy.orm import Session, joinedload
 
from app import models, schemas
 
 
def list_authors(db: Session):
    authors = db.query(models.Author).all()
    return [
        schemas.AuthorOut(id=author.id, name=author.name, books_count=len(author.books))
        for author in authors
    ]
 
 
def create_author(db: Session, payload: schemas.AuthorCreate):
    author = models.Author(name=payload.name)
    db.add(author)
    db.commit()
    db.refresh(author)
    return schemas.AuthorOut(id=author.id, name=author.name, books_count=0)
 
 
def update_author(db: Session, author_id: int, payload: schemas.AuthorUpdate):
    author = db.get(models.Author, author_id)
    if not author:
        raise HTTPException(status_code=404, detail="Author not found")
    author.name = payload.name
    db.commit()
    db.refresh(author)
    return schemas.AuthorOut(id=author.id, name=author.name, books_count=len(author.books))
 
 
def delete_author(db: Session, author_id: int):
    author = db.get(models.Author, author_id)
    if not author:
        raise HTTPException(status_code=404, detail="Author not found")
    db.delete(author)
    db.commit()
    return {"message": "Author deleted"}
 
 
def list_books(db: Session):
    books = db.query(models.Book).options(joinedload(models.Book.author)).all()
    return [
        schemas.BookOut(
            id=book.id,
            title=book.title,
            author_id=book.author_id,
            author_name=book.author.name,
        )
        for book in books
    ]
 
 
def create_book(db: Session, payload: schemas.BookCreate):
    author = db.get(models.Author, payload.author_id)
    if not author:
        raise HTTPException(status_code=404, detail="Author not found")
    book = models.Book(title=payload.title, author_id=payload.author_id)
    db.add(book)
    db.commit()
    db.refresh(book)
    return schemas.BookOut(
        id=book.id,
        title=book.title,
        author_id=book.author_id,
        author_name=author.name,
    )
 
 
def update_book(db: Session, book_id: int, payload: schemas.BookUpdate):
    book = db.get(models.Book, book_id)
    author = db.get(models.Author, payload.author_id)
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    if not author:
        raise HTTPException(status_code=404, detail="Author not found")
    book.title = payload.title
    book.author_id = payload.author_id
    db.commit()
    db.refresh(book)
    return schemas.BookOut(
        id=book.id,
        title=book.title,
        author_id=book.author_id,
        author_name=author.name,
    )
 
 
def delete_book(db: Session, book_id: int):
    book = db.get(models.Book, book_id)
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    db.delete(book)
    db.commit()
    return {"message": "Book deleted"}
 
 
def list_reviews(db: Session):
    reviews = (
        db.query(models.Review)
        .options(joinedload(models.Review.book).joinedload(models.Book.author))
        .all()
    )
    return [
        schemas.ReviewOut(
            id=review.id,
            book_id=review.book_id,
            content=review.content,
            book_title=review.book.title,
            author_name=review.book.author.name,
        )
        for review in reviews
    ]
 
 
def create_review(db: Session, payload: schemas.ReviewCreate):
    book = db.get(models.Book, payload.book_id)
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    review = models.Review(book_id=payload.book_id, content=payload.content)
    db.add(review)
    db.commit()
    db.refresh(review)
    return schemas.ReviewOut(
        id=review.id,
        book_id=review.book_id,
        content=review.content,
        book_title=book.title,
        author_name=book.author.name,
    )
 
 
def update_review(db: Session, review_id: int, payload: schemas.ReviewUpdate):
    review = db.get(models.Review, review_id)
    book = db.get(models.Book, payload.book_id)
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    review.book_id = payload.book_id
    review.content = payload.content
    db.commit()
    db.refresh(review)
    return schemas.ReviewOut(
        id=review.id,
        book_id=review.book_id,
        content=review.content,
        book_title=book.title,
        author_name=book.author.name,
    )
 
 
def delete_review(db: Session, review_id: int):
    review = db.get(models.Review, review_id)
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    db.delete(review)
    db.commit()
    return {"message": "Review deleted"}
