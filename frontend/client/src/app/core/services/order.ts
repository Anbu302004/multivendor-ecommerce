import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:5000/api/orders';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private http: HttpClient) {}

  createOrder(data: any): Observable<any> {
    return this.http.post(API_URL, data);
  }

  getMyOrders(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/my-orders`);
  }

  getSellerOrders(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/seller-orders`);
  }

  updateStatus(id: string, status: string): Observable<any> {
    return this.http.put(`${API_URL}/${id}/status`, { status });
  }
}