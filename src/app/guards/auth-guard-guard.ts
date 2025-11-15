import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree} from '@angular/router';
import {Injectable} from '@angular/core';
import {AuthService} from '../services/authService';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService, private readonly router: Router) { }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    const expectedRole = route.data['role'];
    const userRole = this.authService.getAuthenticatedUserRole();

    if (this.authService.isTokenExpired()) {
      if (this.isBrowser()) {
        localStorage.clear();
      }
      this.router.navigate(['/login']);
      return false;
    }
    if (!this.authService.isLoggedin()) {
      this.router.navigate(['/login']);
      return false;
    }

    if (expectedRole && userRole !== expectedRole) {
      const errorObj = {
        status: "403 Forbidden",
        message: "You are not authorized to access this page!"
      };
      console.log(errorObj);
      return this.router.navigate(['/error'], { state: { error: errorObj } })
    }

    return true;
  }

}
