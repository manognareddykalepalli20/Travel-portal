import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingComponent implements OnInit {

  selectedPlace: string = '';

  name: string = '';
  email: string = '';
  date: string = '';

  bookingConfirmed: boolean = false;

  bookings: any[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    
    this.route.queryParams.subscribe((params: any) => {
      this.selectedPlace = params['place'];
    });

    
    const savedBookings = localStorage.getItem('bookings');
    if (savedBookings) {
      this.bookings = JSON.parse(savedBookings);
    }
  }

  submitBooking(): void {

    if (this.name && this.email && this.date) {

      const newBooking = {
        place: this.selectedPlace,
        name: this.name,
        email: this.email,
        date: this.date
      };

      this.bookings.push(newBooking);

      localStorage.setItem('bookings', JSON.stringify(this.bookings));

      this.bookingConfirmed = true;

      this.name = '';
      this.email = '';
      this.date = '';
    }
  }

  deleteBooking(index: number): void {

    this.bookings.splice(index, 1);

    localStorage.setItem('bookings', JSON.stringify(this.bookings));
  }
}