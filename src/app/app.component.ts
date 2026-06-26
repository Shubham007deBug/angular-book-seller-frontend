import { Component } from '@angular/core';
import { User } from './models/user.model';
import { AuthenticationService } from './services/authentication.service';
import { Router } from '@angular/router';
import { Role } from './models/role.enum';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'angular-book-seller-angular12';

 currentUser: User | null = null;

  constructor(private authService: AuthenticationService,private router: Router) {
    this.authService.currentUser.subscribe(data=>{
      this.currentUser = data;
    });
  }

  isAdmin(){
    return this.currentUser?.role===Role.ADMIN;
  }
  logout(){
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}
