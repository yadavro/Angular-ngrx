import { Component } from '@angular/core';
import { Store,select } from '@ngrx/store';
import { Book } from '../models/book';
import { AddBook, RemoveBook } from '../books/book.actions';
import { Observable } from 'rxjs';
import { AppState } from '../app.state';

@Component({
  selector: 'app-book-list',
  standalone: false,
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {

  // its an convention to tell it is of type observable
  books$: Observable<Book[]>;

  constructor(
    // if we use the commented Store convention then we will have to make sure AppState is allways alligned for the name we have used
    // private store: Store<{books: Book[]}>
    private store: Store<AppState>
  ){
    this.books$=store.pipe(select('book'));
  }

  addBook(id: string, title: string, author: string){
    this.store.dispatch(AddBook({id,title,author}));
  }

  removeBook(bookId: string){
    this.store.dispatch(RemoveBook({bookId}));
  }

}
