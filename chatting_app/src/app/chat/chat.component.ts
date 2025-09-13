import { Component, OnInit } from '@angular/core';
import { ChatService } from '../chat.service';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit {
  username = '';
  room = 'general';
  message = '';
  messages: any[] = [];

  constructor(
    private chatService: ChatService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    const token = this.authService.getToken();
    if (!token) {
      alert('Please login first');
      this.router.navigate(['/login']); // redirect to login if no token
      return;
    }

    // Decode JWT or get from authService
    this.username = this.authService.getUsernameFromToken() || 'Guest';

    // Join room
    this.chatService.joinRoom(this.username, this.room);

    // Load history
    this.chatService.getHistory(this.room, token).subscribe((history) => {
      this.messages = [...history.reverse()];
    });

    // Listen for new messages
    this.chatService.getMessages().subscribe((msg) => {
      this.messages.push(msg);
    });
  }

  send() {
    if (this.message.trim()) {
      this.chatService.sendMessage(this.username, this.room, this.message);
      this.message = '';
    }
  }

  logout() {
    this.authService.logout();  // clear token/session
    this.router.navigate(['']); // navigate to login page
  }
}
