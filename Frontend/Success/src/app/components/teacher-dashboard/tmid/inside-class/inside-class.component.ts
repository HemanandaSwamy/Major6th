import {Component, OnInit} from '@angular/core';
import {HeaderComponent} from './header/header.component';
import {MidComponent} from './mid/mid.component';
import {Router} from '@angular/router';

@Component({
  selector: 'app-inside-class',
  imports: [
    HeaderComponent,
    MidComponent
  ],
  templateUrl: './inside-class.component.html',
  standalone: true,
  styleUrl: './inside-class.component.css'
})
export class InsideClassComponent implements OnInit{
  constructor(private router: Router) {}


  ngOnInit() {
    this.router.navigate(['/insideClass/announcements']);
  }

}
