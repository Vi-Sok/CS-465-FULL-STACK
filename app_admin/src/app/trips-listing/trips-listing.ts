import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { TripCard } from '../trip-card/trip-card';
import { TripDataService } from '../service/trip-data';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trips-listing',
  standalone: true,
  imports: [CommonModule, RouterModule, TripCard],
  templateUrl: './trips-listing.html',
  styleUrls: ['./trips-listing.css']
})
export class TripsListing implements OnInit {
  trips = signal<any[]>([]);
  message = signal('');

  constructor(
    private tripService: TripDataService,
    private router: Router,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.tripService.getTrips().subscribe({
      next: (value: any[]) => {
        this.trips.set(value);
      },
      error: (err: any) => {
        console.error('Trip load error:', err);
        this.message.set('There was an error retrieving trip data');
        this.trips.set([]);
      }
    });
  }

  addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
}