import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // private API_URL = 'http://localhost:5000';
  private API_URL = 'https://messaging-app-backend-2.onrender.com';
  private TOKEN_KEY = 'token';  // define token key

  private jwtHelper = new JwtHelperService();
  constructor(private http: HttpClient) {}

  register(username: string, password: string): Observable<any> {
    return this.http.post(`${this.API_URL}/register`, { username, password });
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.API_URL}/login`, { username, password });
  }
logout() {
    localStorage.removeItem(this.TOKEN_KEY);  // ✅ fixed
  }
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
    getUsernameFromToken(): string | null {
    const token = this.getToken();
    if (!token) return null;

    const decoded = this.jwtHelper.decodeToken(token);
    return decoded?.sub || decoded?.identity || null; 
    // Flask-JWT-Extended usually uses "sub" for identity
  }
}
