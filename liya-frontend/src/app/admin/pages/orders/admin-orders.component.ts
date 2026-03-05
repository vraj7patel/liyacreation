import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../core/services/order.service';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="admin-orders">
      <h1>Order Management</h1>
      
      <div class="orders-table">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let order of orders">
              <td>{{ order._id }}</td>
              <td>{{ order.shippingAddress.fullName }}</td>
              <td>{{ order.totalAmount | currency:'INR' }}</td>
              <td>
                <select [value]="order.orderStatus" (change)="updateStatus(order._id, $event)">
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </td>
              <td>{{ order.createdAt | date:'short' }}</td>
              <td>
                <button class="btn-view" (click)="viewOrder(order)">View</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .admin-orders { padding: 20px; }
    .orders-table table { width: 100%; border-collapse: collapse; }
    .orders-table th, .orders-table td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
    .btn-view { background: #0d6efd; color: white; padding: 5px 10px; border: none; border-radius: 4px; cursor: pointer; }
    select { padding: 5px; border-radius: 4px; border: 1px solid #ddd; }
  `]
})
export class AdminOrdersComponent implements OnInit {
  orders: any[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getAdminOrders().subscribe({
      next: (res) => this.orders = res.data,
      error: (err) => console.error(err)
    });
  }

  updateStatus(orderId: string, event: any) {
    const status = event.target.value;
    this.orderService.updateOrderStatus(orderId, status).subscribe({
      next: () => this.loadOrders(),
      error: (err) => console.error(err)
    });
  }

  viewOrder(order: any) {
    console.log('View order:', order);
  }
}
