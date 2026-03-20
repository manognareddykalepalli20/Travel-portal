import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingComponent implements OnInit {

  destination: string = '';
  startDate: string = '';
  endDate: string = '';
  minDate: string = '';

  people: number = 1;

  name: string = '';
  email: string = '';
  phone: string = '';

  totalAmount: number = 0;

  
  priceList: any = {
    Paris: 45000,
    Switzerland: 50000,
    Goa: 5000,
    Maldives: 20000,
    Pondicherry: 2500,
    Ooty: 5000,
    Tirumala: 2000,
    Shirdi: 4000,
    Kedarnath: 7000,
    Varanasi: 4000,
    Rameshwaram: 3000
  };

  constructor(private route: ActivatedRoute) {}


  ngOnInit(): void {

    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];

    this.route.queryParams.subscribe(params => {
      if (params['place']) {
        this.destination = params['place'];
      }
    });
  }

  
  calculateAmount(): void {

    if (!this.startDate || !this.endDate || !this.destination) {
      this.totalAmount = 0;
      return;
    }

    const start = new Date(this.startDate);
    const end = new Date(this.endDate);

    if (end < start) {
      alert("End date must be after start date");
      this.totalAmount = 0;
      return;
    }

    const diffTime = end.getTime() - start.getTime();
    const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const price = this.priceList[this.destination] || 0;

    this.totalAmount = price * this.people * (days || 1);
  }

  
  confirmBooking(): void {

    if (!this.destination || !this.name || !this.email) {
      alert("Please fill all required fields");
      return;
    }

    const start = new Date(this.startDate);
    const end = new Date(this.endDate);

    const diffTime = end.getTime() - start.getTime();
    const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const doc = new jsPDF();

  
    doc.setFontSize(20);
    doc.setTextColor(0, 102, 204);
    doc.text("Travel Booking Confirmation", 20, 20);

  
    doc.setDrawColor(0);
    doc.line(20, 25, 190, 25);

    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("Customer Details", 20, 40);

    doc.setFontSize(11);
    doc.text(`Name: ${this.name}`, 20, 50);
    doc.text(`Email: ${this.email}`, 20, 58);
    doc.text(`Phone: ${this.phone}`, 20, 66);


    doc.setFontSize(12);
    doc.text("Booking Details", 20, 85);

    doc.setFontSize(11);
    doc.text(`Destination: ${this.destination}`, 20, 95);
    doc.text(`Start Date: ${this.startDate}`, 20, 103);
    doc.text(`End Date: ${this.endDate}`, 20, 111);
    doc.text(`Trip Duration: ${days} Days`, 20, 119);
    doc.text(`People: ${this.people}`, 20, 127);

    
    doc.setFontSize(14);
    doc.setTextColor(0, 128, 0);
    doc.text(`Total Amount: Rs. ${this.totalAmount}`, 20, 145);

    
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text("Thank you for booking with us!", 20, 165);

    
    doc.save('Booking-Confirmation.pdf');

  
    alert(`Booking Confirmed!
Name: ${this.name}
Destination: ${this.destination}
Trip Duration: ${days} Days
Total Amount: Rs. ${this.totalAmount}`);
  }

}