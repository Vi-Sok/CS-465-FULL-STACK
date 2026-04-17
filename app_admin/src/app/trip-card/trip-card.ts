import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './trip-card.html',
  styleUrls: ['./trip-card.css']
})
export class TripCard {
  @Input() trip: any;

  constructor(
    private router: Router,
    private authenticationService: AuthenticationService
  ) {}

  editTrip(trip: any): void {
    this.router.navigate(['/edit-trip', trip.code]);
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
}