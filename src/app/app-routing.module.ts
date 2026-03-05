import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// We import each page component that the router needs to display
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { CreateOrderComponent } from './pages/create-order/create-order.component';
import { OrderDetailsComponent } from './pages/order-details/order-details.component';

// We'll create this guard in Step 5 — it blocks unauthenticated users
import { AuthGuard } from './guards/auth.guard';

// "Routes" is an array that maps URL paths to components.
// Each object says: "when the URL matches this path, show this component."
const routes: Routes = [
  // If someone visits just "/", redirect them to the login page
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // The login page — no guard needed (anyone can see it)
  { path: 'login', component: LoginComponent },

  // The home page — protected by AuthGuard (must be logged in)
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },

  // The create-order form — also protected
  { path: 'create-order', component: CreateOrderComponent, canActivate: [AuthGuard] },

  // Order details page — takes an "id" parameter from the URL
  // e.g., /order-details/42 means id=42
  { path: 'order-details/:id', component: OrderDetailsComponent, canActivate: [AuthGuard] },
];

@NgModule({
  // RouterModule.forRoot() sets up the router with our routes.
  // "forRoot" means this is the main (root) router for the entire app.
  imports: [RouterModule.forRoot(routes)],

  // We export RouterModule so any module that imports AppRoutingModule
  // can use router directives like <router-outlet> and routerLink.
  exports: [RouterModule]
})
export class AppRoutingModule { }
