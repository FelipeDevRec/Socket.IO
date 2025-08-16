import { Component, OnInit } from '@angular/core';
import { DatePipe, NgFor } from '@angular/common';
import { NotificationService } from './notification.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgFor, DatePipe], 
  templateUrl: './app.html'
})
export class AppComponent implements OnInit {
  notifications: any[] = [];

  constructor(private notificationService: NotificationService) {}

  ngOnInit() {
    this.notificationService.onNotification().subscribe((data) => {
      this.notifications.unshift(data); 
    });
  }
}
