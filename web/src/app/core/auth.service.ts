import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'token';
  api = 'http://localhost:3000';

  get token() { return localStorage.getItem(this.tokenKey); }
  get isLogged() { return !!this.token; }

  login(token: string) { localStorage.setItem(this.tokenKey, token); }
  logout() { localStorage.removeItem(this.tokenKey); }

  get user() {
    const t = this.token; if (!t) return null;
    try { return jwtDecode(t) as any; } catch { return null; }
  }
}
