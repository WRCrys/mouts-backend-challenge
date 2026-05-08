import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { API_URL } from '../tokens/api-url.token';
import {
  CreateSaleRequest,
  CreateSaleResponse,
  Sale,
  SaleListItem,
  SaleListParams,
  UpdateSaleRequest,
  UpdateSaleResponse,
} from '../models/sale.model';
import { ApiResponseWithData, PaginatedResponse } from '../models/api-response.model';

@Injectable({ providedIn: 'root' })
export class SaleService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(API_URL);

  list(params: SaleListParams): Observable<PaginatedResponse<SaleListItem>> {
    const httpParams = new HttpParams()
      .set('page', params.page.toString())
      .set('pageSize', params.pageSize.toString());

    return this.http.get<PaginatedResponse<SaleListItem>>(`${this.apiUrl}/sales`, {
      params: httpParams,
    });
  }

  getById(id: string): Observable<Sale> {
    return this.http
      .get<ApiResponseWithData<Sale>>(`${this.apiUrl}/sales/${id}`)
      .pipe(map((r) => r.data));
  }

  create(req: CreateSaleRequest): Observable<CreateSaleResponse> {
    return this.http
      .post<ApiResponseWithData<CreateSaleResponse>>(`${this.apiUrl}/sales`, req)
      .pipe(map((r) => r.data));
  }

  update(id: string, req: UpdateSaleRequest): Observable<UpdateSaleResponse> {
    return this.http
      .put<ApiResponseWithData<UpdateSaleResponse>>(`${this.apiUrl}/sales/${id}`, req)
      .pipe(map((r) => r.data));
  }

  cancel(id: string): Observable<void> {
    return this.http
      .delete<ApiResponseWithData<unknown>>(`${this.apiUrl}/sales/${id}`)
      .pipe(map(() => void 0));
  }
}
