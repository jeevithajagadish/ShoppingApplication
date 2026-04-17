import { Component, Input } from '@angular/core';
import { Form, FormGroup } from '@angular/forms';
import { get } from 'http';
import { getPasswordStrength } from '../../../../../shared/validators';

@Component({
  selector: 'app-account-details',
  standalone: false,
  templateUrl: './account-details.component.html',
  styleUrl: './account-details.component.scss'
})
export class AccountDetailsComponent {

  @Input() parentForm!: FormGroup;

  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  get section(): FormGroup {
    return this.parentForm.get('accountDetails') as FormGroup
  }

  securityQuestions = [ 'What was the name of your first pet?',
    'What city were you born in?',
    'What is your mother\'s maiden name?',
    'What was the name of your first school?',
    'What is your favourite movie?',
  ];

  get passwordStrength(): number {
    const password = this.section.get('password')?.value || '';
    return getPasswordStrength(password);
  }

   // CSS modifier class for colour coding the bars
  get strengthClass(): string {
    const classes = ['weak', 'fair', 'good', 'strong'];
    return classes[this.passwordStrength] || 'weak';
  }

  get isEmailPending(): boolean {
    return this.section.get('email')?.status === 'PENDING' ;
  }

  get isUsernamePending(): boolean {
    return this.section.get('userName')?.status === 'PENDING' ;
  } 

}
