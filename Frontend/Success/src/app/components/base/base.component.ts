import { Component } from '@angular/core';
import {LoginComponent} from '../login/login.component';
import {RegisterComponent} from '../../register/register.component';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-base',
  standalone: true,
  templateUrl: './base.component.html',
  imports: [
    LoginComponent,
    RegisterComponent,
    CommonModule
  ],
  styleUrls: ['./base.component.css']
})
export class BaseComponent {
  currentForm: 'login' | 'register' | null = null;

  showForm(form: 'login' | 'register') {
    this.currentForm = form;
  }
}
