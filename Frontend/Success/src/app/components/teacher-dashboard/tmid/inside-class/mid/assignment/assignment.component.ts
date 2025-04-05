import { Component } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import {AssignmentListComponent} from './assignment-list/assignment-list.component';

@Component({
  selector: 'app-assignment',
  imports: [
    FormsModule,
    AssignmentListComponent
  ],
  templateUrl: './assignment.component.html',
  standalone: true,
  styleUrl: './assignment.component.css'
})
export class AssignmentComponent {
  title: string = "";
  description: string = "";
  selectedFile: File | null = null;
  username: string = localStorage.getItem("username") || "";
  uniqueId: string = localStorage.getItem("uniqueId") || "";
  className: string = localStorage.getItem("className") || "";

  constructor(private http: HttpClient) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  submitAssignment() {
    if (!this.title || !this.description || !this.selectedFile) {
      alert("Please fill in all fields and select a file.");
      return;
    }

    const formData = new FormData();
    formData.append("title", this.title);
    formData.append("description", this.description);
    formData.append("username", this.username);
    formData.append("uniqueId", this.uniqueId);
    formData.append("className", this.className);
    formData.append("file", this.selectedFile);

    const token= localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.post("http://localhost:8080/assignments/submit", formData, { headers })
      .subscribe({
        next: (response) => {
          alert("Assignment submitted successfully!");
          this.title = "";
          this.description = "";
          this.selectedFile = null;
        },
        error: (error) => {
          alert("Assignment submission failed.");
          console.error(error);
        }
      });
  }
}
