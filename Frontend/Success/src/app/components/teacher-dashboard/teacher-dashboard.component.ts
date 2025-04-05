import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import {RouterLink, RouterOutlet} from '@angular/router';
import {THeaderComponent} from './theader/theader.component';
import {TButtComponent} from './tbutt/tbutt.component';
import {TMidComponent} from './tmid/tmid.component';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  templateUrl: './teacher-dashboard.component.html',
  imports: [
    RouterLink,
    RouterOutlet,
    THeaderComponent,
    TButtComponent,
    TMidComponent,

  ],
  styleUrl: './teacher-dashboard.component.css'
})
export class TeacherDashboardComponent {
  constructor(private authService: AuthService) {}

  logout() {
    this.authService.logout();
  }
}
