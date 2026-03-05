import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  sizes: string[];
  stock: number;
  isFeatured: boolean;
  createdAt: Date;
}

export interface ProductsResponse {
  success: boolean;
  data: Product[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface ProductResponse {
  success: boolean;
  data: Product;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  // Helper to get full image URL - uses relative path for proxy
  getImageUrl(imagePath: string): string {
    if (!imagePath) return '';
    // If already a full URL (http:// or https://), return as-is
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }
    // Ensure path starts with / for the proxy to work
    let normalizedPath = imagePath;
    if (!normalizedPath.startsWith('/')) {
      normalizedPath = '/' + normalizedPath;
    }
    return normalizedPath;
  }

  getProducts(filters?: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    sort?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Observable<ProductsResponse> {
    let params = new HttpParams();

    if (filters) {
      if (filters.category && filters.category !== 'all') {
        params = params.set('category', filters.category);
      }
      if (filters.minPrice) {
        params = params.set('minPrice', filters.minPrice.toString());
      }
      if (filters.maxPrice) {
        params = params.set('maxPrice', filters.maxPrice.toString());
      }
      if (filters.sort) {
        params = params.set('sort', filters.sort);
      }
      if (filters.search) {
        params = params.set('search', filters.search);
      }
      if (filters.page) {
        params = params.set('page', filters.page.toString());
      }
      if (filters.limit) {
        params = params.set('limit', filters.limit.toString());
      }
    }

    return this.http.get<ProductsResponse>(this.apiUrl, { params });
  }

  getFeaturedProducts(): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(`${this.apiUrl}/featured`);
  }

  // Alias for getProducts without filters (for admin)
  getAllProducts(): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(this.apiUrl);
  }

  getProductsByCategory(category: string): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(`${this.apiUrl}/category/${category}`);
  }

  getProduct(id: string): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(`${this.apiUrl}/${id}`);
  }

  createProduct(data: Partial<Product>, files?: File[]): Observable<ProductResponse> {
    const formData = new FormData();
    
    // Append text fields
    if (data.name) formData.append('name', data.name);
    if (data.description) formData.append('description', data.description);
    if (data.price) formData.append('price', data.price.toString());
    if (data.category) formData.append('category', data.category);
    if (data.stock !== undefined) formData.append('stock', data.stock.toString());
    if (data.sizes) formData.append('sizes', JSON.stringify(data.sizes));
    if (data.isFeatured !== undefined) formData.append('isFeatured', data.isFeatured.toString());
    
    // Append existing images (local paths)
    if (data.images && data.images.length > 0) {
      formData.append('existingImages', JSON.stringify(data.images));
    }
    
    // Append new image files
    if (files && files.length > 0) {
      files.forEach(file => {
        formData.append('images', file);
      });
    }
    
    return this.http.post<ProductResponse>(this.apiUrl, formData);
  }

  updateProduct(id: string, data: Partial<Product>, files?: File[]): Observable<ProductResponse> {
    const formData = new FormData();
    
    // Append text fields
    if (data.name) formData.append('name', data.name);
    if (data.description) formData.append('description', data.description);
    if (data.price) formData.append('price', data.price.toString());
    if (data.category) formData.append('category', data.category);
    if (data.stock !== undefined) formData.append('stock', data.stock.toString());
    if (data.sizes) formData.append('sizes', JSON.stringify(data.sizes));
    if (data.isFeatured !== undefined) formData.append('isFeatured', data.isFeatured.toString());
    
    // Append existing images (local paths)
    if (data.images && data.images.length > 0) {
      formData.append('existingImages', JSON.stringify(data.images));
    }
    
    // Append new image files
    if (files && files.length > 0) {
      files.forEach(file => {
        formData.append('images', file);
      });
    }
    
    return this.http.put<ProductResponse>(`${this.apiUrl}/${id}`, formData);
  }

  deleteProduct(id: string): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.apiUrl}/${id}`);
  }

  // Admin method to get products with category breakdown
  getAdminProducts(): Observable<{
    success: boolean;
    data: {
      products: Product[];
      categoryBreakdown: { _id: string; count: number; totalStock: number }[];
    }
  }> {
    return this.http.get<{
      success: boolean;
      data: {
        products: Product[];
        categoryBreakdown: { _id: string; count: number; totalStock: number }[];
      }
    }>(`${this.apiUrl}/admin/all`);
  }

  // Public method to get dashboard stats (no auth required)
  getStats(): Observable<{
    success: boolean;
    data: {
      totalUsers: number;
      totalProducts: number;
      totalOrders: number;
      revenue: number;
      categoryBreakdown: { _id: string; count: number; totalStock: number }[];
    }
  }> {
    return this.http.get<{
      success: boolean;
      data: {
        totalUsers: number;
        totalProducts: number;
        totalOrders: number;
        revenue: number;
        categoryBreakdown: { _id: string; count: number; totalStock: number }[];
      }
    }>(`${this.apiUrl}/stats`);
  }
}
