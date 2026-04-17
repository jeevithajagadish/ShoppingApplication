/**
 * Type definitions for Infinite Scroll Component
 * 
 * This file contains all interfaces, types, and enums used by the infinite scroll system.
 * Import these in your components for type safety.
 * 
 * @example
 * import { InfiniteScrollConfig, ScrollState } from './infinite-scroll.types';
 */

/**
 * Configuration interface for infinite scroll behavior
 */
export interface InfiniteScrollConfig {
  /**
   * Distance from bottom (in pixels) at which to trigger loading more items
   * Lower values = load when closer to bottom
   * Higher values = load earlier (better perceived performance)
   * 
   * @default 200
   * @recommended 200-500 for desktop, 300-600 for mobile
   */
  threshold?: number;

  /**
   * Debounce time in milliseconds for scroll events
   * Reduces frequency of scroll calculations
   * 
   * @default 100
   * @recommended 100-150ms for smooth UX
   */
  debounceTime?: number;

  /**
   * Number of items to load per batch
   * Smaller = more requests, smoother UX
   * Larger = fewer requests, but can feel sluggish
   * 
   * @default 20
   * @recommended 15-30 items
   */
  pageSize?: number;

  /**
   * Enable virtual scrolling for better performance with large datasets
   * When true, only visible items + buffer are rendered
   * 
   * @default true
   * @recommended true for lists > 100 items
   */
  virtualScrolling?: boolean;

  /**
   * Initial number of items to render on first load
   * Only used when virtual scrolling is enabled
   * 
   * @default 30
   * @recommended 20-40 items
   */
  initialRenderCount?: number;

  /**
   * Number of items to render outside the viewport (above and below)
   * Prevents white space during fast scrolling
   * 
   * @default 5
   * @recommended 5-10 items
   */
  bufferSize?: number;
}

/**
 * Complete state of the infinite scroll component
 * Emitted on state changes for external monitoring
 */
export interface ScrollState {
  /**
   * Whether data is currently being fetched
   */
  isLoading: boolean;

  /**
   * Whether more items are available to load
   * False when reaching end of dataset
   */
  hasMore: boolean;

  /**
   * Current page number (1-indexed)
   * Increments with each successful load
   */
  currentPage: number;

  /**
   * Total number of items loaded so far
   * Useful for analytics and display
   */
  totalItems: number;

  /**
   * Error object if last load failed
   * Undefined when no error
   */
  error?: Error;
}

/**
 * Viewport information for virtual scrolling calculations
 */
export interface ViewportInfo {
  /**
   * Height of the scrollable container in pixels
   */
  height: number;

  /**
   * Current scroll position from top in pixels
   */
  scrollTop: number;

  /**
   * Total scrollable height in pixels
   */
  scrollHeight: number;

  /**
   * Distance from bottom in pixels
   */
  distanceFromBottom: number;
}

/**
 * Range of items currently visible in viewport
 */
export interface VisibleRange {
  /**
   * Index of first visible item (0-based)
   */
  startIndex: number;

  /**
   * Index of last visible item (0-based, exclusive)
   */
  endIndex: number;

  /**
   * Number of visible items
   */
  count: number;
}

/**
 * Data source function signature
 * Implement this in your service to provide data
 * 
 * @template T - Type of items being loaded
 * @param page - Current page number (1-indexed)
 * @param pageSize - Number of items to return
 * @returns Observable that emits array of items
 * 
 * @example
 * const dataSource: DataSourceFn<Product> = (page, pageSize) => {
 *   return this.http.get<Product[]>(`/api/products?page=${page}&size=${pageSize}`);
 * };
 */
export type DataSourceFn<T> = (page: number, pageSize: number) => Observable<T[]>;

/**
 * Loading state for UI rendering
 */
export enum LoadingState {
  /** Initial state, no data loaded yet */
  IDLE = 'idle',
  
  /** First batch of data is loading */
  INITIAL_LOAD = 'initial_load',
  
  /** Loading more items (user scrolled) */
  LOADING_MORE = 'loading_more',
  
  /** All data loaded successfully */
  LOADED = 'loaded',
  
