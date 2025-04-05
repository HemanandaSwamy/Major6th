import {Component, OnInit} from '@angular/core';
import {UserService} from '../services/user.service';
import {NgIf} from '@angular/common';
import {HttpHeaders, HttpClient} from '@angular/common/http';
import {RouterLink} from '@angular/router';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [
    NgIf,
    RouterLink,
    FormsModule
  ],
  templateUrl: './profile.component.html',
  standalone: true,
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  userData: any;
  username: string = '';
  userRole: string = '';

  constructor(private http: HttpClient,private userService: UserService) {}

  ngOnInit(): void {
    // Get username from localStorage or token
    const token = localStorage.getItem('token'); // Ensure token is stored correctly
    if (!token) {
      console.error("No token found!");
      return;
    }

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.username = localStorage.getItem('username') || '';
    console.log('Username:', this.username);
    if (this.username) {
      this.http.get(`http://localhost:8080/profile/users/${this.username}`, { headers }).subscribe(
        (response: any) => {
          this.userData = response;
          this.userRole = this.userData.role?.[0]?.role || '';
          console.log(this.userData.role);
        },
        (error) => {
          console.error('Error fetching user data', error);
        }
      );
    }
  }

  updateUser() {

  }
}
