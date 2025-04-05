import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], // ✅ Ensure necessary modules are imported
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    if (!this.username || !this.password) {
      this.errorMessage = 'Username and password are required.';
      return;
    }

    this.http.post('http://localhost:8080/genToken', {
      userName: this.username,
      password: this.password
    }).subscribe(
      (response: any) => {
        console.log('Login successful:', response);
        localStorage.setItem('token', response.token);
        localStorage.setItem('username', response.username);
        localStorage.setItem('uniqueid', response.uniqueid);
        const userRole = response.role?.[0]?.role || '';
        localStorage.setItem('role', userRole);
        if (userRole === 'TEACHER') {
          this.router.navigate(['/teacher-dashboard']);
        } else if (userRole === 'STUDENT') {
          this.router.navigate(['/teacher-dashboard']);
        } else {
          this.errorMessage = 'Invalid role. Please try again.';
        }
      },
      (error) => {
        console.error('Login error:', error);
        this.errorMessage = 'Login failed. Please check your credentials.';
      }
    );
  }
}
