import {Component, OnInit} from '@angular/core';
import {AnnouncementService} from '../../../../../../services/announcement.service';
import {NgForOf, NgIf} from '@angular/common';

@Component({
  selector: 'app-retrieve-announcements',
  imports: [
    NgIf,
    NgForOf
  ],
  templateUrl: './retrieve-announcements.component.html',
  standalone: true,
  styleUrl: './retrieve-announcements.component.css'
})
export class RetrieveAnnouncementsComponent implements OnInit {
  announcements: any[] = [];
  username:any = localStorage.getItem('username');
  uniqueId:any = localStorage.getItem('uniqueid');
  className:any = localStorage.getItem('className');
  role:any = localStorage.getItem('role');

  constructor(private announcementService: AnnouncementService) {}

  ngOnInit(): void {
    this.getAnnouncements();
  }

  getAnnouncements() {
    this.announcementService
      .getAnnouncements(this.username, this.uniqueId, this.className)
      .subscribe(
        (data) => {
          this.announcements = data;
        },
        (error) => {
          console.error('Error fetching announcements:', error);
        }
      );
  }
}
