import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { TripDataService } from '../service/trip-data';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTripComponent implements OnInit {
  public addForm!: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripService: TripDataService
  ) {}

  ngOnInit(): void {
    this.addForm = this.formBuilder.group({
      _id: [''],
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required],
    });
  }

public onSubmit(): void {
  this.submitted = true;

  console.log('Submit clicked');
  console.log('Form valid:', this.addForm.valid);
  console.log('Form value:', this.addForm.value);

  if (this.addForm.valid) {
    this.tripService.addTrip(this.addForm.value).subscribe({
      next: (data: any) => {
        console.log('Saved successfully:', data);
        this.router.navigate(['']);
      },
      error: (error: any) => {
        console.log('Error:', error);
      }
    });
  } else {
    console.log('Form is invalid');
  }
}

  get f() { return this.addForm.controls; }
}