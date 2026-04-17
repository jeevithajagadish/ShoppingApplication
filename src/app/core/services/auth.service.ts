import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


@Injectable(
  {providedIn: 'root'}
)
export class AuthService {
  checkUsernameAvailability(username: string): Observable<boolean> {
    // Simulate an API call with a delay  
    return new Observable<boolean>(observer => {
      setTimeout(() => {
        // For demo, let's say usernames containing "taken" are unavailable
        observer.next(!username.includes('taken'));
        observer.complete();
      }, 1000); 
    });
  }

  constructor() { }

  checkEmailAvailability(email: string) {
    // Simulate an API call with a delay
    return new Observable<boolean>(observer => {
      setTimeout(() => {
        // For demo, let's say emails containing "taken" are unavailable
        observer.next(!email.includes('taken'));
        observer.complete();
      }, 1000);
    });
  }
}
