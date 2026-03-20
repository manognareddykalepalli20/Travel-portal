import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  
  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }


  logout() {
    localStorage.removeItem('isLoggedIn');
    alert('Logged out successfully');
  }
}