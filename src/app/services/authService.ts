import {HttpClient} from '@angular/common/http';
import {User} from '../models/User.model';
import {map, Observable} from 'rxjs';
import {appUrl} from '../globalUrl';
import {LoginModel} from '../models/Login.model';
import {Injectable} from '@angular/core';

export const TOKEN = 'token';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(private readonly http: HttpClient) { }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  register(user: User): Observable<User> {
    return this.http.post<User>(`${appUrl}/register`, user);
  }

  login(login: LoginModel): Observable<any> {
    return this.http.post<any>(`${appUrl}/login`, login).pipe(
      map(
        data => {
          if (this.isBrowser()) {
            localStorage.setItem(TOKEN, `Bearer ${data.token}`);
            return data;
          }
        }
      )
    );
  }

  otp(to:string):Observable<string>{
    return this.http.post<string>(`${appUrl}/email/otp`,to);
  }

  otpVerified(id: number | undefined):Observable<any>{
    return this.http.put<any>(`${appUrl}/email/verified/${id}`,{});
  }

  getAuthenticatedToken(): string | null {
    if (!this.isBrowser()) return null;
    const tokenWithBearer = localStorage.getItem(TOKEN);
    return tokenWithBearer ? tokenWithBearer.replace('Bearer ', '') : null;
  }

  getDecodedToken(): any {
    const token = this.getAuthenticatedToken();
    if (!token) return null;

    const payload = token.split('.')[1];
    if (!payload) return null;

    try {
      const decodedPayload = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(decodedPayload);
    } catch (error) {
      console.error('Error decoding token', error);
      return null;
    }
  }

  getAuthenticatedUserId(): number | null {
    return this.getDecodedToken()?.userId ?? null;
  }

  getAuthenticatedUsername(): string | null {
    return this.getDecodedToken()?.username ?? null;
  }

  getAuthenticatedUserRole(): string | null {
    return this.getDecodedToken()?.role ?? null;
  }

  getAuthenticatedUserEmail(): string | null {
    return this.getDecodedToken()?.sub ?? null;
  }

  isTokenExpired(): boolean {
    const exp = this.getDecodedToken()?.exp;
    if (!exp) return true;
    return Date.now() >= exp * 1000;
  }

  isLoggedin(): boolean {
    let username = this.getAuthenticatedUsername();
    return username != null;
  }


  logout(): void {
    if (this.isBrowser()) {
      localStorage.clear();
    }
  }


  isAdmin(): boolean {
    return this.getAuthenticatedUserRole() === 'Admin';
  }


  isUser(): boolean {
    return this.getAuthenticatedUserRole() === 'User';
  }

}
