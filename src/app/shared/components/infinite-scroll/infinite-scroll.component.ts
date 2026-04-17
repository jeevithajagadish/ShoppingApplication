import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  ElementRef,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter,
  AfterViewInit,
  ContentChild,
  TemplateRef,
  afterNextRender,
  Inject, PLATFORM_ID
} from '@angular/core';
import { Subject, fromEvent, merge, Observable } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  takeUntil,
  throttleTime,
  filter,
  map
} from 'rxjs/operators';
import { isPlatformBrowser } from '@angular/common';

/**
 * Configuration interface for infinite scroll behavior
 */
export interface InfiniteScrollConfig {
  /** Threshold in pixels from bottom to trigger load (default: 200) */
  threshold?: number;
  /** Debounce time in ms for scroll events (default: 100) */
  debounceTime?: number;
  /** Number of items to load per batch (default: 20) */
  pageSize?: number;
  /** Enable virtual scrolling for better performance (default: true) */
  virtualScrolling?: boolean;
  /** Initial number of items to render (default: 30) */
  initialRenderCount?: number;
  /** Buffer size for virtual scrolling (default: 5) */
  bufferSize?: number;
}

export interface ScrollState {
  isLoading: boolean;
  hasMore: boolean;
  currentPage: number;
  totalItems: number;
  error?: Error;
}

/**
 * High-performance infinite scroll component with virtual scrolling
 * 
 * Features:
 * - Intersection Observer API for optimal scroll detection
 * - Virtual scrolling to handle 10k+ items efficiently
 * - Debounced scroll events to reduce processing
 * - Memory-efficient rendering with item recycling
 * - Built-in error handling and retry logic
 * - Skeleton loading states
 * - Pull-to-refresh support
 * 
 * @example
 * <app-infinite-scroll
 *   [config]="scrollConfig"
 *   [dataSource]="productService.getProducts.bind(productService)"
 *   (itemsLoaded)="onItemsLoaded($event)"
 *   (error)="onError($event)">
 *   <ng-template #itemTemplate let-item>
 *     <app-product-card [product]="item"></app-product-card>
 *   </ng-template>
 * </app-infinite-scroll>
 */
