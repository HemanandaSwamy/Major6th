import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AnnouncementService {
  private apiUrl = 'http://localhost:8080/announcements'; // Replace with your backend URL

  constructor(private http: HttpClient) {}

  postAnnouncement(data: any): Observable<any> {
    const token = localStorage.getItem('token'); // Fetch the JWT token
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post(`${this.apiUrl}/post`, data, { headers });
  }

  getAnnouncements(username: string, uniqueId: string, className: string): Observable<any[]> {
    const token = localStorage.getItem('token'); // Fetch the JWT token
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get<any[]>(`${this.apiUrl}?username=${username}&uniqueId=${uniqueId}&className=${className}`, { headers });
  }
}
