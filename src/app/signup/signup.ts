import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {

  username: string = '';
  password: string = '';
  confirmPassword: string = '';

  constructor(private router: Router) {}

  signup() {

    
    if (!this.username || !this.password || !this.confirmPassword) {
      alert("All fields are required");
      return;
    }

    
    if (this.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    
    if (this.password !== this.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    
    localStorage.setItem('user', JSON.stringify({
      username: this.username,
      password: this.password
    }));

    
    alert("Signup successful!");

  
    this.router.navigate(['/login']);
  }

}