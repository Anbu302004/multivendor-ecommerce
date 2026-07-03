import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail implements OnInit {
  product: any = null;
  loading = true;
  error = '';
  quantity = 1;
  addedMessage = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productService.getById(id).subscribe({
        next: (data) => {
          this.product = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Product not found';
          this.loading = false;
        }
      });
    }
  }

  addToCart() {
    const cartItem = {
      productId: this.product._id,
      name: this.product.name,
      price: this.product.price,
      quantity: this.quantity
    };

    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingIndex = existingCart.findIndex((item: any) => item.productId === cartItem.productId);

    if (existingIndex > -1) {
      existingCart[existingIndex].quantity += this.quantity;
    } else {
      existingCart.push(cartItem);
    }

    localStorage.setItem('cart', JSON.stringify(existingCart));
    this.addedMessage = 'Added to cart!';
    setTimeout(() => this.addedMessage = '', 2000);
  }
}