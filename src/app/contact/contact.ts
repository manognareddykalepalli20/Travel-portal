import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent {

  name: string = '';
  email: string = '';
  message: string = '';

  subscribeEmail: string = '';

  sendMessage() {
    if (!this.name || !this.email || !this.message) {
      alert('Please fill all fields');
      return;
    }

    alert('Message sent successfully!');
    this.name = '';
    this.email = '';
    this.message = '';
  }

  subscribe() {
    if (!this.subscribeEmail) {
      alert('Enter email to subscribe');
      return;
    }

    alert('Subscribed successfully!');
    this.subscribeEmail = '';
  }
}