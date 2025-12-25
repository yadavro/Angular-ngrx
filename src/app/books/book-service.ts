import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { Book } from '../models/book';
import { AddBook, RemoveBook } from '../books/book.actions';

@Injectable({
  providedIn: 'root',
})
export class BookService {

  addBook(book: Book): Observable<Book>{
    const err= new Error('test')
    return throwError(()=>err)
    return of(book);
  }
  
}
