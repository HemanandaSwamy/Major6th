import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import {FormsModule, NgModel} from '@angular/forms';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  standalone: true,
  imports: [
    FormsModule,
    NgIf
  ],
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent {
  oldPassword: string = '';
  newPassword: string = '';
  message: string = '';
  errorMessage: string = '';
  onclick:string='';

  constructor(private http: HttpClient) {}

  changePassword() {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username'); // Assuming username is stored in localStorage

    if (!token || !username) {
      this.errorMessage = 'User not authenticated';
      return;
    }

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const body = { oldPassword: this.oldPassword, newPassword: this.newPassword };

    this.http.put(`http://localhost:8080/profile/users/${username}/change-password`, body, { headers })
      .subscribe(
        (response: any) => {
          alert('Password updated successfully');
        },
        (error) => {
          this.errorMessage = error.error.error || 'Error updating password';
          this.message = '';
        }
      );
  }
}
