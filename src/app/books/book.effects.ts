import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { BookService } from "./book-service";
import * as bookActions from  '../books/book.actions';
import { catchError, map, mergeMap,of } from "rxjs";
import { inject } from "@angular/core/primitives/di";



@Injectable()
export class BookEffects{

      addBook$;

  constructor(
    private actions$: Actions,
    private bookService: BookService
  ) {
    this.addBook$ = createEffect(() =>
      this.actions$.pipe(
        ofType(bookActions.AddBook),
        mergeMap((action) =>
          this.bookService.addBook(action).pipe(
            map(book =>
              bookActions.AddBookSuccess(book)
            ),
            catchError(error =>
              of(bookActions.AddBookFailure({ error }))
            )
          )
        )
      )
    );
  }

   

     // this effect that responsds to action:AddBooks
    // addBook$=createEffect(()=>this.action$.pipe(
    //     // it only listens to teh AddBook actions
    //     ofType(bookActions.AddBook),
    //     // it allows multiple concurrent "addBook" calls
    //     mergeMap((action)=>this.bookService.addBook(action)
    //     .pipe(
    //         // if addBook is successfull than this is called
    //         map(book=>bookActions.AddBookSuccess(book)),
    //         // in case of failure addBookFailure is invoked
    //         catchError((error)=>of(bookActions.AddBookFailure({error})))
    //     ))
    // ));

// addBook$ = createEffect(
//         (actions$ = inject(Actions), bookService = inject(BookService)) => 
//             actions$.pipe(
//                 ofType(bookActions.AddBook),
//                 mergeMap((action) => {
//                     // Spread the action to remove the 'type' property
//                     const { type, ...bookData } = action; 
//                     return bookService.addBook(bookData).pipe(
//                         map(book => bookActions.AddBookSuccess(book)),
//                         catchError((error) => of(bookActions.AddBookFailure({ error })))
//                     );
//                 })
//             ),
//         { functional: true } // If using newest NgRx, otherwise keep your constructor
//     );

//     // IF YOU WANT TO KEEP YOUR CONSTRUCTOR, DO THIS INSTEAD:
//     /*
//     addBook$ = createEffect(() => {
//         return this.action$.pipe( // Using the arrow function body ensures this runs later
//             ofType(bookActions.AddBook),
//             mergeMap(action => ... )
//         );
//     });
//     */

//     constructor(
//         private action$: Actions,
//         private bookService: BookService
//     ) {}
}