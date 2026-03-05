import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginDto } from '../../models/auth.models';

// @Component is a decorator that tells Angular:
// "This class is a component. Here's its HTML selector, template, and styles."
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  // These properties are bound to the form inputs via [(ngModel)].
  // When the user types, these values update automatically (two-way binding).
  email = '';
  password = '';

  // Holds error messages to display to the user
  errorMessage = '';

  // Tracks whether a request is in progress (to disable the button)
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  // Called when the user clicks "Login"
  onLogin(): void {
    this.isLoading = true;
    this.errorMessage = '';

    // Build the request body matching what the API expects
    const credentials: LoginDto = {
      email: this.email,
      password: this.password
    };

    // Call the auth service. Remember, this returns an Observable.
    // We must .subscribe() for the HTTP request to actually fire.
    this.authService.login(credentials).subscribe({
      // "next" runs when the request succeeds
      next: () => {
        // Token is already saved (the service does it in tap()).
        // Navigate to the home page.
        this.router.navigate(['/home']);
      },
      // "error" runs when the request fails (wrong password, server down, etc.)
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.detail || 'Login failed. Please check your credentials.';
      }
    });
  }
}
