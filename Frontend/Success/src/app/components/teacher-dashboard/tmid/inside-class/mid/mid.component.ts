import { Component } from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-mid',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './mid.component.html',
  standalone: true,
  styleUrl: './mid.component.css'
})
export class MidComponent {

  goToPort() {
    window.open('http://localhost:3000');
  }

}
