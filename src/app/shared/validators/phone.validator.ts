import { FormControl } from "@angular/forms";

export function phoneValidator(control: FormControl) {
    if(!control.value) return null;
    const phoneRegex = /^\d{10}$/; 
    if(phoneRegex.test(control.value)) {
        return null
    } else {
        return { invalidPhone: true }
    }
}
