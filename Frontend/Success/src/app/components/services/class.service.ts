import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClassService {
  private baseUrl = 'http://localhost:8080/classes'; // Backend URL

  constructor(private http: HttpClient) {}

  getClassesByCreator(username: string, uniqueId: string): Observable<any> {
    const token = localStorage.getItem('token'); // Fetch the JWT token
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(`${this.baseUrl}/byCreator/${username}/${uniqueId}`, { headers });
  }
}
