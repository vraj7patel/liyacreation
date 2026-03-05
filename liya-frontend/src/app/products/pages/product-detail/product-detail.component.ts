import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="product-detail-page">
      @if (loading) {
        <div class="loading">Loading product...</div>
      } @else if (product) {
        <div class="product-breadcrumb">
          <div class="container">
            <nav class="breadcrumb">
              <a routerLink="/">Home</a>
              <i class="fas fa-chevron-right"></i>
              <a routerLink="/products">Products</a>
              <i class="fas fa-chevron-right"></i>
              <a [routerLink]="['/products/category', product.category]">{{ product.category }}</a>
              <i class="fas fa-chevron-right"></i>
              <span>{{ product.name }}</span>
            </nav>
          </div>
        </div>

        <div class="container">
          <div class="product-layout">
            <div class="product-images">
              <div class="main-image">
                @if (product.images.length > 0) {
                  <img [src]="productService.getImageUrl(product.images[selectedImageIndex])" [alt]="product.name">
                } @else {
                  <img src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=750&fit=crop" [alt]="product.name">
                }
                @if (product.stock === 0) {
                  <div class="stock-badge sold-out">Sold Out</div>
                }
                <!-- Wishlist Button -->
                <button 
                  class="wishlist-btn" 
                  [class.in-wishlist]="isInWishlist()"
                  (click)="toggleWishlist()"
                  title="{{ isInWishlist() ? 'Remove from wishlist' : 'Add to wishlist' }}">
                  <i class="fas" [class.fa-heart]="isInWishlist()" [class.fa-heart-o]="!isInWishlist()"></i>
                </button>
                <!-- Share Button -->
                <button class="share-btn" (click)="shareProduct()" title="Share product">
                  <i class="fas fa-share-alt"></i>
                </button>
              </div>
              @if (product.images.length > 1) {
                <div class="thumbnail-list">
                  @for (image of product.images; track $index) {
                    <button class="thumbnail" [class.active]="selectedImageIndex === $index" (click)="selectedImageIndex = $index">
                      <img [src]="productService.getImageUrl(image)" [alt]="product.name">
                    </button>
                  }
                </div>
              }
            </div>

            <div class="product-info">
              <div class="product-header">
                <span class="product-category">{{ product.category }}</span>
                <h1>{{ product.name }}</h1>
              </div>

              <div class="price-section">
                <span class="price">₹{{ product.price | number }}</span>
              </div>

              <div class="description">
                <h3>Description</h3>
                <p>{{ product.description }}</p>
              </div>

              @if (product.sizes.length > 0) {
                <div class="size-section">
                  <h3>Select Size</h3>
                  <div class="size-options">
                    @for (size of product.sizes; track size) {
                      <button class="size-btn" [class.active]="selectedSize === size" (click)="selectedSize = size">
                        {{ size }}
                      </button>
                    }
                  </div>
                </div>
              }

              <div class="quantity-section">
                <h3>Quantity</h3>
                <div class="quantity-selector">
                  <button (click)="decreaseQuantity()"><i class="fas fa-minus"></i></button>
                  <input type="number" [(ngModel)]="quantity" min="1" [max]="product.stock">
                  <button (click)="increaseQuantity()"><i class="fas fa-plus"></i></button>
                </div>
                @if (product.stock > 0) {
                  <p class="stock-info"><i class="fas fa-check-circle"></i> {{ product.stock }} items in stock</p>
                } @else {
                  <p class="out-of-stock"><i class="fas fa-times-circle"></i> Out of stock</p>
                }
              </div>

              <div class="action-buttons">
                <button class="btn btn-primary btn-lg" [disabled]="product.stock === 0 || addingToCart" (click)="addToCart()">
                  <i class="fas fa-shopping-bag"></i> {{ addingToCart ? 'Adding...' : 'Add to Cart' }}
                </button>
                <button class="btn btn-secondary btn-lg" [disabled]="product.stock === 0" (click)="buyNow()">
                  <i class="fas fa-bolt"></i> Buy Now
                </button>
              </div>

              @if (successMessage) {
                <div class="alert alert-success">
                  <i class="fas fa-check-circle"></i> {{ successMessage }}
                </div>
              }

              @if (errorMessage) {
                <div class="alert alert-error">
                  <i class="fas fa-exclamation-circle"></i> {{ errorMessage }}
                </div>
              }

              <!-- Product Meta -->
              <div class="product-meta">
                <div class="meta-item">
                  <i class="fas fa-shipping-fast"></i>
                  <span>Free shipping on orders above ₹1,999</span>
                </div>
                <div class="meta-item">
                  <i class="fas fa-undo"></i>
                  <span>30-day easy returns</span>
                </div>
                <div class="meta-item">
                  <i class="fas fa-lock"></i>
                  <span>Secure checkout</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Related Products -->
          @if (relatedProducts.length > 0) {
            <section class="related-products">
              <h2>You May Also Like</h2>
              <div class="related-grid">
                @for (related of relatedProducts; track related._id) {
                  <div class="related-card">
                    <a [routerLink]="['/products', related._id]">
                      <div class="related-image">
                        @if (related.images && related.images.length > 0) {
                          <img [src]="productService.getImageUrl(related.images[0])" [alt]="related.name">
                        } @else {
                          <img src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=400&fit=crop" [alt]="related.name">
                        }
                      </div>
                      <div class="related-info">
                        <h4>{{ related.name }}</h4>
                        <span class="price">₹{{ related.price | number }}</span>
                      </div>
                    </a>
                  </div>
                }
              </div>
            </section>
          }
        </div>
      } @else {
        <div class="container">
          <div class="not-found">
            <i class="fas fa-search"></i>
            <h2>Product not found</h2>
            <p>The product you're looking for doesn't exist or has been removed.</p>
            <a routerLink="/products" class="btn btn-primary">Back to Products</a>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .product-detail-page { min-height: 100vh; background: var(--color-bg); }
    .product-breadcrumb { background: var(--color-bg-light); padding: var(--spacing-lg) 0; border-bottom: 1px solid var(--color-border-light); }
    .breadcrumb { display: flex; align-items: center; gap: var(--spacing-md); font-size: var(--font-size-sm); color: var(--color-text-muted); flex-wrap: wrap; }
    .breadcrumb a { color: var(--color-text-light); text-decoration: none; transition: color var(--transition-fast); }
    .breadcrumb a:hover { color: var(--color-primary); }
    .breadcrumb i { font-size: 0.65rem; color: var(--color-text-muted); }
    .breadcrumb span { color: var(--color-text); }
    .product-layout { display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-3xl); padding: var(--spacing-2xl) 0 var(--spacing-4xl); }
    .product-images .main-image { position: relative; border-radius: var(--radius-xl); overflow: hidden; background: var(--color-bg-light); margin-bottom: var(--spacing-lg); }
    .product-images .main-image img { width: 100%; height: auto; max-height: 700px; object-fit: cover; }
    .product-images .main-image .stock-badge { position: absolute; top: var(--spacing-lg); left: var(--spacing-lg); padding: var(--spacing-sm) var(--spacing-lg); border-radius: var(--radius-md); font-size: var(--font-size-xs); font-weight: var(--font-weight-semibold); text-transform: uppercase; letter-spacing: var(--letter-spacing-wide); }
    .product-images .main-image .stock-badge.sold-out { background: var(--color-text); color: white; }
    
    /* Wishlist & Share Buttons */
    .product-images .main-image .wishlist-btn, .product-images .main-image .share-btn {
      position: absolute;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: white;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: var(--shadow-lg);
      transition: all var(--transition-smooth);
      z-index: 10;
    }
    .product-images .main-image .wishlist-btn { top: var(--spacing-lg); right: var(--spacing-lg); }
    .product-images .main-image .share-btn { top: var(--spacing-lg); right: calc(var(--spacing-lg) + 56px); }
    .product-images .main-image .wishlist-btn i, .product-images .main-image .share-btn i { font-size: 1.25rem; color: var(--color-text); transition: all var(--transition-smooth); }
    .product-images .main-image .wishlist-btn:hover, .product-images .main-image .share-btn:hover { background: var(--color-primary); transform: scale(1.1); }
    .product-images .main-image .wishlist-btn:hover i, .product-images .main-image .share-btn:hover i { color: white; }
    .product-images .main-image .wishlist-btn.in-wishlist { background: var(--color-primary); }
    .product-images .main-image .wishlist-btn.in-wishlist i { color: white; }
    
    .product-images .thumbnail-list { display: flex; gap: var(--spacing-md); flex-wrap: wrap; }
    .product-images .thumbnail-list .thumbnail { width: 80px; height: 100px; border: 2px solid transparent; border-radius: var(--radius-md); overflow: hidden; cursor: pointer; padding: 0; background: none; transition: all var(--transition-smooth); }
    .product-images .thumbnail-list .thumbnail.active { border-color: var(--color-secondary); box-shadow: var(--shadow-glow); }
    .product-images .thumbnail-list .thumbnail:hover { border-color: var(--color-secondary); }
    .product-images .thumbnail-list .thumbnail img { width: 100%; height: 100%; object-fit: cover; }
    .product-info .product-header { margin-bottom: var(--spacing-xl); }
    .product-info .product-header .product-category { display: inline-block; font-size: var(--font-size-xs); color: var(--color-secondary); text-transform: uppercase; letter-spacing: var(--letter-spacing-widest); margin-bottom: var(--spacing-sm); }
    .product-info .product-header h1 { font-family: var(--font-heading); font-size: var(--font-size-4xl); color: var(--color-text); line-height: 1.2; }
    .product-info .price-section { margin-bottom: var(--spacing-xl); padding-bottom: var(--spacing-xl); border-bottom: 1px solid var(--color-border-light); }
    .product-info .price-section .price { font-family: var(--font-heading); font-size: var(--font-size-4xl); font-weight: var(--font-weight-bold); color: var(--color-primary); }
    .product-info .description { margin-bottom: var(--spacing-xl); }
    .product-info .description h3 { font-family: var(--font-heading); font-size: var(--font-size-lg); color: var(--color-text); margin-bottom: var(--spacing-md); text-transform: uppercase; letter-spacing: var(--letter-spacing-wide); }
    .product-info .description p { color: var(--color-text-light); line-height: 1.8; margin: 0; }
    .product-info .size-section, .product-info .quantity-section { margin-bottom: var(--spacing-xl); }
    .product-info .size-section h3, .product-info .quantity-section h3 { font-family: var(--font-heading); font-size: var(--font-size-base); color: var(--color-text); margin-bottom: var(--spacing-md); text-transform: uppercase; letter-spacing: var(--letter-spacing-wide); }
    .product-info .size-options { display: flex; flex-wrap: wrap; gap: var(--spacing-md); }
    .product-info .size-options .size-btn { min-width: 60px; padding: var(--spacing-md) var(--spacing-lg); border: 2px solid var(--color-border); background: white; border-radius: var(--radius-md); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); cursor: pointer; transition: all var(--transition-smooth); }
    .product-info .size-options .size-btn:hover { border-color: var(--color-secondary); color: var(--color-secondary); }
    .product-info .size-options .size-btn.active { border-color: var(--color-secondary); background: linear-gradient(135deg, var(--color-secondary), var(--color-secondary-dark)); color: white; box-shadow: var(--shadow-glow); }
    .product-info .quantity-selector { display: flex; align-items: center; gap: var(--spacing-md); }
    .product-info .quantity-selector button { width: 44px; height: 44px; border: 2px solid var(--color-border); background: white; border-radius: var(--radius-md); cursor: pointer; font-size: var(--font-size-sm); color: var(--color-text); transition: all var(--transition-smooth); }
    .product-info .quantity-selector button:hover { border-color: var(--color-secondary); color: var(--color-secondary); }
    .product-info .quantity-selector input { width: 70px; height: 44px; text-align: center; border: 2px solid var(--color-border); border-radius: var(--radius-md); font-size: var(--font-size-base); font-weight: var(--font-weight-medium); }
    .product-info .quantity-selector input:focus { outline: none; border-color: var(--color-secondary); }
    .product-info .stock-info { margin-top: var(--spacing-md); font-size: var(--font-size-sm); color: var(--color-success); }
    .product-info .stock-info i { margin-right: var(--spacing-sm); }
    .product-info .out-of-stock { margin-top: var(--spacing-md); font-size: var(--font-size-sm); color: var(--color-error); }
    .product-info .out-of-stock i { margin-right: var(--spacing-sm); }
    .product-info .action-buttons { display: flex; gap: var(--spacing-lg); margin-bottom: var(--spacing-xl); }
    .product-info .action-buttons .btn { flex: 1; justify-content: center; gap: var(--spacing-sm); }
    .product-info .alert { display: flex; align-items: center; gap: var(--spacing-md); }
    .product-info .alert-success { background: #d4edda; color: #155724; padding: var(--spacing-md); border-radius: var(--radius-md); margin-bottom: var(--spacing-lg); }
    .product-info .alert-error { background: #f8d7da; color: #721c24; padding: var(--spacing-md); border-radius: var(--radius-md); margin-bottom: var(--spacing-lg); }
    
    /* Product Meta */
    .product-meta { margin-top: var(--spacing-xl); padding-top: var(--spacing-xl); border-top: 1px solid var(--color-border-light); }
    .product-meta .meta-item { display: flex; align-items: center; gap: var(--spacing-md); margin-bottom: var(--spacing-md); font-size: var(--font-size-sm); color: var(--color-text-light); }
    .product-meta .meta-item i { width: 24px; color: var(--color-secondary); }
    
    /* Related Products */
    .related-products { padding: var(--spacing-3xl) 0; border-top: 1px solid var(--color-border-light); }
    .related-products h2 { font-family: var(--font-heading); font-size: var(--font-size-3xl); text-align: center; margin-bottom: var(--spacing-2xl); }
    .related-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--spacing-xl); }
    .related-card { background: var(--color-bg-light); border-radius: var(--radius-lg); overflow: hidden; transition: all var(--transition-smooth); }
    .related-card:hover { transform: translateY(-8px); box-shadow: var(--shadow-xl); }
    .related-card a { text-decoration: none; display: block; }
    .related-card .related-image { aspect-ratio: 3/4; overflow: hidden; }
    .related-card .related-image img { width: 100%; height: 100%; object-fit: cover; transition: transform var(--transition-slow); }
    .related-card:hover .related-image img { transform: scale(1.05); }
    .related-card .related-info { padding: var(--spacing-lg); text-align: center; }
    .related-card .related-info h4 { font-family: var(--font-heading); font-size: var(--font-size-base); color: var(--color-text); margin-bottom: var(--spacing-xs); }
    .related-card .related-info .price { font-family: var(--font-heading); font-size: var(--font-size-lg); color: var(--color-primary); font-weight: var(--font-weight-bold); }
    
    .not-found { text-align: center; padding: var(--spacing-4xl); }
    .not-found i { font-size: 4rem; color: var(--color-text-muted); margin-bottom: var(--spacing-xl); }
    .not-found h2 { font-family: var(--font-heading); font-size: var(--font-size-3xl); margin-bottom: var(--spacing-md); }
    .not-found p { color: var(--color-text-light); margin-bottom: var(--spacing-xl); }
    @media (max-width: 992px) { .product-layout { grid-template-columns: 1fr; gap: var(--spacing-xl); } .product-info .product-header h1 { font-size: var(--font-size-3xl); } .related-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 576px) { .action-buttons { flex-direction: column; } .related-grid { grid-template-columns: 1fr; } .product-images .main-image .share-btn { right: var(--spacing-lg); top: calc(var(--spacing-lg) + 56px); } }
  `]
})
export class ProductDetailComponent implements OnInit {
  public productService = inject(ProductService);
  public wishlistService = inject(WishlistService);
  private cartService = inject(CartService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  product?: Product;
  relatedProducts: Product[] = [];
  loading = true;
  selectedImageIndex = 0;
  selectedSize = '';
  quantity = 1;
  successMessage = '';
  errorMessage = '';
  addingToCart = false;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.loadProduct(params['id']);
      }
    });
  }

  loadProduct(id: string): void {
    this.loading = true;
    this.productService.getProduct(id).subscribe({
      next: (response) => {
        this.product = response.data;
        if (this.product) {
          this.product.images = this.product.images || [];
          this.product.sizes = this.product.sizes || [];
        }
        if (this.product?.sizes && this.product.sizes.length > 0) {
          this.selectedSize = this.product.sizes[0];
        }
        this.loading = false;
        // Load related products
        this.loadRelatedProducts();
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  loadRelatedProducts(): void {
    if (!this.product) return;
    this.productService.getProducts({ category: this.product.category, limit: 4 }).subscribe({
      next: (response: any) => {
        this.relatedProducts = (response.data || []).filter((p: Product) => p._id !== this.product?._id);
      },
      error: () => {}
    });
  }

  increaseQuantity(): void {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  isInWishlist(): boolean {
    if (!this.product) return false;
    return this.wishlistService.isInWishlist(this.product._id);
  }

  addToCart(): void {
    if (!this.product) return;

    // Check if user is logged in
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth/login']);
      return;
    }

    if (!this.selectedSize && this.product.sizes.length > 0) {
      this.errorMessage = 'Please select a size';
      setTimeout(() => this.errorMessage = '', 3000);
      return;
    }

    this.addingToCart = true;
    this.errorMessage = '';

    this.cartService.addToCart(this.product, this.quantity, this.selectedSize || 'Free Size').subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = 'Product added to cart successfully!';
          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        } else {
          this.errorMessage = response.message || 'Failed to add to cart';
          setTimeout(() => this.errorMessage = '', 3000);
        }
        this.addingToCart = false;
      },
      error: (err) => {
        console.error('Error adding to cart:', err);
        this.errorMessage = 'Failed to add to cart. Please try again.';
        setTimeout(() => this.errorMessage = '', 3000);
        this.addingToCart = false;
      }
    });
  }

  buyNow(): void {
    this.addToCart();
  }

  toggleWishlist(): void {
    if (!this.product) return;

    // Check if user is logged in
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth/login']);
      return;
    }

    this.wishlistService.toggleWishlist(this.product._id).subscribe({
      next: () => {
        // Wishlist toggled successfully
      },
      error: (err) => {
        console.error('Error toggling wishlist:', err);
      }
    });
  }

  shareProduct(): void {
    if (navigator.share && this.product) {
      navigator.share({
        title: this.product.name,
        text: `Check out ${this.product.name} at Liya Creation`,
        url: window.location.href
      }).catch(() => {});
    } else if (this.product) {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Link copied to clipboard!');
      }).catch(() => {});
    }
  }
}
