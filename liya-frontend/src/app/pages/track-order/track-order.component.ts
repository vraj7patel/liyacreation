import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrderService, OrderResponse, OrdersResponse } from '../../core/services/order.service';

@Component({
  selector: 'app-track-order',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="track-order-page">
      <div class="page-header">
        <div class="container">
          <h1>Track Your Order</h1>
          <p>Stay updated on your order status</p>
        </div>
      </div>

      <div class="container">
        <div class="track-content">
          <div class="track-form-section" *ngIf="!orderDetails">
            <h2>Enter Your Order Details</h2>
            <form (ngSubmit)="trackOrder()">
              <div class="form-group">
                <label for="orderId">Order ID</label>
                <input 
                  type="text" 
                  id="orderId" 
                  [(ngModel)]="trackingInput" 
                  name="orderId"
                  placeholder="Enter your order ID"
                  required>
              </div>
              <button type="submit" class="btn btn-primary btn-lg" [disabled]="!trackingInput">
                <i class="fas fa-search"></i> Track Order
              </button>
            </form>
          </div>

          <div class="order-details-section" *ngIf="orderDetails">
            <button class="btn btn-outline" (click)="resetTracking()">
              <i class="fas fa-arrow-left"></i> Track Another Order
            </button>

            <div class="order-card">
              <div class="order-header">
                <div>
                  <h3>Order #{{ orderDetails._id }}</h3>
                  <p>Placed on {{ orderDetails.createdAt | date:'mediumDate' }}</p>
                </div>
                <div class="order-status" [class]="orderDetails.orderStatus">
                  {{ getStatusLabel(orderDetails.orderStatus) }}
                </div>
              </div>

              <div class="order-items">
                <h4>Order Items</h4>
                <div class="item" *ngFor="let item of orderDetails.products">
                  <div class="item-info">
                    <span class="item-name">{{ item.name }}</span>
                    <span class="item-qty">Qty: {{ item.quantity }} | Size: {{ item.size }}</span>
                  </div>
                  <span class="item-price">₹{{ item.price * item.quantity }}</span>
                </div>
              </div>

              <div class="order-total">
                <span>Total</span>
                <span class="total-amount">₹{{ orderDetails.totalAmount }}</span>
              </div>
            </div>

            <div class="tracking-timeline">
              <h4>Order Timeline</h4>
              <div class="timeline">
                <div class="timeline-item" [class.completed]="isStatusCompleted('pending')">
                  <div class="timeline-icon">
                    <i class="fas fa-shopping-cart"></i>
                  </div>
                  <div class="timeline-content">
                    <h5>Order Placed</h5>
                    <p>Your order has been confirmed</p>
                  </div>
                </div>

                <div class="timeline-item" [class.completed]="isStatusCompleted('processing')">
                  <div class="timeline-icon">
                    <i class="fas fa-cog"></i>
                  </div>
                  <div class="timeline-content">
                    <h5>Processing</h5>
                    <p>Your order is being prepared</p>
                  </div>
                </div>

                <div class="timeline-item" [class.completed]="isStatusCompleted('shipped')">
                  <div class="timeline-icon">
                    <i class="fas fa-truck"></i>
                  </div>
                  <div class="timeline-content">
                    <h5>Shipped</h5>
                    <p>Your order is on its way</p>
                  </div>
                </div>

                <div class="timeline-item" [class.completed]="isStatusCompleted('delivered')">
                  <div class="timeline-icon">
                    <i class="fas fa-check-circle"></i>
                  </div>
                  <div class="timeline-content">
                    <h5>Delivered</h5>
                    <p>Your order has been delivered</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="shipping-info" *ngIf="orderDetails.shippingAddress">
              <h4>Shipping Address</h4>
              <p>{{ orderDetails.shippingAddress.fullName }}</p>
              <p>{{ orderDetails.shippingAddress.address }}</p>
              <p>{{ orderDetails.shippingAddress.city }}, {{ orderDetails.shippingAddress.state }} - {{ orderDetails.shippingAddress.pincode }}</p>
              <p>Phone: {{ orderDetails.shippingAddress.phone }}</p>
            </div>
          </div>

          <div class="help-section">
            <h3>Need Help?</h3>
            <p>Contact our customer support for any queries related to your order</p>
            <a routerLink="/contact" class="btn btn-secondary">Contact Us</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .track-order-page {
      min-height: 100vh;
      background: var(--color-bg);
    }

    .page-header {
      background: linear-gradient(135deg, var(--color-forest) 0%, #0f2922 100%);
      padding: var(--spacing-3xl) 0;
      margin-bottom: var(--spacing-3xl);
    }

    .page-header h1 {
      font-family: var(--font-heading);
      font-size: var(--font-size-4xl);
      color: white;
      margin-bottom: var(--spacing-sm);
    }

    .page-header p {
      font-size: var(--font-size-base);
      color: rgba(255, 255, 255, 0.7);
    }

    .track-content {
      max-width: 600px;
      margin: 0 auto;
      padding-bottom: var(--spacing-4xl);
    }

    .track-form-section {
      background: var(--color-bg-light);
      padding: var(--spacing-2xl);
      border-radius: var(--radius-xl);
      text-align: center;
    }

    .track-form-section h2 {
      font-family: var(--font-heading);
      font-size: var(--font-size-xl);
      margin-bottom: var(--spacing-xl);
    }

    .form-group {
      margin-bottom: var(--spacing-xl);
      text-align: left;
    }

    .form-group label {
      display: block;
      font-weight: var(--font-weight-medium);
      margin-bottom: var(--spacing-sm);
      color: var(--color-text);
    }

    .form-group input {
      width: 100%;
      padding: var(--spacing-md);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      font-size: var(--font-size-base);
    }

    .form-group input:focus {
      outline: none;
      border-color: var(--color-secondary);
    }

    .order-details-section {
      margin-bottom: var(--spacing-xl);
    }

    .order-card {
      background: var(--color-bg-light);
      padding: var(--spacing-xl);
      border-radius: var(--radius-xl);
      margin-top: var(--spacing-lg);
    }

    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: var(--spacing-xl);
      padding-bottom: var(--spacing-lg);
      border-bottom: 1px solid var(--color-border-light);
    }

    .order-header h3 {
      font-family: var(--font-heading);
      font-size: var(--font-size-lg);
      margin-bottom: var(--spacing-xs);
    }

    .order-header p {
      color: var(--color-text-light);
      font-size: var(--font-size-sm);
      margin: 0;
    }

    .order-status {
      padding: var(--spacing-sm) var(--spacing-md);
      border-radius: var(--radius-full);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-semibold);
      text-transform: uppercase;
    }

    .order-status.pending { background: #fff3cd; color: #856404; }
    .order-status.processing { background: #cce5ff; color: #004085; }
    .order-status.shipped { background: #d4edda; color: #155724; }
    .order-status.delivered { background: #d4edda; color: #155724; }
    .order-status.cancelled { background: #f8d7da; color: #721c24; }

    .order-items h4 {
      font-family: var(--font-heading);
      margin-bottom: var(--spacing-md);
    }

    .item {
      display: flex;
      justify-content: space-between;
      padding: var(--spacing-sm) 0;
      border-bottom: 1px solid var(--color-border-light);
    }

    .item:last-child {
      border-bottom: none;
    }

    .item-info {
      display: flex;
      flex-direction: column;
    }

    .item-name {
      font-weight: var(--font-weight-medium);
    }

    .item-qty {
      font-size: var(--font-size-sm);
      color: var(--color-text-light);
    }

    .item-price {
      font-weight: var(--font-weight-medium);
    }

    .order-total {
      display: flex;
      justify-content: space-between;
      padding-top: var(--spacing-md);
      margin-top: var(--spacing-md);
      border-top: 2px solid var(--color-border);
      font-family: var(--font-heading);
      font-size: var(--font-size-lg);
    }

    .total-amount {
      color: var(--color-secondary);
      font-weight: var(--font-weight-bold);
    }

    .tracking-timeline {
      background: var(--color-bg-light);
      padding: var(--spacing-xl);
      border-radius: var(--radius-xl);
      margin-top: var(--spacing-lg);
    }

    .tracking-timeline h4 {
      font-family: var(--font-heading);
      margin-bottom: var(--spacing-lg);
    }

    .timeline {
      position: relative;
    }

    .timeline::before {
      content: '';
      position: absolute;
      left: 20px;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--color-border);
    }

    .timeline-item {
      display: flex;
      gap: var(--spacing-lg);
      padding-bottom: var(--spacing-xl);
      position: relative;
    }

    .timeline-item:last-child {
      padding-bottom: 0;
    }

    .timeline-item.completed .timeline-icon {
      background: var(--color-success);
      color: white;
    }

    .timeline-icon {
      width: 40px;
      height: 40px;
      background: var(--color-bg);
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1;
      color: var(--color-text-muted);
    }

    .timeline-content h5 {
      font-family: var(--font-heading);
      margin-bottom: var(--spacing-xs);
    }

    .timeline-content p {
      font-size: var(--font-size-sm);
      color: var(--color-text-light);
      margin: 0;
    }

    .shipping-info {
      background: var(--color-bg-light);
      padding: var(--spacing-xl);
      border-radius: var(--radius-xl);
      margin-top: var(--spacing-lg);
    }

    .shipping-info h4 {
      font-family: var(--font-heading);
      margin-bottom: var(--spacing-md);
    }

    .shipping-info p {
      color: var(--color-text-light);
      margin: 0;
    }

    .help-section {
      text-align: center;
      padding: var(--spacing-2xl);
      background: var(--color-bg-light);
      border-radius: var(--radius-xl);
      margin-top: var(--spacing-xl);
    }

    .help-section h3 {
      font-family: var(--font-heading);
      margin-bottom: var(--spacing-sm);
    }

    .help-section p {
      color: var(--color-text-light);
      margin-bottom: var(--spacing-lg);
    }
  `]
})
export class TrackOrderComponent {
  private orderService = inject(OrderService);
  
  trackingInput = '';
  orderDetails: any = null;

  trackOrder(): void {
    this.orderService.getOrder(this.trackingInput).subscribe({
      next: (response: OrderResponse) => {
        if (response.success) {
          this.orderDetails = response.data;
        } else {
          alert('Order not found. Please check your order ID.');
        }
      },
      error: () => {
        alert('Unable to track order. Please try again or contact support.');
      }
    });
  }

  resetTracking(): void {
    this.orderDetails = null;
    this.trackingInput = '';
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'pending': 'Pending',
      'processing': 'Processing',
      'shipped': 'Shipped',
      'delivered': 'Delivered',
      'cancelled': 'Cancelled'
    };
    return labels[status] || status;
  }

  isStatusCompleted(status: string): boolean {
    const statusOrder = ['pending', 'processing', 'shipped', 'delivered'];
    const currentIndex = statusOrder.indexOf(this.orderDetails?.orderStatus);
    const checkIndex = statusOrder.indexOf(status);
    return currentIndex >= checkIndex;
  }
}
