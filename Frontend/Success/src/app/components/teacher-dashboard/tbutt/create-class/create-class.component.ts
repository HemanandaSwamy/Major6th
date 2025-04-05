import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import {FormsModule, NgModel} from '@angular/forms';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-create-class',
  templateUrl: './create-class.component.html',
  standalone: true,
  imports: [
    FormsModule,
    NgIf],
  styleUrls: ['./create-class.component.css']
})
export class CreateClassComponent implements OnInit {
  uniqueKey: string = '';
  className: string = '';
  username: string = '';
  uniqueid: string = '';
  role: any ='';
  constructor(private http: HttpClient) {}
  token: any = '';
  ngOnInit(): void {
    this.username = localStorage.getItem('username') || ''; // Get logged-in user
    this.uniqueid = localStorage.getItem('uniqueid') || ''; // Get logged-in user's unique ID
    this.generateUniqueKey(); // Generate key when component loads
    this.role = localStorage.getItem('role'); // Get role from local storage
    this.token = localStorage.getItem('token'); // Ensure token is stored correctly
    if (!this.token) {
      console.error("No token found!");
      return;}

  }


  generateUniqueKey() {
    this.uniqueKey = Math.random().toString(36).substring(2, 10).toUpperCase(); // Random 8-character key
  }

  createClass() {
    if (!this.className.trim()) {
      alert("Please enter a class name!");
      return;
    }

    const classData = {
      className: this.className,
      uniqueKey: this.uniqueKey,
      createdBy: this.username,
      uniqueid: this.uniqueid,
      role: this.role
    };


    const headers = new HttpHeaders().set('Authorization', `Bearer ${this.token}`);
    console.log("token", this.token);
    this.http.post('http://localhost:8080/classes/createClass', classData, { headers })
      .subscribe(
        () => {
          alert("Class Created Successfully!");
          console.log("Class Saved:");
        },
        (error) => {
          console.error("I will write nothing here.");
        }
      );
  }

  copyKey() {
    navigator.clipboard.writeText(this.uniqueKey).then(() => {
      alert("Class Key copied to clipboard!");
    });
  }
}
