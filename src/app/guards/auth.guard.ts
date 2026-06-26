import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { AuthenticationService } from '../services/authentication.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

private currentUser: User | null = null;

constructor(private router: Router, private authService: AuthenticationService) {
  this.authService.currentUser.subscribe(data => {
    this.currentUser = data;
  });
}


  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    if (this.currentUser) {
      if(route.data.roles?.indexOf(this.currentUser.role) === -1){
        this.router.navigate(['/401']);
        return false;
      }

      return true;
    }
    this.router.navigate(['/login'], {queryParams: {returnUrl: state.url}});
      return true;
  }
  
}
