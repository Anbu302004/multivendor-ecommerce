import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { ProductList } from './features/buyer/product-list/product-list';
import { ProductDetail } from './features/buyer/product-detail/product-detail';
import { authGuard } from './core/guards/auth-guard';
import { Cart } from './features/buyer/cart/cart';
import { Dashboard } from './features/seller/dashboard/dashboard';
import { ProductForm } from './features/seller/product-form/product-form';
import { roleGuard } from './core/guards/role-guard';
import { AdminPanel } from './features/admin/admin-panel/admin-panel';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'products', component: ProductList },
  { path: 'products/:id', component: ProductDetail, canActivate: [authGuard] },
  { path: 'cart', component: Cart, canActivate: [authGuard] },
  { path: 'seller/dashboard', component: Dashboard, canActivate: [authGuard, roleGuard(['seller'])] },
  { path: 'seller/product-form', component: ProductForm, canActivate: [authGuard, roleGuard(['seller'])] },
  { path: 'seller/product-form/:id', component: ProductForm, canActivate: [authGuard, roleGuard(['seller'])] },
  { path: 'admin', component: AdminPanel, canActivate: [authGuard, roleGuard(['admin'])] }
];