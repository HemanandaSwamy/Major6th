import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {AnnouncementService} from '../../../../../services/announcement.service';
import {NgIf} from '@angular/common';
import {RetrieveAnnouncementsComponent} from './retrieve-announcements/retrieve-announcements.component';
import {role} from "@stream-io/video-client";

@Component({
  selector: 'app-announcements',
  imports: [
    FormsModule,
    NgIf,
    RetrieveAnnouncementsComponent
  ],
  templateUrl: './announcements.component.html',
  standalone: true,
  styleUrl: './announcements.component.css'
})
export class Announcements{
isPosting: boolean = false;
announcementText: string = '';
title: string= '';
role:any = localStorage.getItem('role');
constructor(private announcementService: AnnouncementService) {}

// Toggle input field
toggleAnnouncement() {
  this.isPosting = !this.isPosting;
}

// Submit announcement

submitAnnouncement() {
  if (this.announcementText.trim().length === 0) {
    alert("Announcement cannot be empty!");
    return;
  }

  const announcementData = {
    username: localStorage.getItem('username'),  // Fetch from localStorage or authentication service
    uniqueId: localStorage.getItem('uniqueid'),   // Example unique ID
    className: localStorage.getItem('className'), // Example class name
    title: this.title,
    announcement: this.announcementText,
    classId: localStorage.getItem('classId'), // Example unique key
  };

  this.announcementService.postAnnouncement(announcementData).subscribe(response => {
    console.log("Announcement Posted!", response);
    this.isPosting = false; // Hide form after submission
    this.announcementText = ''; // Clear input field
  }, error => {
    console.error("Error posting announcement:", error);
  });
}

}
