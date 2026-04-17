import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators,  } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',

})
export class LoginComponent {

loginForm: FormGroup = new FormGroup({
  email: new FormControl('', [Validators.required, Validators.email]),
  password: new FormControl('', [Validators.required, Validators.minLength(6)])
});
  onSubmitFn() {
      const email = this.loginForm.get('email')?.value

      const password = this.loginForm.get('password')?.value

      console.log('Email:', email);
      console.log('Password:', password);
}

}
