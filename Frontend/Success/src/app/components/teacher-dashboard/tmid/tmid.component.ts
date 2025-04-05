import {Component, OnInit} from '@angular/core';
import {ClassService} from '../../services/class.service';
import {NgForOf, NgIf} from '@angular/common';
import {Router} from '@angular/router';
import {CreateClassComponent} from "../tbutt/create-class/create-class.component";
import {MatButton} from '@angular/material/button';
@Component({
  selector: 'app-tmid',
  imports: [
    NgIf,
    NgForOf,
    CreateClassComponent,
    MatButton,

  ],
  templateUrl: './tmid.component.html',
  standalone: true,
  styleUrl: './tmid.component.css'
})
export class TMidComponent implements OnInit {
  classes: any[] = [];
  username: string = '';
  uniqueid: string = '';
  selectedClassName: string = '';
  role: any = localStorage.getItem('role');

  constructor(private classService: ClassService,private router: Router) {}

  ngOnInit(): void {
    this.username = localStorage.getItem('username') || '';
    this.uniqueid = localStorage.getItem('uniqueid') || '';

    if (this.username && this.uniqueid) {
      this.classService.getClassesByCreator(this.username, this.uniqueid).subscribe(
        (response: any) => {
          console.log(response);
          this.classes = response;
        },
        (error) => {
          console.error('Error fetching classes:', error);
        }
      );
    }
  }

  goInside(classItem: any) {
    this.selectedClassName = classItem.className;
    localStorage.setItem('className', this.selectedClassName);
    localStorage.setItem('classId', classItem.uniqueKey);
    this.router.navigate(['/insideClass']);
  }

  showCreateClass = false;

  toggleCreateClass() {
    this.showCreateClass = !this.showCreateClass;
  }

  showJoinClass = false;
  toggleJoinClass() {
    this.showJoinClass= !this.showJoinClass;
  }
}
