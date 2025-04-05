import {Component, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {UserService} from '../../services/user.service';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-update-profile',
  imports: [
    FormsModule,
    NgIf
  ],
  templateUrl: './update-profile.component.html',
  standalone: true,
  styleUrl: './update-profile.component.css'
})
export class UpdateProfileComponent implements OnInit {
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
      this.http.get('http://localhost:8080/profile/users/test', { headers }).subscribe(
        (response: any) => {
          this.userData = response;
          this.userRole = this.userData.role?.[0]?.role || '';
          console.log(this.userData.role,"This is my fucking role");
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
