import { Component, inject, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="header" [class.scrolled]="isScrolled">
      <div class="container">
        <div class="header-content">
          <a routerLink="/" class="logo">
            <span class="logo-text">Liya</span>
            <span class="logo-sub">Creation</span>
          </a>

          <nav class="nav hide-mobile">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
            <a routerLink="/products" routerLinkActive="active">All Products</a>
            <a routerLink="/products/category/Lehengas" routerLinkActive="active">Lehengas</a>
            <a routerLink="/products/category/Choli" routerLinkActive="active">Choli</a>
            <a routerLink="/products/category/Gowns" routerLinkActive="active">Gowns</a>
            <a routerLink="/products/category/Kurtis" routerLinkActive="active">Kurtis</a>
          </nav>

          <div class="header-actions">
            <!-- Wishlist Icon - Near Cart -->
            <a routerLink="/wishlist" class="action-link wishlist-link" title="Wishlist">
              <div class="action-icon">
                <i class="fas fa-heart"></i>
                @if (wishlistService.wishlistCount() > 0) {
                  <span class="badge">{{ wishlistService.wishlistCount() }}</span>
                }
              </div>
              <span class="action-label hide-mobile">Wishlist</span>
            </a>

            <!-- Cart Icon -->
            <a routerLink="/cart" class="action-link cart-link" title="Cart">
              <div class="action-icon">
                <i class="fas fa-shopping-bag"></i>
                @if (cartService.cartCount() > 0) {
                  <span class="badge">{{ cartService.cartCount() }}</span>
                }
              </div>
              <span class="action-label hide-mobile">Cart</span>
            </a>

            @if (authService.currentUser(); as user) {
              <div class="user-menu">
                <button class="user-btn">
                  <i class="fas fa-user"></i>
                  <span class="hide-mobile">{{ user.name }}</span>
                </button>
                <div class="dropdown">
                  @if (user.role === 'admin') {
                    <a routerLink="/admin/dashboard"><i class="fas fa-tachometer-alt"></i> Admin Panel</a>
                    <a routerLink="/admin/products"><i class="fas fa-cog"></i> Manage Products</a>
                    <a routerLink="/wishlist"><i class="fas fa-heart"></i> My Wishlist</a>
                  } @else {
                    <a routerLink="/user/dashboard"><i class="fas fa-user-circle"></i> My Account</a>
                    <a routerLink="/user/orders"><i class="fas fa-box"></i> My Orders</a>
                    <a routerLink="/wishlist"><i class="fas fa-heart"></i> My Wishlist</a>
                  }
                  <button (click)="logout()"><i class="fas fa-sign-out-alt"></i> Logout</button>
                </div>
              </div>
            } @else {
              <a routerLink="/auth/login" class="btn btn-primary btn-sm">Login</a>
            }
            
            <button class="mobile-menu-toggle hide-desktop" (click)="toggleMobileMenu()">
              <i class="fas" [class.fa-bars]="!mobileMenuOpen" [class.fa-times]="mobileMenuOpen"></i>
            </button>
          </div>
        </div>
      </div>
      
      @if (mobileMenuOpen) {
        <div class="mobile-menu">
          <nav class="mobile-nav">
            <a routerLink="/" (click)="closeMobileMenu()"><i class="fas fa-home"></i> Home</a>
            <a routerLink="/products" (click)="closeMobileMenu()"><i class="fas fa-th"></i> All Products</a>
            <a routerLink="/products/category/Lehengas" (click)="closeMobileMenu()"><i class="fas fa-angle-right"></i> Lehengas</a>
            <a routerLink="/products/category/Choli" (click)="closeMobileMenu()"><i class="fas fa-angle-right"></i> Choli</a>
            <a routerLink="/products/category/Gowns" (click)="closeMobileMenu()"><i class="fas fa-angle-right"></i> Gowns</a>
            <a routerLink="/products/category/Kurtis" (click)="closeMobileMenu()"><i class="fas fa-angle-right"></i> Kurtis</a>
            <a routerLink="/wishlist" (click)="closeMobileMenu()"><i class="fas fa-heart"></i> Wishlist</a>
            <a routerLink="/cart" (click)="closeMobileMenu()"><i class="fas fa-shopping-bag"></i> Cart</a>
          </nav>
        </div>
      }
    </header>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      background: transparent;
      transition: all 0.3s ease;
    }
    
    .header.scrolled {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--color-border-light);
      box-shadow: 0 2px 20px rgba(0, 0, 0, 0.05);
    }

    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 0;
      gap: 2rem;
    }

    .logo {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
      text-decoration: none;
    }

    .logo-text {
      font-family: var(--font-heading);
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--color-primary);
    }

    .logo-sub {
      font-family: var(--font-body);
      font-size: 0.55rem;
      color: var(--color-secondary);
      letter-spacing: 0.35em;
      text-transform: uppercase;
      font-weight: 500;
    }

    .nav {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .nav a {
      font-family: var(--font-body);
      font-size: 0.8125rem;
      font-weight: 500;
      color: #333;
      text-decoration: none;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 0.5rem 0;
      position: relative;
      transition: color 0.3s;
    }

    .nav a::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 2px;
      background: linear-gradient(90deg, var(--color-secondary), var(--color-primary));
      transition: width 0.3s;
    }

    .nav a:hover, .nav a.active {
      color: var(--color-primary);
    }

    .nav a:hover::after, .nav a.active::after {
      width: 100%;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    /* Action Links - Wishlist & Cart */
    .action-link {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 10px 14px;
      border-radius: 50px;
      text-decoration: none;
      transition: all 0.3s;
      background: rgba(255,255,255,0.2);
    }

    .action-icon {
      position: relative;
      font-size: 1.3rem;
      color: #333;
      transition: all 0.3s;
    }

    .action-icon .badge {
      position: absolute;
      top: -6px;
      right: -6px;
      min-width: 18px;
      height: 18px;
      padding: 0 4px;
      background: linear-gradient(135deg, var(--color-secondary), var(--color-primary));
      color: white;
      font-size: 0.625rem;
      font-weight: 700;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .action-label {
      font-family: var(--font-body);
      font-size: 0.8125rem;
      font-weight: 500;
      color: #333;
    }

    .action-link:hover {
      background: rgba(255, 255, 255, 0.9);
    }

    .action-link:hover .action-icon {
      color: var(--color-primary);
      transform: scale(1.1);
    }

    /* Wishlist - Prominent Heart Icon */
    .wishlist-link .action-icon {
      font-size: 1.4rem;
    }
    
    .wishlist-link:hover .action-icon {
      color: #e74c3c !important;
    }

    /* Cart */
    .cart-link .action-icon {
      font-size: 1.2rem;
    }

    /* User Menu */
    .user-menu {
      position: relative;
    }

    .user-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: none;
      border: none;
      cursor: pointer;
      font-family: var(--font-body);
      font-size: 0.875rem;
      color: #333;
      padding: 10px;
      border-radius: 50px;
      transition: all 0.3s;
      background: rgba(255,255,255,0.2);
    }

    .user-btn:hover {
      background: rgba(255, 255, 255, 0.9);
      color: var(--color-primary);
    }

    .dropdown {
      display: none;
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      background: white;
      box-shadow: 0 20px 40px rgba(0,0,0,0.15);
      border-radius: 12px;
      min-width: 200px;
      padding: 0.5rem 0;
      border: 1px solid #eee;
      z-index: 100;
      animation: fadeInDown 0.3s ease;
    }

    @keyframes fadeInDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .dropdown a, .dropdown button {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      width: 100%;
      padding: 0.75rem 1.25rem;
      text-align: left;
      background: none;
      border: none;
      cursor: pointer;
      font-family: var(--font-body);
      font-size: 0.875rem;
      color: #333;
      text-decoration: none;
      transition: all 0.2s;
    }

    .dropdown a:hover, .dropdown button:hover {
      background: #f9f9f9;
      color: var(--color-primary);
      padding-left: 1.5rem;
    }

    .user-menu:hover .dropdown {
      display: block;
    }

    /* Mobile Menu Toggle */
    .mobile-menu-toggle {
      display: none;
      background: rgba(255,255,255,0.2);
      border: none;
      font-size: 1.5rem;
      color: #333;
      cursor: pointer;
      padding: 10px;
      border-radius: 8px;
    }

    /* Mobile Menu */
    .mobile-menu {
      display: none;
      background: white;
      border-top: 1px solid #eee;
      padding: 1rem;
      animation: fadeIn 0.3s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .mobile-nav {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .mobile-nav a {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem;
      font-family: var(--font-body);
      font-size: 1rem;
      color: #333;
      text-decoration: none;
      border-radius: 8px;
      transition: all 0.2s;
    }

    .mobile-nav a:hover, .mobile-nav a.active {
      background: #f5f5f5;
      color: var(--color-primary);
    }

    /* Responsive */
    @media (max-width: 992px) {
      .nav { display: none; }
      .mobile-menu-toggle { display: block; }
      .mobile-menu { display: block; }
      .action-label { display: none; }
    }

    @media (max-width: 576px) {
      .logo .logo-text { font-size: 1.5rem; }
      .header-actions { gap: 4px; }
      .action-link { padding: 8px; }
      .user-btn { padding: 8px; }
    }
  `]
})
export class HeaderComponent implements OnInit, OnDestroy {
  authService = inject(AuthService);
  cartService = inject(CartService);
  wishlistService = inject(WishlistService);
  mobileMenuOpen = false;
  isScrolled = false;

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 50;
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {}

  logout(): void {
    this.authService.logout().subscribe();
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }
}
