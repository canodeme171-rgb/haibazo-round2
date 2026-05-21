from pydantic import BaseModel
 
 
class AuthorBase(BaseModel):
    name: str
 
 
class AuthorCreate(AuthorBase):
    pass
 
 
class AuthorUpdate(AuthorBase):
    pass
 
 
class AuthorOut(AuthorBase):
    id: int
    books_count: int = 0
 
    class Config:
        from_attributes = True
 
 
class BookBase(BaseModel):
    title: str
    author_id: int
 
 
class BookCreate(BookBase):
    pass
 
 
class BookUpdate(BookBase):
    pass
 
 
class BookOut(BookBase):
    id: int
    author_name: str
 
    class Config:
        from_attributes = True
 
 
class ReviewBase(BaseModel):
    book_id: int
    content: str
 
 
class ReviewCreate(ReviewBase):
    pass
 
 
class ReviewUpdate(ReviewBase):
    pass
 
 
class ReviewOut(ReviewBase):
    id: int
    book_title: str
    author_name: str
 
    class Config:
        from_attributes = True
