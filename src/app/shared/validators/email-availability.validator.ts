import { AbstractControl, ValidationErrors } from "@angular/forms";
import { AuthService } from "../../core/services/auth.service";
import { catchError, debounceTime, first, map, Observable, of, switchMap } from "rxjs";

export function emailAvailabilityValidator(authService: AuthService) {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
        if (!control.value) { return of(null); } // Let required validator handle empty case

        return control.valueChanges.pipe(
            debounceTime(500),
            switchMap( email => authService.checkEmailAvailability(email).pipe(
                map(isAvailable => isAvailable ? null : { emailTaken: true }),
                catchError(() => of(null)) // In case of error, consider email as available
            )),
            first()
        )
    }

}
