import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsRoutingModule } from './products.routing.module';
import { ButtonModule } from 'primeng/button';
// import { StoreModule } from '@ngrx/store';
// import { EffectsModule } from '@ngrx/effects';
// import { productReducer } from './store/reducers/products.reducers';
// import { ProductEffects } from './store/effects/products.effects';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { ProductInfoComponent } from './components/product-info/product-info.component';
import { InfiniteScrollModule } from '../../shared/components/infinite-scroll/infinite-scroll.module';
import { ProductScrollListComponent } from './components/product-scroll-list/product-scroll-list.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [ProductListComponent, ProductScrollListComponent],
  imports: [
    CommonModule,
    ProductsRoutingModule,
    ButtonModule,
    ProductCardComponent,
    ProductInfoComponent,
    InfiniteScrollModule,
    FormsModule
    // StoreModule.forFeature('products', productReducer),
    // EffectsModule.forFeature([ProductEffects])  
    ]
})
export class ProductsModule { }
