
---

# User Flow

1. `/login`  
   - User enters **email & password**  
   - `AuthService` calls the API  
   - Token saved to **localStorage**  
   - Redirected to `/home`

2. `/home`  
   - User sees **"Create New Order"** link  
   - Clicks it  
   - Navigated to `/create-order`

3. `/create-order`  
   - User fills in **customer name + order items**  
   - Clicks **"Create Order"**  
   - `OrderService` posts to API  
   - Automatically navigated to `/order-details/ID`

4. `/order-details/:id`  
   - Component reads the **ID from the URL**  
   - Fetches order from API  
   - Displays all details

---

# Key Angular Concepts Covered

| Concept | Where Used |
|------|------|
| Components | Every page (login, home, etc.) |
| Modules | AppModule, AppRoutingModule |
| Services & DI | AuthService, OrderService |
| Two-way binding `[(ngModel)]` | All form inputs |
| Event binding `(click)` | Buttons |
| Property binding `[disabled]` | Submit buttons |
| `*ngIf` | Conditional error/loading messages |
| `*ngFor` | Looping over order items |
| Pipes (`date`, `currency`) | Order details display |
| Routing & `routerLink` | Navigation between pages |
| Route parameters `(:id)` | Order details page |
| Lifecycle hooks (`ngOnInit`) | Loading data on page init |
| Interceptors | Auto-attaching JWT tokens |
| Guards | Protecting routes |
| Observables & `subscribe()` | All API calls |