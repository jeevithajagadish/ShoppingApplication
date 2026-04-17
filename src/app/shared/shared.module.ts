import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FieldErrorComponent } from './components/field-error/field-error.component';



@NgModule({
  declarations: [],
  imports: [
    CommonModule, FieldErrorComponent
  ], exports: [FieldErrorComponent]
})
export class SharedModule { }
