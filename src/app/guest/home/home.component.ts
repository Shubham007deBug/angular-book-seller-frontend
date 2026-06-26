import { Component, OnInit } from '@angular/core';
import { faBook } from '@fortawesome/free-solid-svg-icons';
import { Book } from 'src/app/models/book.model';
import { Purchase } from 'src/app/models/purchase.model';
import { AuthenticationService } from 'src/app/services/authentication.service';
import { BookService } from 'src/app/services/book.service';
import { PurchaseService } from 'src/app/services/purchase.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  bookList: Array<Book> = [];
  faBook = faBook;
  errorMessage: string = '';
  infoMessage: string = '';

  constructor(private auth: AuthenticationService,
    private bookService: BookService,
    private PurchaseService: PurchaseService) { }

  ngOnInit(): void {
    this.bookService.getAllBooks().subscribe({
      next: (data) => {
        this.bookList = data;
      }
    });
  }

  purchase(item: Book) {
    if(!this.auth.currentUserValue?.id) {
      this.errorMessage = 'Please log in to purchase a book.';
      return;
    
  }

  const purchase = new Purchase(this.auth.currentUserValue.id, item.id, item.price);
  this.PurchaseService.savePurchase(purchase).subscribe({
    next: (data) => {
      this.infoMessage = 'Purchase successful!';
    },
    error: (err) => {
      this.errorMessage = 'Purchase failed. Please try again.';
      console.log('Purchase error:', err);
    }
  });

}
  }
