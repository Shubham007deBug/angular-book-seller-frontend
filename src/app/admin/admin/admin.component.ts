import { Component, OnInit, ViewChild } from '@angular/core';
import { Book } from 'src/app/models/book.model';
import { BookService } from 'src/app/services/book.service';
import { BookComponent } from '../book/book.component';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

bookList: Array<Book> = [];
selectedBook: Book = new Book();
errorMessage: string = '';

@ViewChild(BookComponent)child: BookComponent | undefined;

  constructor(private bookService: BookService) { }

  ngOnInit(): void {
    this.bookService.getAllBooks().subscribe((data: any) => {
      this.bookList = data;
    });
  }

  createBookRequest() {
    this.selectedBook = new Book();
    this.child?.showBookModal();
  }

  editBookRequest(book: Book) {
    this.selectedBook = Object.assign({}, book);
    this.child?.showBookModal();
  }

  saveBookWatcher(book: Book) {
    let itemIndex = this.bookList.findIndex(item => item.id === book.id);
    if (itemIndex !== -1) {
      this.bookList[itemIndex] = book;
    } else {
      this.bookList.push(book);
    }
  }

  deleteBookRequest(book: Book) {
    this.bookService.deleteBook(book).subscribe(
      (response: any) => {
        console.log('Book deleted successfully:', response);
        this.bookList = this.bookList.filter(item => item.id !== book.id);
      },
      (error: any) => {
        console.error('Error deleting book:', error);
        this.errorMessage = 'Failed to delete the book. Please try again.';
      }
    );
  }

}
