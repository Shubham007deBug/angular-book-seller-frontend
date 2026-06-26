import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { faUserCircle } from '@fortawesome/free-regular-svg-icons';
import { User } from 'src/app/models/user.model';
import { AuthenticationService } from 'src/app/services/authentication.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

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
  register(){
    this.authService.register(this.user).subscribe(data=>{
      this.router.navigate(['/login']);
    },err=>{
      if(err?.status===409){
        this.errorMessage="Username already exists. Please choose a different username.";
      }else{
        this.errorMessage="An Unexpected error occurred.Error details: "+err?.errormessage;
        console.log(err);
      }
    });


    
  }
}
