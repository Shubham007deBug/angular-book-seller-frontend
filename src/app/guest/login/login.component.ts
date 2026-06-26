import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { faUserCircle } from '@fortawesome/free-regular-svg-icons';
import { User } from 'src/app/models/user.model';
import { AuthenticationService } from 'src/app/services/authentication.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
user:User=new User();
  faUser=faUserCircle;
  errorMessage:string="";


  constructor(private authService: AuthenticationService,private router: Router) { }

  ngOnInit(): void {
    if(this.authService.currentUserValue?.id){ 
      this.router.navigate(['/profile']);
      return;
    }
  }
  login(){
    this.authService.login(this.user).subscribe(data=>{
      this.router.navigate(['/profile']);
    },err=>{
      this.errorMessage=" Username or password is incorrect. Please try again.";
        console.log(err);
      })
    }
  }

