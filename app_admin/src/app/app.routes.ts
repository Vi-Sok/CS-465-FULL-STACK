import { Routes } from '@angular/router';
import { AddTripComponent } from './add-trip/add-trip';
import { TripsListing } from './trips-listing/trips-listing';
import { EditTrip } from './edit-trip/edit-trip';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
  { path: 'add-trip', component: AddTripComponent },
  { path: 'edit-trip/:tripCode', component: EditTrip },
  { path: 'login', component: LoginComponent },
  { path: '', component: TripsListing, pathMatch: 'full' }
];