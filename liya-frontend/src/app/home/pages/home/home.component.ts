import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService, Product } from '../../../core/services/product.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { CartService } from '../../../core/services/cart.service';
import { PremiumProductCardComponent, PremiumProduct } from '../../../shared/components/premium-product-card/premium-product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, PremiumProductCardComponent],
  template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-background"></div>
      <div class="hero-content">
        <span class="hero-tagline">Premium Ethnic Wear</span>
        <h1>Discover Elegance in Every Thread</h1>
        <p>Curated collection of Lehengas, Cholis, Gowns, and Kurtis crafted with timeless artistry</p>
        <div class="hero-actions">
          <a routerLink="/products" class="btn btn-primary btn-lg">Shop Collection</a>
          <a routerLink="/products/category/Lehengas" class="btn btn-outline-light btn-lg">New Arrivals</a>
        </div>
      </div>
      <div class="hero-scroll">
        <span>Scroll to explore</span>
        <i class="fas fa-chevron-down"></i>
      </div>
    </section>

    <!-- Trust Badges -->
    <section class="trust-badges">
      <div class="container">
        <div class="badges-grid">
          <div class="badge">
            <i class="fas fa-gem"></i>
            <div class="badge-text">
              <h4>Premium Quality</h4>
              <p>Finest fabrics & craftsmanship</p>
            </div>
          </div>
          <div class="badge">
            <i class="fas fa-shipping-fast"></i>
            <div class="badge-text">
              <h4>Free Shipping</h4>
              <p>On orders above ₹1,999</p>
            </div>
          </div>
          <div class="badge">
            <i class="fas fa-undo"></i>
            <div class="badge-text">
              <h4>Easy Returns</h4>
              <p>30-day return policy</p>
            </div>
          </div>
          <div class="badge">
            <i class="fas fa-headset"></i>
            <div class="badge-text">
              <h4>24/7 Support</h4>
              <p>Dedicated assistance</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="categories section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Explore</span>
          <h2 class="section-title">Shop by Category</h2>
          <p class="section-description">Find your perfect style from our curated categories</p>
        </div>
        <div class="category-grid">
          <a routerLink="/products/category/Lehengas" class="category-card category-card-lg">
            <div class="category-image">
              <img src="https://images.unsplash.com/photo-1595039838779-f3780873afdd?w=600" alt="Lehengas">
              <div class="category-overlay"></div>
            </div>
            <div class="category-content">
              <h3>Lehengas</h3>
              <span class="category-link">Explore Collection <i class="fas fa-arrow-right"></i></span>
            </div>
          </a>
          <a routerLink="/products/category/Choli" class="category-card">
            <div class="category-image">
              <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600" alt="Choli">
              <div class="category-overlay"></div>
            </div>
            <div class="category-content">
              <h3>Choli</h3>
              <span class="category-link">Explore Collection <i class="fas fa-arrow-right"></i></span>
            </div>
          </a>
          <a routerLink="/products/category/Gowns" class="category-card">
            <div class="category-image">
              <img src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600" alt="Gowns">
              <div class="category-overlay"></div>
            </div>
            <div class="category-content">
              <h3>Gowns</h3>
              <span class="category-link">Explore Collection <i class="fas fa-arrow-right"></i></span>
            </div>
          </a>
          <a routerLink="/products/category/Kurtis" class="category-card">
            <div class="category-image">
              <img src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600" alt="Kurtis">
              <div class="category-overlay"></div>
            </div>
            <div class="category-content">
              <h3>Kurtis</h3>
              <span class="category-link">Explore Collection <i class="fas fa-arrow-right"></i></span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Featured Products - Using Premium Product Cards -->
    <section class="featured section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Handpicked</span>
          <h2 class="section-title">Featured Products</h2>
          <p class="section-description">Our most loved pieces, chosen just for you</p>
        </div>
        @if (loading) {
          <div class="loading">Loading...</div>
        } @else {
          <div class="product-grid">
            @for (product of featuredProducts; track product._id) {
              <!-- Premium Product Card -->
              <app-premium-product-card
                [product]="convertToPremiumProduct(product)"
                [colorTheme]="getColorTheme(product)"
                (quickView)="onQuickView($event)"
                (addToCart)="onAddToCart($event)"
              />
            }
          </div>
        }
        <div class="view-all">
          <a routerLink="/products" class="btn btn-outline">View All Products</a>
        </div>
      </div>
    </section>

    <!-- Banner Section -->
    <section class="promo-banner">
      <div class="container">
        <div class="promo-content">
          <span class="promo-tag">Exclusive Offer</span>
          <h2>Flat 20% Off</h2>
          <p>On all Lehengas & Cholis for a limited time</p>
          <a routerLink="/products/category/Lehengas" class="btn btn-primary">Shop Now</a>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features section">
      <div class="container">
        <div class="features-grid">
          <div class="feature">
            <div class="feature-icon">
              <i class="fas fa-shipping-fast"></i>
            </div>
            <h3>Free Shipping</h3>
            <p>On all orders above ₹1,999 across India</p>
          </div>
          <div class="feature">
            <div class="feature-icon">
              <i class="fas fa-undo"></i>
            </div>
            <h3>Easy Returns</h3>
            <p>30-day hassle-free return policy</p>
          </div>
          <div class="feature">
            <div class="feature-icon">
              <i class="fas fa-headset"></i>
            </div>
            <h3>24/7 Support</h3>
            <p>Dedicated customer support team</p>
          </div>
          <div class="feature">
            <div class="feature-icon">
              <i class="fas fa-lock"></i>
            </div>
            <h3>Secure Payment</h3>
            <p>100% secure transactions</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* Hero Section */
    .hero { position: relative; height: 100vh; min-height: 700px; display: flex; align-items: center; justify-content: center; overflow: hidden; }
    .hero-background { position: absolute; inset: 0; background: url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920') center/cover no-repeat; transform: scale(1.1); animation: heroZoom 20s ease-in-out infinite alternate; }
    @keyframes heroZoom { from { transform: scale(1.1); } to { transform: scale(1.2); } }
    .hero-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(139, 0, 0, 0.85) 0%, rgba(26, 60, 52, 0.75) 50%, rgba(139, 0, 0, 0.8) 100%); }
    .hero-content { position: relative; z-index: 2; text-align: center; color: white; max-width: 800px; padding: var(--spacing-xl); animation: fadeInUp 1s ease-out; }
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    .hero-tagline { display: inline-block; font-family: var(--font-body); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); letter-spacing: var(--letter-spacing-widest); text-transform: uppercase; color: var(--color-secondary); margin-bottom: var(--spacing-lg); padding: var(--spacing-sm) var(--spacing-lg); border: 1px solid var(--color-secondary); border-radius: var(--radius-full); }
    .hero-content h1 { font-family: var(--font-heading); font-size: clamp(2.5rem, 5vw, 4rem); font-weight: var(--font-weight-bold); color: white; margin-bottom: var(--spacing-lg); line-height: 1.2; }
    .hero-content p { font-size: var(--font-size-lg); color: rgba(255, 255, 255, 0.9); margin-bottom: var(--spacing-2xl); max-width: 600px; margin-left: auto; margin-right: auto; }
    .hero-actions { display: flex; gap: var(--spacing-lg); justify-content: center; flex-wrap: wrap; }
    .btn-outline-light { background: transparent; border: 2px solid white; color: white; &:hover { background: white; color: var(--color-primary); } }
    .hero-scroll { position: absolute; bottom: var(--spacing-xl); left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: var(--spacing-sm); color: rgba(255, 255, 255, 0.7); font-size: var(--font-size-xs); text-transform: uppercase; letter-spacing: var(--letter-spacing-wider); animation: bounce 2s infinite; }
    @keyframes bounce { 0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); } 40% { transform: translateX(-50%) translateY(-10px); } 60% { transform: translateX(-50%) translateY(-5px); } }

    /* Trust Badges */
    .trust-badges { background: var(--color-forest); padding: var(--spacing-xl) 0; margin-top: -1px; }
    .badges-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--spacing-lg); }
    .badge { display: flex; align-items: center; gap: var(--spacing-md); i { font-size: 1.75rem; color: var(--color-secondary); } h4 { font-family: var(--font-heading); font-size: var(--font-size-sm); color: white; margin: 0; } p { font-size: var(--font-size-xs); color: rgba(255, 255, 255, 0.7); margin: 0; } }

    /* Section Styles */
    .section { padding: var(--spacing-4xl) 0; }
    .section-header { text-align: center; margin-bottom: var(--spacing-2xl); }
    .section-subtitle { display: inline-block; font-family: var(--font-body); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); letter-spacing: var(--letter-spacing-widest); text-transform: uppercase; color: var(--color-secondary); margin-bottom: var(--spacing-sm); }
    .section-title { font-family: var(--font-heading); font-size: var(--font-size-4xl); color: var(--color-text); margin-bottom: var(--spacing-md); }
    .section-description { font-size: var(--font-size-base); color: var(--color-text-light); max-width: 500px; margin: 0 auto; }

    /* Categories */
    .category-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--spacing-lg); }
    .category-card { position: relative; overflow: hidden; border-radius: var(--radius-xl); text-decoration: none; &.category-card-lg { grid-row: span 2; } .category-image { position: relative; overflow: hidden; img { width: 100%; height: 280px; object-fit: cover; transition: transform var(--transition-slow); } &.category-card-lg img { height: 100%; min-height: 580px; } } .category-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%); } .category-content { position: absolute; bottom: 0; left: 0; right: 0; padding: var(--spacing-xl); color: white; h3 { font-family: var(--font-heading); font-size: var(--font-size-2xl); color: white; margin-bottom: var(--spacing-sm); } .category-link { font-size: var(--font-size-sm); color: var(--color-secondary); opacity: 0; transform: translateX(-10px); transition: all var(--transition-smooth); display: flex; align-items: center; gap: var(--spacing-sm); } } &:hover { .category-image img { transform: scale(1.1); } .category-content { transform: translateY(0); } .category-link { opacity: 1; transform: translateX(0); } } }

    /* Products Grid - Updated for Premium Cards */
    .product-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--spacing-xl); }

    .view-all { text-align: center; margin-top: var(--spacing-2xl); }
    .btn-outline { background: transparent; border: 2px solid var(--color-primary); color: var(--color-primary); &:hover { background: var(--color-primary); color: white; } }

    /* Loading */
    .loading { text-align: center; padding: var(--spacing-4xl); font-size: var(--font-size-lg); color: var(--color-text-light); }

    /* Promo Banner */
    .promo-banner { background: linear-gradient(135deg, var(--color-primary) 0%, #6B0000 100%); padding: var(--spacing-4xl) 0; position: relative; overflow: hidden; &::before { content: ''; position: absolute; top: -50%; right: -20%; width: 60%; height: 200%; background: radial-gradient(circle, rgba(212,165,116,0.2) 0%, transparent 70%); pointer-events: none; } }
    .promo-content { position: relative; z-index: 1; text-align: center; color: white; .promo-tag { display: inline-block; font-family: var(--font-body); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); letter-spacing: var(--letter-spacing-widest); text-transform: uppercase; color: var(--color-secondary); margin-bottom: var(--spacing-md); } h2 { font-family: var(--font-heading); font-size: var(--font-size-5xl); color: white; margin-bottom: var(--spacing-md); } p { font-size: var(--font-size-lg); color: rgba(255, 255, 255, 0.9); margin-bottom: var(--spacing-xl); } }

    /* Features */
    .features { background: var(--color-bg); }
    .features-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--spacing-xl); }
    .feature { text-align: center; padding: var(--spacing-xl); background: var(--color-bg-light); border-radius: var(--radius-xl); border: 1px solid var(--color-border-light); transition: all var(--transition-smooth); &:hover { transform: translateY(-8px); box-shadow: var(--shadow-xl); border-color: var(--color-secondary); } .feature-icon { width: 72px; height: 72px; margin: 0 auto var(--spacing-lg); background: linear-gradient(135deg, var(--color-secondary) 0%, var(--color-secondary-dark) 100%); border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; i { font-size: 1.5rem; color: white; } } h3 { font-family: var(--font-heading); font-size: var(--font-size-lg); color: var(--color-text); margin-bottom: var(--spacing-sm); } p { font-size: var(--font-size-sm); color: var(--color-text-light); margin: 0; } }

    /* Responsive */
    @media (max-width: 992px) {
      .badges-grid, .category-grid, .product-grid, .features-grid { grid-template-columns: repeat(2, 1fr); }
      .category-card.category-card-lg { grid-row: span 1; .category-image img { min-height: 280px; } }
    }
    @media (max-width: 576px) {
      .hero-content h1 { font-size: 2rem; }
      .hero-actions { flex-direction: column; align-items: center; }
      .badges-grid, .category-grid, .product-grid, .features-grid { grid-template-columns: 1fr; }
      .section-title { font-size: var(--font-size-3xl); }
      .promo-content h2 { font-size: var(--font-size-4xl); }
    }
  `]
})
export class HomeComponent implements OnInit {
  public productService = inject(ProductService);
  public wishlistService = inject(WishlistService);
  public cartService = inject(CartService);
  
  featuredProducts: Product[] = [];
  loading = true;

  ngOnInit(): void {
    this.loadFeaturedProducts();
  }

  loadFeaturedProducts(): void {
    this.productService.getFeaturedProducts().subscribe({
      next: (response) => {
        this.featuredProducts = response.data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  toggleWishlist(event: Event, productId: string): void {
    event.preventDefault();
    event.stopPropagation();
    this.wishlistService.toggleWishlist(productId).subscribe();
  }

  quickAddToCart(event: Event, product: Product): void {
    event.preventDefault();
    event.stopPropagation();
    const size = product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'Free Size';
    this.cartService.addToCart(product, 1, size);
  }

  isNew(product: Product): boolean {
    // Check if product is new (created within last 7 days)
    if (!product.createdAt) return false;
    const createdDate = new Date(product.createdAt);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
  }

  // Convert Product to PremiumProduct for the card component
  convertToPremiumProduct(product: Product): PremiumProduct {
    return {
      _id: product._id,
      name: product.name,
      images: product.images,
      originalPrice: product.price,
      discountedPrice: product.price, // Add discount logic if needed
      isPremium: product.isFeatured,
      stock: product.stock,
      category: product.category,
      description: product.description,
      sizes: product.sizes
    };
  }

  // Get color theme based on category
  getColorTheme(product: Product): 'gold' | 'royal-blue' | 'emerald' {
    const category = product.category?.toLowerCase() || '';
    if (category.includes('leahenga') || category.includes('saree')) {
      return 'gold';
    } else if (category.includes('gown')) {
      return 'royal-blue';
    } else if (category.includes('kurti') || category.includes('choli')) {
      return 'emerald';
    }
    return 'gold';
  }

  // Handle quick view event
  onQuickView(productId: string): void {
    console.log('Quick view:', productId);
    // Navigate to product detail or open modal
  }

  // Handle add to cart event
  onAddToCart(event: { productId: string; quantity: number; size: string }): void {
    console.log('Added to cart:', event);
    // Cart service already handles this, add toast notification if needed
  }
}
