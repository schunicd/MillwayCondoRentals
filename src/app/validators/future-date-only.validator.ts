import { AbstractControl, ValidationErrors } from '@angular/forms';

export function futureDateOnly(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;

  const selected = new Date(control.value);
  selected.setHours(0, 0, 0, 0);

  const tomorrow = new Date();
  tomorrow.setHours(0, 0, 0, 0);
  tomorrow.setDate(tomorrow.getDate() + 1);

  return selected < tomorrow ? { futureDateOnly: true } : null;
}
