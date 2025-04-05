import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient, private router: Router) {}

  // ✅ Login Method
  login(username: string, password: string) {
    return this.http.post<any>(`${this.baseUrl}/genToken`, { userName: username, password });
  }

  // ✅ Store token and role
  saveAuthData(token: string, role: string, username: string) {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
    localStorage.setItem('username', username);
  }

  // ✅ Get User Role
  getRole(): string | null {
    return localStorage.getItem('role');
  }

  // ✅ Check if User is Logged In
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // ✅ Logout
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    this.router.navigate(['/base']); // Redirect to login
  }
}