  /** Error occurred during loading */
  ERROR = 'error',
  
  /** No items found (empty dataset) */
  EMPTY = 'empty'
}

/**
 * Scroll direction for advanced use cases
 */
export enum ScrollDirection {
  UP = 'up',
  DOWN = 'down',
  NONE = 'none'
}

/**
 * Error types for better error handling
 */
export enum ScrollErrorType {
  /** Network request failed */
  NETWORK_ERROR = 'network_error',
  
  /** API returned error status */
  API_ERROR = 'api_error',
  
  /** Invalid data format received */
  DATA_ERROR = 'data_error',
  
  /** Request timeout */
  TIMEOUT_ERROR = 'timeout_error',
  
  /** Unknown error */
  UNKNOWN_ERROR = 'unknown_error'
}

/**
 * Enhanced error with type information
 */
export interface ScrollError extends Error {
  type: ScrollErrorType;
  originalError?: any;
  statusCode?: number;
  retryable?: boolean;
}

/**
 * Performance metrics for monitoring
 */
export interface PerformanceMetrics {
  /** Time taken to load items in milliseconds */
  loadTime: number;
  
  /** Number of items loaded */
  itemCount: number;
  
  /** Current memory usage estimate in MB */
  memoryUsage?: number;
  
  /** Frames per second during scroll */
  fps?: number;
  
  /** Number of rendered DOM nodes */
  domNodeCount?: number;
  
  /** Timestamp of measurement */
  timestamp: number;
}

/**
 * Analytics event for tracking
 */
export interface ScrollAnalyticsEvent {
  /** Event name */
  event: 'scroll_load' | 'scroll_error' | 'scroll_end' | 'scroll_refresh';
  
  /** Current page */
  page: number;
  
  /** Items loaded in this batch */
  itemsLoaded: number;
  
  /** Total items so far */
  totalItems: number;
  
  /** Load time in ms */
  loadTime?: number;
  
  /** Error message if applicable */
  error?: string;
  
  /** Additional metadata */
  metadata?: Record<string, any>;
}

/**
 * Template context for item rendering
 * Used in ng-template
 */
export interface ItemTemplateContext<T> {
  /** The item to render */
  $implicit: T;
  
  /** Index in the full list (0-based) */
  index: number;
  
  /** Whether this is the first item */
  first: boolean;
  
  /** Whether this is the last item */
  last: boolean;
  
  /** Whether this item has even index */
  even: boolean;
  
  /** Whether this item has odd index */
  odd: boolean;
}

/**
 * Cache configuration for data caching
 */
export interface CacheConfig {
  /** Enable caching */
  enabled: boolean;
  
  /** Cache duration in milliseconds */
  ttl: number;
  
  /** Max number of pages to cache */
  maxPages: number;
  
  /** Strategy for cache invalidation */
  strategy: 'lru' | 'fifo' | 'ttl';
}

/**
 * Retry configuration for failed loads
 */
export interface RetryConfig {
  /** Enable automatic retry */
  enabled: boolean;
  
  /** Max retry attempts */
  maxRetries: number;
  
  /** Delay between retries in ms */
  retryDelay: number;
  
  /** Exponential backoff multiplier */
  backoffMultiplier: number;
}

/**
 * Complete options for advanced configuration
 */
export interface AdvancedScrollOptions extends InfiniteScrollConfig {
  /** Cache configuration */
  cache?: CacheConfig;
  
  /** Retry configuration */
  retry?: RetryConfig;
  
  /** Enable performance monitoring */
  enableMetrics?: boolean;
  
  /** Enable analytics events */
  enableAnalytics?: boolean;
  
  /** Custom error handler */
  errorHandler?: (error: ScrollError) => void;
  
  /** Custom loading state renderer */
  loadingRenderer?: () => any;
}

/**
 * Utility type for trackBy function
 */
export type TrackByFunction<T> = (index: number, item: T) => any;

/**
 * Utility type for item comparison
 */
export type ItemComparator<T> = (a: T, b: T) => boolean;

/**
 * Observable import for convenience
 * Re-export from rxjs
 */
import { Observable } from 'rxjs';

// Convenience exports
export { Observable };
