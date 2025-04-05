import {Component, ElementRef, HostListener} from '@angular/core';
import {AuthService} from '../../services/auth.service';
import {CommonModule} from '@angular/common';
import {MatDialog} from '@angular/material/dialog';
import {Router} from '@angular/router';

@Component({
  selector: 'app-theader',
  imports: [
    CommonModule],
  templateUrl: './theader.component.html',
  standalone: true,
  styleUrl: './theader.component.css'
})
export class THeaderComponent {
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
