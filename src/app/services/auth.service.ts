import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginDto, AuthResponseDto } from '../models/auth.models';

// @Injectable({ providedIn: 'root' }) makes this a "singleton" service.
// That means Angular creates ONE instance and shares it everywhere.
// Any component can ask for it through its constructor (dependency injection).
@Injectable({ providedIn: 'root' })
export class AuthService {

  // The base URL of your API — all requests go here
  private apiUrl = 'https://localhost:7134/api/v1/auth';

  // HttpClient is Angular's built-in tool for making HTTP requests (GET, POST, etc.).
  // By putting it in the constructor, Angular automatically provides it (dependency injection).
  constructor(private http: HttpClient) {}

  // Sends login credentials to the API and stores the tokens on success.
  // Returns an Observable — think of it as a "promise-like" stream of data.
  login(credentials: LoginDto): Observable<AuthResponseDto> {
    return this.http.post<AuthResponseDto>(`${this.apiUrl}/login`, credentials)
      .pipe(
        // "tap" lets us perform a side effect (saving tokens) without
        // changing the data that flows through the Observable.
        tap(response => this.storeTokens(response))
      );
  }

  // Save the tokens in localStorage so they survive page refreshes.
  // localStorage is a simple key-value store built into every browser.
  private storeTokens(response: AuthResponseDto): void {
    localStorage.setItem('accessToken', response.accessToken);
    localStorage.setItem('refreshToken', response.refreshToken);
  }

  // Read the access token from localStorage.
  // Returns null if no token exists (user not logged in).
  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  // Quick check: is the user logged in?
  // We simply check if a token exists. (A real app would also check expiration.)
  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }

  // Remove tokens — effectively logging the user out.
  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }
}
