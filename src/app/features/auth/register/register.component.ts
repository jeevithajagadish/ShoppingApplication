import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { emailAvailabilityValidator, minAgeValidator, passwordMatchValidator, phoneValidator, usernameAvailabilityValidator } from '../../../shared/validators';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  registerForm!: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService) {}

  ngOnInit() {
    this.registerForm = this.fb.group({

      personalInfo: this.fb.group({
        firstName:   ['', [Validators.required, Validators.minLength(2)]],
        lastName:    ['', [Validators.required, Validators.minLength(2)]],
        dateOfBirth: ['', [Validators.required, minAgeValidator(18)]],
        gender:      [''],
        countryCode: ['+91'],
        phone:       ['', [Validators.required, phoneValidator]],
      }),
      accountDetails: this.fb.group({
        email :['', [Validators.required, Validators.email],
         [emailAvailabilityValidator(this.authService)]],
        userName : ['', [Validators.required, Validators.minLength(4), Validators.maxLength(20)],
          [usernameAvailabilityValidator(this.authService)]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]],
        securityQuestion: ['', [Validators.required]],
        securityAnswer: ['', [Validators.required]],
      }, { validators: passwordMatchValidator }),

    });
  }

  onSubmitFn() {
    // if (this.registerForm.valid) {
    //   console.log('Form Submitted!', this.registerForm.value);
    // } else {
    //   console.log('Form is invalid');
    // }
  } 
}
