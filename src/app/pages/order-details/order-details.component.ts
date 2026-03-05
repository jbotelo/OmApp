import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { OrderDto } from '../../models/order.models';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.css']
})
export class OrderDetailsComponent implements OnInit {

  // The order data we'll display. Starts as null (not loaded yet).
  order: OrderDto | null = null;
  errorMessage = '';
  isLoading = true;

  // ActivatedRoute gives us access to the current route's information,
  // including the URL parameters (like the :id we defined in routing).
  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService
  ) {}

  // ngOnInit is a LIFECYCLE HOOK. Angular calls it once, right after
  // creating the component. This is the best place to fetch data.
  // (Don't fetch data in the constructor — it's too early.)
  ngOnInit(): void {
    // Read the "id" parameter from the URL.
    // e.g., if URL is /order-details/42, this gives us "42" (as a string).
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      const id = Number(idParam); // Convert string to number
      this.loadOrder(id);
    }
  }

  private loadOrder(id: number): void {
    this.orderService.getOrder(id).subscribe({
      next: (order) => {
        this.order = order;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.detail || 'Failed to load order.';
        this.isLoading = false;
      }
    });
  }

  // Helper to calculate the total price of all items
  getTotal(): number {
    if (!this.order) return 0;
    return this.order.orderItems.reduce(
      (sum, item) => sum + (item.price * item.quantity), 0
    );
  }
}
