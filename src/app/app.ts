import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { futureDateOnly } from './validators/future-date-only.validator';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ReactiveFormsModule, NgIf, NgFor],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('millway-condo-rentals');

  minDate: string;
  form: FormGroup;
  viewingTimes: string[] = [];
  submitting = false;
  submitSuccess = false;
  submitError: string | null = null;

  constructor(private fb: FormBuilder) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.minDate = tomorrow.toISOString().split('T')[0];
    this.form = this.fb.group({
      address: ['', Validators.required],
      unitType: ['', Validators.required],
      viewingDate: ['', [Validators.required, futureDateOnly]],
      viewingTime: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      message: [''],
      // ✅ NEW booleans for sliders
      parking: [false],          // toggle
      parkingType: [''],         // indoor/outdoor (required only if parking=true)
      locker: [false],           // toggle
    });
    this.generateViewingTimes();

    // ✅ Conditional requirement: if parking=yes => parkingType required; else clear it
    this.form.get('parking')!.valueChanges.subscribe((isParking: boolean) => {
      const parkingTypeCtrl = this.form.get('parkingType')!;

      if (isParking) {
        parkingTypeCtrl.setValidators([Validators.required]);

        // optional: default to indoor when they turn parking on
        if (!parkingTypeCtrl.value) parkingTypeCtrl.setValue('indoor');
      } else {
        parkingTypeCtrl.clearValidators();
        parkingTypeCtrl.setValue(''); // clear if toggled off
        parkingTypeCtrl.markAsUntouched();
      }

      parkingTypeCtrl.updateValueAndValidity();
    });
}

  generateViewingTimes() {
    const startHour = 10; // 10 AM
    const endHour = 19;   // 7 PM
    const intervalMinutes = 15;

    for (let hour = startHour; hour <= endHour; hour++) {
      for (let min = 0; min < 60; min += intervalMinutes) {
        if (hour === endHour && min > 0) break;

        const date = new Date();
        date.setHours(hour, min, 0, 0);

        this.viewingTimes.push(
          date.toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          })
        );
      }
    }
  }

async onSubmit() {
  console.log('FORM SUBMITTED', this.form.value);

  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  this.submitting = true;
  this.submitError = null;

  try {
    const v = this.form.value;

    const payload = {
      address: v.address,
      unitType: v.unitType,
      viewingDate: v.viewingDate,
      viewingTime: v.viewingTime,
      firstName: v.firstName,
      lastName: v.lastName,
      email: v.email,
      phone: v.phone,
      message: v.message,

      parking: v.parking ? 'Yes' : 'No',
      parkingType: v.parking ? v.parkingType : '',
      locker: v.locker ? 'Yes' : 'No',
    };

    const res = await fetch('https://formspree.io/f/xlggejdn', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      throw new Error(data?.error || 'Formspree submission failed');
    }

    this.submitSuccess = true;
    this.form.reset({
      parking: false,
      locker: false,
      parkingType: '',
    });
  } catch (err: any) {
    this.submitError = err.message || 'Submission failed';
  } finally {
    this.submitting = false;
  }
}


}
