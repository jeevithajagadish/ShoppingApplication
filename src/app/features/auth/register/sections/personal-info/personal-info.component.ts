import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-personal-info',
  standalone: false,
  templateUrl: './personal-info.component.html',
  styleUrls: ['./personal-info.component.scss']
})
export class PersonalInfoComponent {

  @Input() parentForm!: FormGroup;

  get personalInfoForm(): FormGroup {
    return this.parentForm.get('personalInfo') as FormGroup
  }

  get initials(): string {
    const fname = this.personalInfoForm.get('firstName')?.value;
    const lname = this.personalInfoForm.get('lastName')?.value;
    return `${fname ? fname[0].toUpperCase() : ''}${lname ? lname[0].toUpperCase() : ''}`;
  }

  // Country code options for the phone prefix dropdown
  countryCodes = [
    { code: '+91', flag: '🇮🇳', label: 'IN' },
    { code: '+1',  flag: '🇺🇸', label: 'US' },
    { code: '+44', flag: '🇬🇧', label: 'UK' },
    { code: '+61', flag: '🇦🇺', label: 'AU' },
    { code: '+65', flag: '🇸🇬', label: 'SG' },
  ];

  genderOptions = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

  ngOnInit(): void {
    // Listen to firstName/lastName changes to update avatar live
    // This is purely for UI — no validator logic here
    // this.personalInfoForm.get('firstName')?.valueChanges.subscribe(() => {
    //   // initials getter auto-recomputes — nothing extra needed
    // });
  }
}
