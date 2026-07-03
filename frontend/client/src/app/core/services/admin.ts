import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:5000/api/admin';

@Injectable({ providedIn: 'root' })
export class AdminService {
  constructor(private http: HttpClient) {}

  getPendingSellers(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/sellers/pending`);
  }

  approveSeller(id: string): Observable<any> {
    return this.http.put(`${API_URL}/sellers/${id}/approve`, {});
  }

  rejectSeller(id: string): Observable<any> {
    return this.http.delete(`${API_URL}/sellers/${id}/reject`);
  }

  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/users`);
  }

  getAllOrders(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/orders`);
  }

  getAllProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/products`);
  }
}