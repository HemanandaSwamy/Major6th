import { Component } from '@angular/core';

import {CreateClassComponent} from './create-class/create-class.component';
import {NgIf} from '@angular/common';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-tbutt',
  imports: [
    CreateClassComponent,
    NgIf,
    MatButton,
  ],
  templateUrl: './tbutt.component.html',
  standalone: true,
  styleUrl: './tbutt.component.css'
})
export class TButtComponent {
  showCreateClass = false;

  toggleCreateClass() {
    this.showCreateClass = !this.showCreateClass;
  }
}
