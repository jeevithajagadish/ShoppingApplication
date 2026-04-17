import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';
import { map } from 'rxjs/operators';

/**
 * Product interface matching typical e-commerce data
 */
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  inStock: boolean;
  discount?: number;
}

/**
 * Product service with simulated API calls
 * In production, replace with actual HTTP calls to your backend
 */
@Injectable({
  providedIn: 'root'
})
export class ProductScrollService {
  private mockProducts: Product[] = [];
  private readonly TOTAL_PRODUCTS = 500; // Simulate large dataset

  constructor() {
    this.generateMockProducts();
  }

  /**
   * Fetch paginated products
   * @param page - Page number (1-indexed)
   * @param pageSize - Number of items per page
   * @returns Observable of product array
   */
  getProducts(page: number, pageSize: number): Observable<Product[]> {
    // Simulate network delay (150-300ms)
    const networkDelay = Math.random() * 150 + 150;

    // Simulate occasional network errors (5% failure rate)
    if (Math.random() < 0.05) {
      return throwError(() => new Error('Network error: Failed to fetch products'))
        .pipe(delay(networkDelay));
    }

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const products = this.mockProducts.slice(startIndex, endIndex);

    return of(products).pipe(delay(networkDelay));
  }

  /**
   * Search products by query
   */
  searchProducts(query: string, page: number, pageSize: number): Observable<Product[]> {
    const filtered = this.mockProducts.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    
    return of(filtered.slice(startIndex, endIndex)).pipe(delay(200));
  }

  /**
   * Filter products by category
   */
  getProductsByCategory(category: string, page: number, pageSize: number): Observable<Product[]> {
    const filtered = this.mockProducts.filter(p => p.category === category);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    
    return of(filtered.slice(startIndex, endIndex)).pipe(delay(200));
  }

  /**
   * Get products sorted by price
   */
  getProductsSortedByPrice(
    ascending: boolean,
    page: number,
    pageSize: number
  ): Observable<Product[]> {
    const sorted = [...this.mockProducts].sort((a, b) =>
      ascending ? a.price - b.price : b.price - a.price
    );

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    
    return of(sorted.slice(startIndex, endIndex)).pipe(delay(200));
  }

  /**
   * Generate mock product data
   */
  private generateMockProducts(): void {
    const categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Toys'];
    const adjectives = ['Premium', 'Deluxe', 'Essential', 'Pro', 'Classic', 'Modern', 'Vintage'];
    const nouns = ['Widget', 'Gadget', 'Device', 'Tool', 'Accessory', 'Item', 'Product'];

    for (let i = 1; i <= this.TOTAL_PRODUCTS; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
      const noun = nouns[Math.floor(Math.random() * nouns.length)];

      this.mockProducts.push({
        id: i,
        name: `${adjective} ${noun} ${i}`,
        description: `High-quality ${noun.toLowerCase()} perfect for your ${category.toLowerCase()} needs. Features advanced technology and premium materials.`,
        price: Math.round((Math.random() * 500 + 10) * 100) / 100,
        image: `https://picsum.photos/seed/${i}/400/400`,
        category,
        rating: Math.round((Math.random() * 2 + 3) * 10) / 10, // 3.0 - 5.0
        inStock: Math.random() > 0.1, // 90% in stock
        discount: Math.random() > 0.7 ? Math.floor(Math.random() * 30 + 10) : undefined
      });
    }
  }

  /**
   * Get total product count (useful for analytics)
   */
  getTotalCount(): number {
    return this.TOTAL_PRODUCTS;
  }

  /**
   * Clear cache / refresh data
   */
  refreshProducts(): void {
    this.mockProducts = [];
    this.generateMockProducts();
  }
}
