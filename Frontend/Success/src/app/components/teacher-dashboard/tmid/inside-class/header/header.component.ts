import {Component, ElementRef, HostListener} from '@angular/core';
import {AuthService} from '../../../../services/auth.service';
import {CommonModule} from '@angular/common';
import {MatDialog} from '@angular/material/dialog';
import {Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './header.component.html',
  standalone: true,
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  dropdownOpen = false;
  constructor(private eRef: ElementRef,private authService: AuthService,private dialog: MatDialog, private router: Router) {}

  toggleDropdown(event?: Event) {
    event?.stopPropagation(); // Prevent closing when clicking the profile image
    this.dropdownOpen = !this.dropdownOpen;
  }

  @HostListener('document:click', ['$event'])
  closeDropdown(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target as Node)) {
      this.dropdownOpen = false;
    }
  }

  username: string | null = localStorage.getItem('username');
  className: any = localStorage.getItem('className');

  goToProfile() {
    console.log('Navigating to profile settings...');
    this.router.navigate(['/profile']);
    // Implement navigation logic
  }

  forgotPassword() {
    console.log('Navigating to forgot password...');
    this.router.navigate(['/changePassword']);
    // Implement forgot password logic
  }

  logout() {
    this.authService.logout();
  }
}
