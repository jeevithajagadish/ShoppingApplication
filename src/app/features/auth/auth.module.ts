import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule } from './auth-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { PersonalInfoComponent } from './register/sections/personal-info/personal-info.component';
import { SharedModule } from '../../shared/shared.module';
import { AccountDetailsComponent } from "./register/sections/account-details/account-details.component";

@NgModule({
  declarations: [ 
    LoginComponent,
    RegisterComponent,
    PersonalInfoComponent,
    AccountDetailsComponent
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    ReactiveFormsModule,
    SharedModule,
],
  exports: [ReactiveFormsModule, SharedModule]
})
export class AuthModule { }
