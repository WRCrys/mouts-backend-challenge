import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { map } from 'rxjs/operators';
import { API_URL } from '../tokens/api-url.token';
import { AuthUser, LoginRequest, LoginResponse } from '../models/auth.model';
import { ApiResponseWithData } from '../models/api-response.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly apiUrl = inject(API_URL);

  readonly currentUser = signal<AuthUser | null>(this.loadUser());

  login(req: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<ApiResponseWithData<LoginResponse>>(`${this.apiUrl}/auth`, req)
      .pipe(
        map((res) => res.data),
        tap((user) => {
          localStorage.setItem('auth_token', user.token);
          localStorage.setItem('auth_user', JSON.stringify(user));
          this.currentUser.set(user);
        }),
      );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  private loadUser(): AuthUser | null {
    const raw = localStorage.getItem('auth_user');
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  }
}
