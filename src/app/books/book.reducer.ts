import { createReducer, on } from "@ngrx/store";
import { AddBook, RemoveBook , AddBookSuccess, AddBookFailure} from "./book.actions";
import { Book } from "../models/book";

// export const initialState: ReadonlyArray<Book>=[];
export const initialState: Book[]=[];

export const BookReducer= createReducer(
    initialState,
    // on(AddBook, (state, {id, title,author} )=>[...state,{id, title, author}]),  earlier we were directly updating the state but know we new actions to handle
    on(AddBook, (state)=>{return state}),
    on(AddBookSuccess, (state, {id, title,author} )=>[...state,{id, title, author}]),
//     on(AddBookSuccess, (state, { id, title, author }) => {
//     // Check if we actually have data to prevent rendering empty rows
//     if (!id) return state; 
//     return [...state, { id, title, author }];
// }),
    on(AddBookFailure, (state, {error} )=>{
        console.log(error);
        return state; 
    }),
    

    on(RemoveBook, (state, {bookId})=>state.filter((book)=>{
        return book.id !== bookId
    })) 
);
