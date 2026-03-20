import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  bookings: any[] = [];

  constructor() {}

  addBooking(bookingData: any) {
    this.bookings.push(bookingData);

    console.log("Booking stored:", bookingData);
    console.log("All bookings:", this.bookings);
  }

  getBookings() {
    return this.bookings;
  }

}