import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']   
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  login() {
    if (!this.username || !this.password) {
      alert("Please enter username and password");
      return;
    }
    alert("Login Successful");
  }
}