import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private socket: Socket;
  // private readonly SERVER_URL = 'http://localhost:5000';
  private  readonly SERVER_URL = 'https://messaging-app-backend-2.onrender.com';

  constructor(private http: HttpClient) {
    this.socket = io(this.SERVER_URL);
  }

  // Join a room
  joinRoom(username: string, room: string) {
    this.socket.emit('join', { username, room });
  }

  // Send a message
  sendMessage(username: string, room: string, message: string) {
    this.socket.emit('message', { username, room, message });
  }

  // Listen for messages
  getMessages(): Observable<any> {
    return new Observable((observer) => {
      this.socket.on('message', (msg) => {
        observer.next(msg);
      });
    });
  }

  // Fetch chat history from Flask
  getHistory(room: string, token: string): Observable<any> {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(`${this.SERVER_URL}/messages/${room}`, { headers });
  }
}
