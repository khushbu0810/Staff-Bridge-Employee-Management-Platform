import { Injectable } from '@angular/core';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {AuthService} from './authService';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpInterceptorService implements HttpInterceptor{
  constructor(private authService: AuthService) { }

  // intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
  //   let token = this.authService.getAuthenticatedToken();
  //   let username = this.authService.getAuthenticatedUsername();
  //   console.log('Interceptor token: ',token);
  //   if (token && username) {
  //     request = request.clone({
  //       setHeaders: {
  //         Authorization: `Bearer ${token.trim()}`
  //       }
  //     });
  //     console.log('Authorization Header added');
  //   }
  //   return next.handle(request);
  // }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = (typeof window !== 'undefined' && window.localStorage)
      ? window.localStorage.getItem('token')
      : null;
    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: token.trim() // already contains "Bearer "
        }
      });
    }
    return next.handle(request);
  }

}
