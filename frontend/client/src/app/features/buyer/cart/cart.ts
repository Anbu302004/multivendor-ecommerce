import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OrderService } from '../../../core/services/order';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {
  cartItems: any[] = [];
  street = '';
  city = '';
  state = '';
  pincode = '';
  phone = '';
  error = '';
  placing = false;

  constructor(private orderService: OrderService, private router: Router) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
  }

  get total(): number {
    return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  placeOrder() {
    if (!this.street || !this.city || !this.state || !this.pincode || !this.phone) {
      this.error = 'Please fill all shipping address fields';
      return;
    }

    this.placing = true;
    this.error = '';

    const items = this.cartItems.map(item => ({
      productId: item.productId,
      quantity: item.quantity
    }));

    const shippingAddress = {
      street: this.street,
      city: this.city,
      state: this.state,
      pincode: this.pincode,
      phone: this.phone
    };

    this.orderService.createOrder({ items, shippingAddress }).subscribe({
      next: () => {
        localStorage.removeItem('cart');
        this.placing = false;
        this.router.navigate(['/my-orders']);
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to place order';
        this.placing = false;
      }
    });
  }
}