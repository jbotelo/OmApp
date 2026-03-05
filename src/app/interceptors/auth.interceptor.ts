import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

// An Interceptor sits between your app and the HTTP layer.
// Every outgoing request passes through here BEFORE it's sent.
// This is perfect for attaching the JWT token automatically,
// so you don't have to add it manually to every API call.
@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService) {}

  // "intercept" is called for EVERY HTTP request your app makes.
  // - req: the original request
  // - next: the next handler in the chain (eventually sends the request)
  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const token = this.authService.getAccessToken();

    // If we have a token, clone the request and add the Authorization header.
    // Requests are immutable in Angular, so we must clone to modify.
    if (token) {
      const clonedReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next.handle(clonedReq);
    }

    // No token? Just pass the request through unchanged.
    return next.handle(req);
  }
}
