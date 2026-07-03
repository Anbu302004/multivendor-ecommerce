import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../core/services/admin';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-panel.html',
  styleUrl: './admin-panel.css'
})
export class AdminPanel implements OnInit {
  pendingSellers: any[] = [];
  allUsers: any[] = [];
  allOrders: any[] = [];
  activeTab: 'sellers' | 'users' | 'orders' = 'sellers';
  loading = true;

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.loadPendingSellers();
  }

  loadPendingSellers() {
    this.loading = true;
    this.adminService.getPendingSellers().subscribe({
      next: (data) => { this.pendingSellers = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  loadUsers() {
    this.loading = true;
    this.adminService.getAllUsers().subscribe({
      next: (data) => { this.allUsers = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  loadOrders() {
    this.loading = true;
    this.adminService.getAllOrders().subscribe({
      next: (data) => { this.allOrders = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  switchTab(tab: 'sellers' | 'users' | 'orders') {
    this.activeTab = tab;
    if (tab === 'sellers') this.loadPendingSellers();
    if (tab === 'users') this.loadUsers();
    if (tab === 'orders') this.loadOrders();
  }

  approve(id: string) {
    this.adminService.approveSeller(id).subscribe({
      next: () => this.loadPendingSellers(),
      error: (err) => alert(err.error?.message || 'Failed')
    });
  }

  reject(id: string) {
    if (!confirm('Reject and remove this seller?')) return;
    this.adminService.rejectSeller(id).subscribe({
      next: () => this.loadPendingSellers(),
      error: (err) => alert(err.error?.message || 'Failed')
    });
  }
}