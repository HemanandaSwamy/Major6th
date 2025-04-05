import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-assignment-list',
  imports: [
    NgForOf
  ],
  templateUrl: './assignment-list.component.html',
  standalone: true,
  styleUrl: './assignment-list.component.css'
})
export class AssignmentListComponent implements OnInit {
  assignments: any[] = [];
  className: string = localStorage.getItem("className") || "";

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchAssignments();
  }

  fetchAssignments() {
    const token = localStorage.getItem('token');

    if (!token) {
      console.error('No token found. Please log in.');
      return;
    }

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const url = `http://localhost:8080/assignments/class/${this.className}`;

    this.http.get<any[]>(url, { headers }).subscribe({
      next: (response) => {
        this.assignments = response;
      },
      error: (error) => {
        console.error("Error fetching assignments:", error);
      }
    });
  }

  downloadFile(id: number) {
    const token = localStorage.getItem('token');

    if (!token) {
      console.error('No token found. Please log in.');
      return;
    }

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get(`http://localhost:8080/assignments/download/${id}`, { headers, responseType: 'blob' })
      .subscribe({
        next: (blob) => {
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "assignment";
          a.click();
        },
        error: (error) => {
          console.error("Error downloading file:", error);
        }
      });
  }
}
