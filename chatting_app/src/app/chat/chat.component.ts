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
  isWindowFocused = true; // Track if window is focused

  // Notification sound
  notificationSound = new Audio('assets/notification.mp3'); // Path to the sound file

  constructor(
    private chatService: ChatService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    // Check if the user is logged in
    const token = this.authService.getToken();
    if (!token) {
      alert('Please login first');
      this.router.navigate(['/login']); // redirect to login if no token
      return;
    }

    // Decode JWT or get from authService
    this.username = this.authService.getUsernameFromToken() || 'Guest';

    // Join chat room
    this.chatService.joinRoom(this.username, this.room);

    // Load chat history
    this.chatService.getHistory(this.room, token).subscribe((history) => {
      this.messages = [...history.reverse()]; // Reverse to show newest messages at the bottom
    });

    // Listen for new messages
    this.chatService.getMessages().subscribe((msg) => {
      this.messages.push(msg);
      // Play sound notification if the window is not focused
      if (!this.isWindowFocused) {
        this.playNotificationSound();
      }
    });

    // Detect window focus and blur events
    window.addEventListener('focus', () => this.isWindowFocused = true);
    window.addEventListener('blur', () => this.isWindowFocused = false);
  }

  send() {
    if (this.message.trim()) {
      this.chatService.sendMessage(this.username, this.room, this.message);
      this.message = ''; // Clear the input field after sending the message
    }
  }

  // Play notification sound
  playNotificationSound() {
    this.notificationSound.pause();  // Pause if already playing
    this.notificationSound.currentTime = 0;  // Reset to start
    this.notificationSound.play();
  }

  // Logout function
  logout() {
    this.authService.logout();  // Clear token/session
    this.router.navigate(['']);  // Navigate to login page
  }
}
