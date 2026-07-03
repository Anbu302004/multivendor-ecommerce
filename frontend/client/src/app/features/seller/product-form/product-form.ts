import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../core/services/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductForm implements OnInit {
  isEdit = false;
  productId = '';

  name = '';
  description = '';
  price: number | null = null;
  stock: number | null = null;
  category = '';
  error = '';
  saving = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.productId = id;
      this.productService.getById(id).subscribe({
        next: (data) => {
          this.name = data.name;
          this.description = data.description;
          this.price = data.price;
          this.stock = data.stock;
          this.category = data.category;
        },
        error: () => { this.error = 'Failed to load product'; }
      });
    }
  }

  onSubmit() {
    this.saving = true;
    this.error = '';

    const payload = {
      name: this.name,
      description: this.description,
      price: this.price,
      stock: this.stock,
      category: this.category
    };

    const request = this.isEdit
      ? this.productService.update(this.productId, payload)
      : this.productService.create(payload);

    request.subscribe({
      next: () => this.router.navigate(['/seller/dashboard']),
      error: (err) => {
        this.error = err.error?.message || 'Failed to save product';
        this.saving = false;
      }
    });
  }
}