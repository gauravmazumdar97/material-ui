import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = environment.apiBaseUrl.replace(/\/$/, '');

  constructor(private readonly http: HttpClient) {}

  get<T>(path: string, params?: Record<string, string | number | boolean>): Observable<T> {
    const url = this.composeUrl(path);
    const httpParams = this.toHttpParams(params);
    return this.http.get<T>(url, { params: httpParams });
  }

  post<T>(path: string, body: unknown, params?: Record<string, string | number | boolean>): Observable<T> {
    const url = this.composeUrl(path);
    const httpParams = this.toHttpParams(params);
    return this.http.post<T>(url, body, { params: httpParams });
  }

  private composeUrl(path: string): string {
    const normalizedPath = path.replace(/^\//, '');
    if (!this.baseUrl) {
      return `/${normalizedPath}`;
    }
    return `${this.baseUrl}/${normalizedPath}`;
  }

  private toHttpParams(params?: Record<string, string | number | boolean>): HttpParams | undefined {
    if (!params) {
      return undefined;
    }

    return Object.entries(params).reduce((httpParams, [key, value]) => {
      if (value === undefined || value === null) {
        return httpParams;
      }
      return httpParams.set(key, String(value));
    }, new HttpParams());
  }
}
