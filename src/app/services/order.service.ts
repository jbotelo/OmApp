import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateOrderDto, OrderDto } from '../models/order.models';

@Injectable({ providedIn: 'root' })
export class OrderService {

  private apiUrl = 'https://localhost:7134/api/v1/order';

  constructor(private http: HttpClient) {}

  // POST to create a new order.
  // We send a CreateOrderDto and expect an OrderDto back.
  createOrder(order: CreateOrderDto): Observable<OrderDto> {
    return this.http.post<OrderDto>(`${this.apiUrl}/create-order`, order);
  }

  // GET a single order by its ID.
  // The API returns an OrderDto with all the order details.
  getOrder(id: number): Observable<OrderDto> {
    return this.http.get<OrderDto>(`${this.apiUrl}/get-order/${id}`);
  }
}
