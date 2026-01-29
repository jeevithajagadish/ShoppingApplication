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


@NgModule({
  declarations: [ProductListComponent],
  imports: [
    CommonModule,
    ProductsRoutingModule,
    ButtonModule,
    ProductCardComponent,
    ProductInfoComponent
    // StoreModule.forFeature('products', productReducer),
    // EffectsModule.forFeature([ProductEffects])  
    ]
})
export class ProductsModule { }
