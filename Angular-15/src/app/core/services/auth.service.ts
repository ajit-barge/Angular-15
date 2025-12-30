import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { AppConfigService } from './app-config.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient, private cfg: AppConfigService) { }

  login(username: string, password: string) {
    const url = this.cfg.getApiUrl('login');
    return this.http.post<any>(url, { username, password }).pipe(
      tap(res => localStorage.setItem('token', res.accessToken))
    );
  }

  getToken() {
    return localStorage.getItem('token');
  }

  isLoggedIn() {
    return !!this.getToken();
  }

  logout() {
    localStorage.removeItem('token');
  }

  getProfile() {
    const url = this.cfg.getApiUrl('profile');
    return this.http.get<any>(url);
  }
}
