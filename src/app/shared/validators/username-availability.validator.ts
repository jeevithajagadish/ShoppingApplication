import { AbstractControl, ValidationErrors } from "@angular/forms";
import { AuthService } from "../../core/services/auth.service";
import { catchError, debounceTime, first, map, Observable, of, switchMap } from "rxjs";

export function usernameAvailabilityValidator(authService: AuthService) {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
        if (!control.value) { return of(null); } // Let required validator handle empty case 
        
        return control.valueChanges.pipe(
            debounceTime(500),
            switchMap( username => authService.checkUsernameAvailability(username).pipe(
                map(isAvailable => isAvailable ? null : { usernameTaken: true }),  
                catchError(() => of(null)) // In case of error, consider username as available
            )),
            first()
        )
    } 

}