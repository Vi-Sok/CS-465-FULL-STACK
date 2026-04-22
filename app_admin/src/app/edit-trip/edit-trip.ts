import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { TripDataService } from '../service/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrls: ['./edit-trip.css']
})
export class EditTrip implements OnInit {
  public editForm!: FormGroup;
  submitted = false;
  tripCode = '';

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private tripService: TripDataService
  ) {}

  ngOnInit(): void {
    this.editForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.tripCode = this.route.snapshot.paramMap.get('tripCode') || '';

    if (this.tripCode) {
      this.tripService.getTrip(this.tripCode).subscribe({
        next: (trip: any) => {
          const tripData = Array.isArray(trip) ? trip[0] : trip;

          this.editForm.patchValue({
            code: tripData.code,
            name: tripData.name,
            length: tripData.length,
            start: tripData.start ? tripData.start.substring(0, 10) : '',
            resort: tripData.resort,
            perPerson: tripData.perPerson,
            image: tripData.image ? tripData.image.trim() : '',
            description: tripData.description
          });
        },
        error: (err: any) => {
          console.error('Error loading trip:', err);
        }
      });
    }
  }

  public onSubmit(): void {
    this.submitted = true;

    if (this.editForm.valid) {
      this.tripService.updateTrip(this.tripCode, this.editForm.value).subscribe({
        next: (data: any) => {
          console.log('Updated successfully:', data);
          this.router.navigate(['']);
        },
        error: (error: any) => {
          console.log('Error:', error);
        }
      });
    }
  }

  get f() {
    return this.editForm.controls;
  }
}