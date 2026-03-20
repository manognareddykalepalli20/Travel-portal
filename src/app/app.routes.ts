import { Routes } from '@angular/router';
import { HomeComponent } from './home/home'; 
import { DestinationsComponent } from './destinations/destinations';
import { BookingComponent } from './booking/booking';
import { ContactComponent } from './contact/contact';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
export const routes: Routes = [
  {
    path: '',
    component:HomeComponent
  },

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
  },

  {
    path: 'contact',
    component: ContactComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'signup',
    component: SignupComponent
  }

];