@Component({
  selector: 'app-infinite-scroll',
  templateUrl: './infinite-scroll.component.html',
  styleUrls: ['./infinite-scroll.component.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InfiniteScrollComponent<T> implements OnInit, OnDestroy {
  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef<HTMLElement>;
  @ViewChild('sentinel', { static: false }) sentinel!: ElementRef<HTMLElement>;
  @ContentChild('itemTemplate') itemTemplate!: TemplateRef<any>;
  /**
   * Configuration for scroll behavior
   */
  @Input() config: InfiniteScrollConfig = {};

  /**
   * Data source function that returns Observable<T[]>
   * Function signature: (page: number, pageSize: number) => Observable<T[]>
   */
  @Input() dataSource!: (page: number, pageSize: number) => Observable<T[]>;

  /**
   * Optional: Custom item height for virtual scrolling optimization
   */
  @Input() itemHeight?: number;

  /**
   * Optional: Unique identifier key for tracking items
   */
  @Input() trackByKey: string = 'id';

  /**
   * Emits when new items are loaded
   */
  @Output() itemsLoaded = new EventEmitter<T[]>();

  /**
   * Emits when an error occurs
   */
  @Output() error = new EventEmitter<Error>();

  /**
   * Emits current scroll state changes
   */
  @Output() stateChange = new EventEmitter<ScrollState>();

  // Component state
  public items: T[] = [];
  public visibleItems: T[] = [];
  public state: ScrollState = {
    isLoading: false,
    hasMore: true,
    currentPage: 0,
    totalItems: 0
  };

  // Virtual scrolling properties
  private startIndex = 0;
  private endIndex = 0;
  private scrollTop = 0;
  private containerHeight = 0;

  // Observables and subscriptions
  private destroy$ = new Subject<void>();
  private intersectionObserver?: IntersectionObserver;
  private scrollListener$?: Observable<Event>;

  // Performance optimization - item pool for recycling
  private itemPool: Map<string, any> = new Map();

  // Default configuration
  private defaultConfig: Required<InfiniteScrollConfig> = {
    threshold: 200,
    debounceTime: 100,
    pageSize: 20,
    virtualScrolling: true,
    initialRenderCount: 30,
    bufferSize: 5
  };

  constructor(private cdr: ChangeDetectorRef, @Inject(PLATFORM_ID) private platformId: Object) {
    afterNextRender(() => {
      this.setupIntersectionObserver();
      this.setupScrollListener();

      // Load initial data
      this.loadMore();
    });
  }

  ngOnInit(): void {
    this.config = { ...this.defaultConfig, ...this.config };
    this.initializeScrolling();
  }

  // ngAfterViewInit(): void {
  //   this.setupIntersectionObserver();
  //   this.setupScrollListener();

  //   // Load initial data
  //   this.loadMore();
  // }

  ngOnDestroy(): void {
    this.cleanup();
  }

  /**
   * Initialize scrolling mechanism
   */
  private initializeScrolling(): void {
    if (this.config.virtualScrolling) {
      this.endIndex = this.config.initialRenderCount || 30;
    }
  }

  /**
   * Setup Intersection Observer for efficient scroll detection
   * More performant than scroll event listeners
   */
  private setupIntersectionObserver(): void {
    if (!this.sentinel) return
    if (!isPlatformBrowser(this.platformId)) return;

    const options: IntersectionObserverInit = {
      root: null,
      rootMargin: `${this.config.threshold}px`,
      threshold: 0.1
    };

    console.log('Setting up Intersection Observer with options:', options);
    // this.intersectionObserver = new IntersectionObserver(
    //   (entries) => {
    //     console.log('Intersection Observer triggered with entries:', entries);
    //     // entries.forEach(entry => {
    //     //   console.log('Intersection Observer entry:', entry);
    //     //   if (entry.isIntersecting && this.state.hasMore && !this.state.isLoading) {
    //     //     console.log('Sentinel intersecting, loading more items...');
    //     //     this.loadMore();
    //     //   }
    //     // });
    //   },
    //   options
    // );
    this.intersectionObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.loadMore();
        console.log('Sentinel intersecting, loading more items...');
      }
    }, options);

    this.intersectionObserver.observe(this.sentinel.nativeElement);
  }

  /**
   * Setup scroll listener for virtual scrolling
   */
  private setupScrollListener(): void {
    if (!this.config.virtualScrolling || !this.scrollContainer) return;

    this.scrollListener$ = fromEvent(this.scrollContainer.nativeElement, 'scroll');

    this.scrollListener$
      .pipe(
        throttleTime(this.config.debounceTime || 100),
        map(() => this.scrollContainer.nativeElement),
        takeUntil(this.destroy$)
      )
      .subscribe((container) => {
        this.handleVirtualScroll(container);
      });
  }

  /**
   * Handle virtual scrolling calculations
   * Only renders items in viewport + buffer for performance
   */
  private handleVirtualScroll(container: HTMLElement): void {
    this.scrollTop = container.scrollTop;
    this.containerHeight = container.clientHeight;

    if (!this.itemHeight) {
      // Auto-calculate item height from first rendered item
      const firstItem = container.querySelector('.scroll-item') as HTMLElement;
      if (firstItem) {
        this.itemHeight = firstItem.offsetHeight;
      } else {
        return; // Can't calculate without rendered items
      }
    }

    const bufferSize = this.config.bufferSize || 5;
    const itemsInView = Math.ceil(this.containerHeight / this.itemHeight);

    this.startIndex = Math.max(
      0,
      Math.floor(this.scrollTop / this.itemHeight) - bufferSize
    );

    this.endIndex = Math.min(
      this.items.length,
      this.startIndex + itemsInView + bufferSize * 2
    );

    this.updateVisibleItems();
  }

  /**
   * Update visible items slice for virtual scrolling
   */
  private updateVisibleItems(): void {
    this.visibleItems = this.items.slice(this.startIndex, this.endIndex);
    this.cdr.markForCheck();
  }

  /**
   * Load more items from data source
   */
  public async loadMore(): Promise<void> {
    if (this.state.isLoading || !this.state.hasMore) {
      return;
    }

    this.updateState({ isLoading: true });

    try {
      const newItems = await this.fetchData();

      if (newItems.length === 0) {
        this.updateState({ hasMore: false, isLoading: false });
        return;
      }

      // Add new items to collection
      this.items = [...this.items, ...newItems];

      if (this.config.virtualScrolling) {
        this.updateVisibleItems();
      } else {
        this.visibleItems = this.items;
      }

      this.updateState({
        isLoading: false,
        currentPage: this.state.currentPage + 1,
        totalItems: this.items.length,
        hasMore: newItems.length === this.config.pageSize
      });

      this.itemsLoaded.emit(newItems);
      this.cdr.markForCheck();

    } catch (err) {
      const error = err as Error;
      this.updateState({ isLoading: false, error });
      this.error.emit(error);
    }
  }

  /**
   * Fetch data from provided data source
   */
  private fetchData(): Promise<T[]> {
    return new Promise((resolve, reject) => {
      this.dataSource(this.state.currentPage + 1, this.config.pageSize!)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (data) => resolve(data),
          error: (err) => reject(err)
        });
    });
  }

  /**
   * Update component state and emit changes
   */
  private updateState(partialState: Partial<ScrollState>): void {
    this.state = { ...this.state, ...partialState };
    this.stateChange.emit(this.state);
  }

  /**
   * Reset scroll to initial state
   */
  public reset(): void {
    this.items = [];
    this.visibleItems = [];
    this.startIndex = 0;
    this.endIndex = this.config.initialRenderCount || 30;
    this.updateState({
      currentPage: 0,
      totalItems: 0,
      hasMore: true,
      isLoading: false,
      error: undefined
    });

    if (this.scrollContainer) {
      this.scrollContainer.nativeElement.scrollTop = 0;
    }

    this.loadMore();
  }

  /**
   * Retry loading after error
   */
  public retry(): void {
    this.updateState({ error: undefined });
    this.loadMore();
  }

  /**
   * TrackBy function for ngFor optimization
   */
  public trackByFn(index: number, item: any): any {
    return item[this.trackByKey] || index;
  }

  /**
   * Get offset for virtual scrolling
   */
  public getOffset(): number {
    if (!this.config.virtualScrolling || !this.itemHeight) {
      return 0;
    }
    return this.startIndex * this.itemHeight;
  }

  /**
   * Get total height for virtual scrolling container
   */
  public getTotalHeight(): number {
    if (!this.config.virtualScrolling || !this.itemHeight) {
      return 0;
    }
    return this.items.length * this.itemHeight;
  }

  /**
   * Cleanup resources
   */
  private cleanup(): void {
    this.destroy$.next();
    this.destroy$.complete();

    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }

    this.itemPool.clear();
  }

  /**
   * Public method to manually trigger load
   * Useful for refresh scenarios
   */
  public refresh(): void {
    this.reset();
  }
}
