import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// A Guard is like a bouncer at a club door.
// Before Angular shows a protected page, it asks the guard:
// "Can this user activate (enter) this route?"
// If the guard returns true → user enters.
// If the guard returns false → user is blocked (we redirect to login).
@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router  // Router lets us navigate programmatically
  ) {}

  canActivate(): boolean {
    if (this.authService.isLoggedIn()) {
      return true; // User has a token → allow access
    }

    // No token → redirect to login page
    this.router.navigate(['/login']);
    return false;
  }
}
