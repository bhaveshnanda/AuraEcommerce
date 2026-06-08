import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

export interface OrderItem {
  product: string;
  name?: string;
  price?: number;
  quantity: number;
}

export interface CreateOrderRequest {
  customerName: string;
  address: string;
  mobile: string;
  items: OrderItem[];
  total: number;
}

export interface Order {
  _id: string;
  customerName: string;
  address: string;
  mobile: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
}

export interface OrderResponse {
  success: boolean;
  data: Order;
}

export interface OrdersResponse {
  success: boolean;
  count: number;
  data: Order[];
}

@Injectable({ providedIn: 'root' })
export class ApiOrderService {
  constructor(private http: HttpClient) {}

  createOrder(orderData: CreateOrderRequest): Observable<Order> {
    return this.http.post<OrderResponse>(`${environment.apiUrl}/orders`, orderData).pipe(
      map(response => response.data)
    );
  }

  getOrders(): Observable<Order[]> {
    return this.http.get<OrdersResponse>(`${environment.apiUrl}/orders`).pipe(
      map(response => response.data)
    );
  }

  getOrderById(id: string): Observable<Order> {
    return this.http.get<OrderResponse>(`${environment.apiUrl}/orders/${id}`).pipe(
      map(response => response.data)
    );
  }

  updateOrderStatus(id: string, status: string): Observable<Order> {
    return this.http.put<OrderResponse>(`${environment.apiUrl}/orders/${id}/status`, { status }).pipe(
      map(response => response.data)
    );
  }
}
