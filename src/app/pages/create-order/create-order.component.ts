import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { CreateOrderDto, CreateOrderItemDto } from '../../models/order.models';

@Component({
  selector: 'app-create-order',
  templateUrl: './create-order.component.html',
  styleUrls: ['./create-order.component.css']
})
export class CreateOrderComponent {

  customerName = '';
  errorMessage = '';
  isLoading = false;

  // An array of order items. We start with one empty item.
  // Each item has productId, quantity, and price.
  orderItems: CreateOrderItemDto[] = [
    { productId: 0, quantity: 1, price: 0 }
  ];

  constructor(
    private orderService: OrderService,
    private router: Router
  ) {}

  // Adds a new blank item to the list.
  // Angular will automatically render a new row in the template
  // because the template loops over this array with *ngFor.
  addItem(): void {
    this.orderItems.push({ productId: 0, quantity: 1, price: 0 });
  }

  // Removes an item by its index in the array.
  removeItem(index: number): void {
    this.orderItems.splice(index, 1);
  }

  // Called when the user submits the form.
  onSubmit(): void {
    this.isLoading = true;
    this.errorMessage = '';

    // Build the request body
    const order: CreateOrderDto = {
      customerName: this.customerName || null,
      orderItems: this.orderItems
    };

    this.orderService.createOrder(order).subscribe({
      next: (createdOrder) => {
        // The API returns the created order with its new ID.
        // We navigate to the order details page using that ID.
        this.router.navigate(['/order-details', createdOrder.orderID]);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.detail || 'Failed to create order. Please try again.';
      }
    });
  }
}
