import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
 username = '';
  password = '';
  msg = '';

  constructor(private authService: AuthService,private router: Router) {}

  register() {
    this.authService.register(this.username, this.password).subscribe({
      next: () => this.msg = 'Registered successfully!',
      error: (err) => this.msg = err.error.msg
    });
  }

  login() {
    this.authService.login(this.username, this.password).subscribe({
      next: (res) => {
        this.authService.saveToken(res.token);
        this.msg = 'Login successful!';
        this.router.navigate(['/chat']);
      },
      error: () => this.msg = 'Login failed'
    });
  }
  
}
