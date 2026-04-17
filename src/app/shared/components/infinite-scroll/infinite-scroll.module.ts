import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollComponent } from './infinite-scroll.component';
import { ProductListComponent } from '../../../../app/features/products/components/product-list/product-list.component';
import { ProductScrollService } from '../../../../app/features/products/services/product_scroll.service';

/**
 * Infinite Scroll Module
 * 
 * Import this module in your feature module or app module
 * 
 * @example
 * import { InfiniteScrollModule } from './infinite-scroll/infinite-scroll.module';
 * 
 * @NgModule({
 *   imports: [
 *     InfiniteScrollModule
 *   ]
 * })
 * export class YourModule { }
 */
@NgModule({
  declarations: [
    InfiniteScrollComponent
    
  ],
  imports: [
    CommonModule,
    FormsModule,
  ],
  exports: [
    InfiniteScrollComponent,
    
  ],
  providers: [
    ProductScrollService
  ]
})
export class InfiniteScrollModule { }
