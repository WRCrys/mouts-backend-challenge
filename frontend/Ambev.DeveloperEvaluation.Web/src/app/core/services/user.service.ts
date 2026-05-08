import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { API_URL } from '../tokens/api-url.token';
import { CreateUserRequest, User } from '../models/user.model';
import { ApiResponse, ApiResponseWithData } from '../models/api-response.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(API_URL);

  getById(id: string): Observable<User> {
    return this.http
      .get<ApiResponseWithData<User>>(`${this.apiUrl}/users/${id}`)
      .pipe(map((r) => r.data));
  }

  create(req: CreateUserRequest): Observable<User> {
    return this.http
      .post<ApiResponseWithData<User>>(`${this.apiUrl}/users`, req)
      .pipe(map((r) => r.data));
  }

  delete(id: string): Observable<void> {
    return this.http
      .delete<ApiResponse>(`${this.apiUrl}/users/${id}`)
      .pipe(map(() => void 0));
  }
}
