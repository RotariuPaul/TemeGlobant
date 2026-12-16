from fastapi import FastAPI,HTTPException,Response,Query
from pydantic import BaseModel,Field
from typing import Literal

class BookCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    author: str = Field(min_length=1, max_length=200)
    year: int | None = Field(default=None, ge=1, le=2100)

class Book(BookCreate):
    id: int
    read: bool = False

class BookUpdate(BaseModel):
    title: str | None = None
    author: str | None = None
    year: int | None = None
    read: bool | None = None
app=FastAPI(title='Book API')

@app.get('/')
def home():
    return {'messsage':'Book API'}

@app.get('/health')
def health():
    return {'status':'ok'}

BOOKS = [
{"id": 1, "title": "Dune", "author": "Frank Herbert", "year": 1965, "read":
False},
{"id": 2, "title": "Neuromancer", "author": "William Gibson", "year": 1984,
"read": True},
{"id": 3, "title": "Snow Crash", "author": "Neal Stephenson", "year": 1992,
"read": True},
]

@app.get('/books')
def getBooks(
        author: str=None,
        q :str=None,
        read: bool=None,
        limit: int =Query(default=50,ge=1),
        sortBy: Literal['id','title']= 'id'
):
    results=BOOKS
    if author:
        results=[
                book for book in BOOKS
                if author.lower() in book['author'].lower()
            ]
    if q:
        results=[
            book for book in results
            if q.lower() in book['title'].lower()
            or q.lower() in book['author'].lower()
        ]

    if read is not None:
        results=[
            book for book in results
            if book['read']==read
        ]
    results=sorted(results,key=lambda book:book[sortBy])
    return results[:limit]

@app.get('/books/{book_id}')
def getBook(book_id: int):
    for book in BOOKS:
        if book['id']== book_id:
            return book

    raise HTTPException(status_code=404,detail='Book not found')

@app.post('/books',status_code=201)
def createBook(book: BookCreate,response: Response):
    newBook=Book(
        id=max((book['id'] for book in BOOKS),default=0)+1,
        title=book.title,
        author=book.author,
        year=book.year

    )

    BOOKS.append(newBook.model_dump())
    response.headers['Location']=f"/books/{newBook.id}"

    return newBook

@app.patch('/books/{book_id}')
def updateBook(book_id: int, bookUpdate:BookUpdate):
    for book in BOOKS:
        if book['id']==book_id:
            updateData=bookUpdate.model_dump(exclude_unset=True)
            if not updateData:
                raise HTTPException(status_code=400,detail='No fields to update')
            book.update(updateData)
            return book

    raise HTTPException(status_code=404,detail='Book not found')

@app.delete('/books/{book_id}',status_code=204)
def deleteBook(book_id: int):
    for book in BOOKS:
        if book['id']==book_id:
            BOOKS.remove(book)
            return Response(status_code=204)
    raise HTTPException(status_code=404,detail='Book not found')

@app.get('/stats')
def getStats():
    total=len(BOOKS)
    read=sum(1 for book in BOOKS if book['read'])
    unread=total-read

    return  {
        'total': total,
        'read': read,
        'unread': unread
    }

@app.get('/about')
def getAbout():
    return {
        'name':'Rotariu Paul',
        'project':'Book API'
    }