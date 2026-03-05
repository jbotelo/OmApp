// These interfaces define the shape of Order-related data.
// They match exactly what the API expects and returns.

// --- What the API RETURNS ---

export interface OrderItemDto {
  orderItemID: number;
  orderID: number;
  productId: number;
  quantity: number;
  price: number;
}

export interface OrderDto {
  orderID: number;
  createDate: string; // ISO date-time string
  customerName: string | null;
  orderItems: OrderItemDto[];
}

// --- What we SEND to the API ---

export interface CreateOrderItemDto {
  productId: number;
  quantity: number;
  price: number;
}

export interface CreateOrderDto {
  customerName: string | null;
  orderItems: CreateOrderItemDto[];
}

export interface UpdateOrderItemDto {
  productId: number;
  quantity: number;
  price: number;
}

export interface UpdateOrderDto {
  orderID: number;
  customerName: string | null;
  orderItems: UpdateOrderItemDto[];
}
