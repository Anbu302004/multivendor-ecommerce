import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product';
import { OrderService } from '../../../core/services/order';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  products: any[] = [];
  orders: any[] = [];
  loading = true;
  activeTab: 'products' | 'orders' = 'products';

  constructor(
    private productService: ProductService,
    private orderService: OrderService
  ) {}

  ngOnInit() {
    this.loadProducts();
    this.loadOrders();
  }

  loadProducts() {
    this.productService.getMyProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  loadOrders() {
    this.orderService.getSellerOrders().subscribe({
      next: (data) => { this.orders = data; },
      error: () => {}
    });
  }

  deleteProduct(id: string) {
    if (!confirm('Delete this product?')) return;
    this.productService.delete(id).subscribe({
      next: () => this.loadProducts(),
      error: (err) => alert(err.error?.message || 'Failed to delete')
    });
  }

  updateOrderStatus(orderId: string, status: string) {
    this.orderService.updateStatus(orderId, status).subscribe({
      next: () => this.loadOrders(),
      error: (err) => alert(err.error?.message || 'Failed to update')
    });
  }
}