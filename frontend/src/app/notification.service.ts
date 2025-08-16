import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private socket: Socket;
  private readonly SERVER_URL = 'http://localhost:3000';

  constructor() {
    this.socket = io(this.SERVER_URL);
  }

  onNotification(): Observable<any> {
    return new Observable(observer => {
      this.socket.on('notification', (data) => {
        observer.next(data);
      });
    });
  }
}
