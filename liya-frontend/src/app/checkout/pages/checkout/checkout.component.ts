import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { OrderService } from '../../../core/services/order.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="checkout-page">
      <div class="container">
        <h1>Checkout</h1>

        @if (cartService.cartItems().length === 0) {
          <div class="empty-cart">
            <h2>Your cart is empty</h2>
            <a routerLink="/products" class="btn btn-primary">Continue Shopping</a>
          </div>
        } @else {
          <div class="checkout-layout">
            <div class="checkout-form">
              <h2>Shipping Information</h2>
              
              <form [formGroup]="checkoutForm" (ngSubmit)="placeOrder()">
                <div class="form-group">
                  <label>Full Name</label>
                  <input type="text" formControlName="fullName" placeholder="Enter your full name">
                </div>

                <div class="form-group">
                  <label>Address</label>
                  <textarea formControlName="address" placeholder="Enter your address" rows="3"></textarea>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label>City</label>
                    <input type="text" formControlName="city" placeholder="City">
                  </div>
                  <div class="form-group">
                    <label>State</label>
                    <input type="text" formControlName="state" placeholder="State">
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label>Pincode</label>
                    <input type="text" formControlName="pincode" placeholder="Pincode">
                  </div>
                  <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" formControlName="phone" placeholder="Phone number">
                  </div>
                </div>

                <div class="payment-section">
                  <h2>Payment Method</h2>
                  <div class="payment-options">
                    <label class="payment-option">
                      <input type="radio" formControlName="paymentMethod" value="COD">
                      <span class="option-content">
                        <span>Cash on Delivery</span>
                      </span>
                    </label>
                  </div>
                </div>

                @if (errorMessage) {
                  <div class="alert alert-error">{{ errorMessage }}</div>
                }

                <button type="submit" class="btn btn-primary btn-block" [disabled]="isLoading || checkoutForm.invalid">
                  @if (isLoading) {
                    Processing...
                  } @else {
                    Place Order (₹{{ cartService.cartTotal() }})
                  }
                </button>
              </form>
            </div>

            <div class="order-summary">
              <h2>Order Summary</h2>
              <div class="summary-items">
                @for (item of cartService.cartItems(); track item.product._id + item.size) {
                  <div class="summary-item">
                    <div class="item-info">
                      <h3>{{ item.product.name }}</h3>
                      <p>Size: {{ item.size }} | Qty: {{ item.quantity }}</p>
                    </div>
                    <span class="item-price">₹{{ item.product.price * item.quantity }}</span>
                  </div>
                }
              </div>
              <div class="summary-totals">
                <div class="total-row">
                  <span>Subtotal</span>
                  <span>₹{{ cartService.cartTotal() }}</span>
                </div>
                <div class="total-row">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div class="total-row grand-total">
                  <span>Total</span>
                  <span>₹{{ cartService.cartTotal() }}</span>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .checkout-page { padding: 40px 0; }
    h1 { font-size: 32px; margin-bottom: 30px; }
    .checkout-layout { display: grid; grid-template-columns: 1fr 400px; gap: 40px; }
    .checkout-form h2 { font-size: 20px; margin-bottom: 20px; }
    .checkout-form .form-group { margin-bottom: 20px; }
    .checkout-form .form-group label { display: block; margin-bottom: 8px; font-weight: 500; }
    .checkout-form .form-group input, .checkout-form .form-group textarea { width: 100%; padding: 12px 15px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px; }
    .checkout-form .form-group input:focus, .checkout-form .form-group textarea:focus { outline: none; border-color: #d63384; }
    .checkout-form .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .payment-section { margin-top: 30px; padding-top: 30px; border-top: 1px solid #eee; }
    .payment-section h2 { font-size: 20px; margin-bottom: 20px; }
    .payment-option { display: block; padding: 15px; border: 2px solid #ddd; border-radius: 4px; cursor: pointer; }
    .payment-option:hover, .payment-option.active { border-color: #d63384; }
    .payment-option input { margin-right: 15px; }
    .option-content { display: flex; align-items: center; gap: 15px; }
    .order-summary { background: #f9f9f9; padding: 30px; border-radius: 8px; height: fit-content; }
    .order-summary h2 { font-size: 20px; margin-bottom: 20px; }
    .summary-items { margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #ddd; }
    .summary-item { display: flex; justify-content: space-between; margin-bottom: 15px; }
    .summary-item .item-info h3 { font-size: 14px; margin-bottom: 5px; }
    .summary-item .item-info p { font-size: 12px; color: #666; }
    .summary-item .item-price { font-weight: 500; }
    .summary-totals .total-row { display: flex; justify-content: space-between; padding: 10px 0; }
    .summary-totals .total-row.grand-total { border-top: 2px solid #ddd; margin-top: 10px; padding-top: 15px; font-size: 18px; font-weight: 700; color: #d63384; }
    .btn-block { width: 100%; padding: 15px; margin-top: 20px; font-size: 16px; }
    .btn { background: #d63384; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; text-decoration: none; display: inline-block; }
    .btn-primary { background: #d63384; color: white; }
    .btn:disabled { background: #ccc; cursor: not-allowed; }
    .alert { padding: 15px; border-radius: 4px; margin-top: 15px; }
    .alert-error { background: #fee; color: #e74c3c; }
    @media (max-width: 768px) { .checkout-layout { grid-template-columns: 1fr; } }
  `]
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  public cartService = inject(CartService);
  private orderService = inject(OrderService);
  private authService = inject(AuthService);

  checkoutForm = this.fb.group({
    fullName: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
    pincode: ['', Validators.required],
    phone: ['', Validators.required],
    paymentMethod: ['COD', Validators.required]
  });

  isLoading = false;
  errorMessage = '';

  placeOrder(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const formValue = this.checkoutForm.value;
    const orderData: any = {
      products: this.cartService.getCartItems().map((item: any) => ({
        product: item.product._id,
        quantity: item.quantity,
        size: item.size
      })),
      shippingAddress: {
        fullName: formValue.fullName || '',
        address: formValue.address || '',
        city: formValue.city || '',
        state: formValue.state || '',
        pincode: formValue.pincode || '',
        phone: formValue.phone || ''
      },
      paymentMethod: formValue.paymentMethod || 'COD'
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        if (response.success) {
          this.cartService.clearCart();
          this.router.navigate(['/user/orders'], { 
            queryParams: { orderId: response.data._id } 
          });
        }
      },
      error: (error: any) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Failed to place order. Please try again.';
      }
    });
  }
}
