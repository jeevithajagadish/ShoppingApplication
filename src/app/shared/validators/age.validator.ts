import { AbstractControl, ValidatorFn } from "@angular/forms";

export function minAgeValidator(minAge: number): ValidatorFn {
    return (control: AbstractControl) => {
        let age = new Date().getFullYear() - new Date(control.value).getFullYear();
        const monthDiff = new Date().getMonth() - new Date(control.value).getMonth();
        const dayDiff = new Date().getDate() - new Date(control.value).getDate();   
            if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {    
                age--;
            }
        if (age && age < minAge) {
            return { minAge: { requiredAge: minAge, actualAge: age } };
        }
        return null;
    };
}