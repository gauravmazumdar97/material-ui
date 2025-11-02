import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authenticated$ = new BehaviorSubject<boolean>(true);
  private _token: string | null = null;

  get token(): string | null {
    return this._token;
  }

  set token(value: string | null) {
    this._token = value;
  }

  isAuthenticated(): Observable<boolean> {
    return this.authenticated$.asObservable();
  }

  signIn(token: string): void {
    this._token = token;
    this.authenticated$.next(true);
  }

  signOut(): void {
    this._token = null;
    this.authenticated$.next(false);
  }
}
