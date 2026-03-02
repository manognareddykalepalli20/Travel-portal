import { Routes } from '@angular/router';
import { DestinationsComponent } from './destinations/destinations';
import { BookingComponent } from './booking/booking';

export const routes: Routes = [

  {
    path: '',
    component: DestinationsComponent
  },

  {
    path: 'destinations',
    component: DestinationsComponent
  },

  {
    path: 'booking',
    component: BookingComponent
  }

];