import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { OrderService, Order } from '../../../core/services/order.service';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  template: `
    <div class="dashboard-page">
      <div class="container">
        <div class="dashboard-header">
          <h1>My Account</h1>
        </div>

        <div class="dashboard-layout">
          <aside class="dashboard-sidebar">
            <nav>
              <a [routerLink]="['/user/dashboard']" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
                Profile
              </a>
              <a [routerLink]="['/user/orders']" routerLinkActive="active">
                My Orders
              </a>
              <a (click)="activeTab = 'edit-profile'" [class.active]="activeTab === 'edit-profile'">
                Edit Profile
              </a>
              <a (click)="activeTab = 'change-password'" [class.active]="activeTab === 'change-password'">
                Change Password
              </a>
            </nav>
          </aside>

          <main class="dashboard-content">
            @if (activeTab === 'profile') {
              <div class="profile-section">
                <h2>Profile Information</h2>
                @if (authService.currentUser(); as user) {
                  <div class="profile-info">
                    <div class="info-row">
                      <label>Name:</label>
                      <span>{{ user.name }}</span>
                    </div>
                    <div class="info-row">
                      <label>Email:</label>
                      <span>{{ user.email }}</span>
                    </div>
                    <div class="info-row">
                      <label>Phone:</label>
                      <span>{{ user.phone }}</span>
                    </div>
                    <div class="info-row">
                      <label>Account Type:</label>
                      <span>{{ user.role === 'admin' ? 'Administrator' : 'Customer' }}</span>
                    </div>
                  </div>
                }
              </div>
            }

            @if (activeTab === 'edit-profile') {
              <div class="edit-profile-section">
                <h2>Edit Profile</h2>
                <form (ngSubmit)="updateProfile()">
                  <div class="form-group">
                    <label>Name</label>
                    <input type="text" [(ngModel)]="profileData.name" name="name">
                  </div>
                  <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" [(ngModel)]="profileData.phone" name="phone">
                  </div>
                  <button type="submit" class="btn btn-primary">Update Profile</button>
                </form>
              </div>
            }

            @if (activeTab === 'change-password') {
              <div class="password-section">
                <h2>Change Password</h2>
                <form (ngSubmit)="changePassword()">
                  <div class="form-group">
                    <label>Current Password</label>
                    <input type="password" [(ngModel)]="passwordData.currentPassword" name="currentPassword">
                  </div>
                  <div class="form-group">
                    <label>New Password</label>
                    <input type="password" [(ngModel)]="passwordData.newPassword" name="newPassword">
                  </div>
                  <button type="submit" class="btn btn-primary">Change Password</button>
                </form>
              </div>
            }

            @if (activeTab === 'orders' || activeTab === 'profile') {
              <div class="orders-section">
                <h2>Recent Orders</h2>
                @if (loading) {
                  <p>Loading orders...</p>
                } @else if (orders.length === 0) {
                  <div class="no-orders">
                    <p>No orders yet</p>
                    <a routerLink="/products" class="btn btn-primary">Start Shopping</a>
                  </div>
                } @else {
                  <div class="orders-list">
                    @for (order of orders.slice(0, 5); track order._id) {
                      <div class="order-card">
                        <div class="order-header">
                          <span class="order-id">Order #{{ order._id.slice(-8) }}</span>
                          <span class="order-status" [class]="order.orderStatus.toLowerCase()">
                            {{ order.orderStatus }}
                          </span>
                        </div>
                        <div class="order-details">
                          <p>Items: {{ order.products.length }}</p>
                          <p>Total: ₹{{ order.totalAmount }}</p>
                          <p>Date: {{ order.createdAt | date:'mediumDate' }}</p>
                        </div>
                        <a [routerLink]="['/user/orders', order._id]" class="view-details">View Details</a>
                      </div>
                    }
                  </div>
                  @if (orders.length > 5) {
                    <a routerLink="/user/orders" class="view-all">View All Orders</a>
                  }
                }
              </div>
            }
          </main>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-page { padding: 40px 0; }
    .dashboard-header { margin-bottom: 30px; }
    .dashboard-header h1 { font-size: 32px; }
    .dashboard-layout { display: grid; grid-template-columns: 250px 1fr; gap: 40px; }
    .dashboard-sidebar nav { background: #f9f9f9; padding: 20px; border-radius: 8px; }
    .dashboard-sidebar nav a { display: block; padding: 15px; margin-bottom: 10px; border-radius: 4px; color: #333; cursor: pointer; transition: all 0.3s; text-decoration: none; }
    .dashboard-sidebar nav a:hover, .dashboard-sidebar nav a.active { background: #d63384; color: white; }
    .dashboard-content h2 { font-size: 24px; margin-bottom: 20px; }
    .profile-info { background: #f9f9f9; padding: 30px; border-radius: 8px; }
    .profile-info .info-row { display: flex; padding: 15px 0; border-bottom: 1px solid #eee; }
    .profile-info .info-row label { width: 150px; font-weight: 600; color: #333; }
    .profile-info .info-row span { color: #666; }
    .form-group { margin-bottom: 20px; }
    .form-group label { display: block; margin-bottom: 8px; font-weight: 500; }
    .form-group input { width: 100%; max-width: 400px; padding: 12px; border: 1px solid #ddd; border-radius: 4px; }
    .orders-list { display: grid; gap: 20px; }
    .order-card { background: #f9f9f9; padding: 20px; border-radius: 8px; }
    .order-card .order-header { display: flex; justify-content: space-between; margin-bottom: 15px; }
    .order-card .order-header .order-id { font-weight: 600; }
    .order-card .order-header .order-status { padding: 5px 15px; border-radius: 20px; font-size: 12px; }
    .order-card .order-header .order-status.pending { background: #fff3cd; color: #856404; }
    .order-card .order-header .order-status.confirmed { background: #cce5ff; color: #004085; }
    .order-card .order-header .order-status.shipped { background: #d4edda; color: #155724; }
    .order-card .order-header .order-status.delivered { background: #d4edda; color: #155724; }
    .order-card .order-header .order-status.cancelled { background: #f8d7da; color: #721c24; }
    .order-card .order-details { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-bottom: 15px; }
    .order-card .order-details p { font-size: 14px; color: #666; }
    .order-card .view-details { color: #d63384; font-weight: 500; }
    .view-all { display: block; text-align: center; margin-top: 20px; color: #d63384; }
    .btn { background: #d63384; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; text-decoration: none; display: inline-block; }
    .btn-primary { background: #d63384; }
    @media (max-width: 768px) { .dashboard-layout { grid-template-columns: 1fr; } }
  `]
})
export class DashboardComponent implements OnInit {
  public authService = inject(AuthService);
  private orderService = inject(OrderService);

  activeTab = 'profile';
  orders: Order[] = [];
  loading = false;

  profileData = {
    name: '',
    phone: ''
  };

  passwordData = {
    currentPassword: '',
    newPassword: ''
  };

  ngOnInit(): void {
    const user = this.authService.currentUser();
    if (user) {
      this.profileData.name = user.name;
      this.profileData.phone = user.phone;
    }
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.orderService.getMyOrders().subscribe({
      next: (response: any) => {
        this.orders = response.data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  updateProfile(): void {
    this.authService.updateProfile(this.profileData).subscribe();
  }

  changePassword(): void {
    this.authService.changePassword(this.passwordData).subscribe();
  }
}
