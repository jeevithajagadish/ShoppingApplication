import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-field-error',
  imports: [],
  templateUrl: './field-error.component.html',
  styleUrl: './field-error.component.scss'
})
export class FieldErrorComponent {
  @Input() control!: AbstractControl | null;

  get errorMessage(): string | null {
    if (!this.control) return null;

    const errors = this.control.errors;
    if (errors) {
      // Customize your error messages here
      if (errors['required']) return 'This field is required.';
      if (errors['minlength']) return 'Minimum length is ' + errors['minlength'].requiredLength;
      if (errors['invalidPhone']) return 'Invalid phone number.';
      if (errors['minAge']) return 'You must be at least ' + errors['minAge'].requiredAge + ' years old.';
      if (errors['emailTaken']) return 'This email is already registered.';
      if (errors['usernameTaken']) return 'This username is already taken.';
      if (errors['passwordMismatch']) return 'Passwords do not match.';
      if (errors['uppercase']) return 'Must contain at least one uppercase letter.';
      if (errors['lowercase']) return 'Must contain at least one lowercase letter.';
      if (errors['digit']) return 'Must contain at least one digit.';
      if (errors['specialChar']) return 'Must contain at least one special character.';
    }
    return null;
  }

}
