import { Component, OnInit, ViewChild } from '@angular/core';
import { InfiniteScrollComponent, InfiniteScrollConfig } from '../../../../shared/components/infinite-scroll/infinite-scroll.component';
import { ProductScrollService, Product } from '../../services/product_scroll.service';
import { Observable } from 'rxjs';

/**
 * Example component demonstrating infinite scroll integration
 * with product listing in a shopping app
 */
@Component({
  selector: 'app-product-scroll-list',
  templateUrl: './product-scroll-list.component.html',
  styleUrls: ['./product-scroll-list.component.scss'],
  standalone: false
})
export class ProductScrollListComponent implements OnInit {
  @ViewChild(InfiniteScrollComponent) infiniteScroll!: InfiniteScrollComponent<Product>;

  // Scroll configuration
  scrollConfig: InfiniteScrollConfig = {
    threshold: 300,
    debounceTime: 150,
    pageSize: 20,
    virtualScrolling: true,
    initialRenderCount: 30,
    bufferSize: 10
  };

  // Filter and sort options
  selectedCategory: string = 'all';
  sortBy: 'name' | 'price-asc' | 'price-desc' | 'rating' = 'name';
  searchQuery: string = '';

  // Stats for display
  totalLoaded: number = 0;
  loadingTime: number = 0;

  constructor(public productService: ProductScrollService) {}

  ngOnInit(): void {
    // Any initialization logic
  }

  /**
   * Data source function that adapts to filters
   * This is passed to the infinite scroll component
   */
  getProducts = (page: number, pageSize: number): Observable<Product[]> => {
    const startTime = performance.now();

    let observable: Observable<Product[]>;

    // Apply filters and sorting
    if (this.searchQuery) {
      observable = this.productService.searchProducts(this.searchQuery, page, pageSize);
    } else if (this.selectedCategory !== 'all') {
      observable = this.productService.getProductsByCategory(this.selectedCategory, page, pageSize);
    } else if (this.sortBy.startsWith('price')) {
      observable = this.productService.getProductsSortedByPrice(
        this.sortBy === 'price-asc',
        page,
        pageSize
      );
    } else {
      observable = this.productService.getProducts(page, pageSize);
    }

    return observable;
  };

  /**
   * Handle items loaded event
   */
  onItemsLoaded(items: Product[]): void {
    this.totalLoaded += items.length;
    console.log(`Loaded ${items.length} products. Total: ${this.totalLoaded}`);
  }

  /**
   * Handle error event
   */
  onError(error: Error): void {
    console.error('Failed to load products:', error);
    // You could show a toast notification here
  }

  /**
   * Handle state changes
   */
  onStateChange(state: any): void {
    console.log('Scroll state:', state);
    // Update UI based on state if needed
  }

  /**
   * Handle filter changes
   */
  onCategoryChange(category: string): void {
    this.selectedCategory = category;
    this.resetAndReload();
  }

  /**
   * Handle sort changes
   */
  onSortChange(sortBy: any): void {
    this.sortBy = sortBy;
    this.resetAndReload();
  }

  /**
   * Handle search
   */
  onSearch(query: string): void {
    this.searchQuery = query;
    this.resetAndReload();
  }

  /**
   * Reset scroll and reload with new filters
   */
  private resetAndReload(): void {
    this.totalLoaded = 0;
    if (this.infiniteScroll) {
      this.infiniteScroll.reset();
    }
  }

  /**
   * Manual refresh
   */
  refresh(): void {
    this.productService.refreshProducts();
    this.resetAndReload();
  }
}
