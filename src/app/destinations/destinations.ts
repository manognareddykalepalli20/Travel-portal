import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './destinations.html',
  styleUrls: ['./destinations.css']
})
export class DestinationsComponent {

  searchText: string = '';

  constructor(private router: Router) {}

  places = [

  {
    name: 'Pondicherry',
    description: 'Beautiful French colonial town with beaches.',
    image: 'https://images.pexels.com/photos/18447449/pexels-photo-18447449.jpeg',
    category: 'tourism'
  },

  {
    name: 'Maldives',
    description: 'Crystal clear water and white sand beaches.',
    image: 'https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg',
    category: 'tourism'
  },

  {
    name: 'Paris',
    description: 'City of lights and the Eiffel Tower.',
    image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg',
    category: 'tourism'
  },

  {
    name: 'Switzerland',
    description: 'Snow mountains and beautiful landscapes.',
    image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
    category: 'tourism'
  },

  {
    name: 'Goa',
    description: 'Famous for beaches and nightlife.',
    image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
    category: 'tourism'
  },

  {
    name: 'Ooty',
    description: 'Beautiful hill station with tea gardens.',
    image: 'https://images.pexels.com/photos/158607/cairn-fog-mystical-background-158607.jpeg',
    category: 'tourism'
  },

  {
    name: 'Tirumala',
    description: 'Sacred temple of Lord Venkateswara.',
    image: 'https://wallpapercave.com/wp/wp10152725.jpg',
    category: 'devotional'
  },
 
  {
    name: 'Varanasi',
    description: 'Spiritual city on the banks of the Ganga river.',
    image: 'https://wallpaperaccess.com/full/2714880.jpg',
    category: 'devotional'
  },

  {
    name: 'Kedarnath',
    description: 'Holy temple of Lord Shiva in the Himalayas.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.RSVNRq1SinNBBi8ldbsqFgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'devotional'
  },

  {
    name: 'Rameshwaram',
    description: 'Important pilgrimage temple of Lord Shiva.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.Q5gbLziOX1K_BHIJWPdH1AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'devotional'
  },

  {
    name: 'Shirdi',
    description: 'Famous temple dedicated to Sai Baba.',
    image: 'https://th.bing.com/th/id/R.5238b17885f3646d5a65eb5749e97d72?rik=LqVguuogadm5DA&riu=http%3a%2f%2f2.bp.blogspot.com%2f-NSUAEAdFLPs%2fTbBe7kfZ9WI%2fAAAAAAAAAV0%2ffIsEsQBFtQc%2fs1600%2fgolden-throne-shirdi-sai-baba-posters-collection-free.jpg&ehk=2elZoMBERdnuIiRqShem4OVC30CIdMfaLrBzIsPnxj4%3d&risl=&pid=ImgRaw&r=0',
    category: 'devotional'
  }

];
    
  


  tourismPlaces() {
    return this.places.filter(place =>
      place.category === 'tourism' &&
      place.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  devotionalPlaces() {
    return this.places.filter(place =>
      place.category === 'devotional' &&
      place.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }


  goToBooking(placeName: string) {
    this.router.navigate(['/booking'], {
      queryParams: { place: placeName }
    });
  }

}