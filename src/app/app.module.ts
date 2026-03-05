import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Page components
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { CreateOrderComponent } from './pages/create-order/create-order.component';
import { OrderDetailsComponent } from './pages/order-details/order-details.component';

// Interceptor
import { AuthInterceptor } from './interceptors/auth.interceptor';

// @NgModule is the "wiring" of your app. It tells Angular:
// - declarations: what components exist
// - imports: what other modules this module needs
// - providers: what services/interceptors to register
// - bootstrap: which component to start the app with
@NgModule({
  declarations: [
    // Every component must be declared here so Angular knows about it.
    AppComponent,
    LoginComponent,
    HomeComponent,
    CreateOrderComponent,
    OrderDetailsComponent
  ],
  imports: [
    BrowserModule,

    // HttpClientModule enables the HttpClient service (for API calls).
    // Without this import, HttpClient won't be available for injection.
    HttpClientModule,

    // FormsModule enables [(ngModel)] two-way binding in templates.
    // Without this, Angular won't recognize the ngModel directive.
    FormsModule,

    // Our routing configuration (the routes we defined in Step 2).
    AppRoutingModule
  ],
  providers: [
    // Register our interceptor. This tells Angular:
    // "Use AuthInterceptor for all HTTP requests."
    // HTTP_INTERCEPTORS is a special token. "multi: true" means
    // multiple interceptors can be registered (not just one).
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
