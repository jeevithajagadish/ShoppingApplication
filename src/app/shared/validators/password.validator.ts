import { AbstractControl, ValidationErrors } from "@angular/forms";

enum PasswordStrength {
  Empty = 'Empty',
  Weak = 'Weak',
  Fair = 'Fair',
  Medium = 'Medium',
  Strong = 'Strong'
}

export function passwordValidator(control: AbstractControl): ValidationErrors | null {
  const value: string = control.value || '';   
  
  if (!value) {
    return null; // Let required validator handle empty case
  }

  const errors: ValidationErrors = {};

  if (value.length < 8) {
    errors['minlength'] = { requiredLength: 8, actualLength: value.length };
  }
    if (!/[A-Z]/.test(value)) { 
    errors['uppercase'] = true;
  }
    if (!/[a-z]/.test(value)) {
    errors['lowercase'] = true;
    }
    if (!/[0-9]/.test(value)) {
    errors['digit'] = true;
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
    errors['specialChar'] = true;
    }
  return Object.keys(errors).length ? errors : null;
}

export function getPasswordStrength(value: string): number {
    if (!value) return 0;
    let strengthPoints = 0;
    if (value.length >= 8) strengthPoints++;
    if (/[A-Z]/.test(value)) strengthPoints++;
    if (/[a-z]/.test(value)) strengthPoints++;
    if (/[0-9]/.test(value)) strengthPoints++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(value)) strengthPoints++;
    
    return strengthPoints;

}
