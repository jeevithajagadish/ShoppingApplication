// state/effects/product.effects.ts
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ProductService } from '../../services/product.service';
import * as ProductActions from '../actions/products.actions';
import { catchError, map, mergeMap, of } from 'rxjs';
import { Product } from '../../models/product.model';

@Injectable()
export class ProductEffects {
  constructor(private actions$: Actions, private productService: ProductService) {
    console.log('actions', actions$)
  }

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      mergeMap(() =>
        this.productService.getAll().pipe(
          map(products => { 
            console.log('products', products)
            return ProductActions.loadProductsSuccess({ products })}),
          catchError(error => of(ProductActions.loadProductsFailure({ error })))
        )
      )
    )
  );

  loadSelectProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadSelectedProduct),
      mergeMap(({id}) =>
        this.productService.getProductDetails(id).pipe(
          map(selectedProduct => { 
            console.log('selectedProduct', selectedProduct)
            return ProductActions.loadSelectedProductsSuccess({ selectedProduct })}),
          catchError(error => of(ProductActions.loadSelectedProductsFailure({ error })))
        )
      )
    )
  );
}
