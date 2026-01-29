// state/actions/product.actions.ts
import { createAction, props } from '@ngrx/store';
import { Product } from '../../models/product.model';

export const loadProducts = createAction('[Product] Load Products');
export const loadProductsSuccess = createAction('[Product] Load Success', props<{ products: Product[] }>());
export const loadProductsFailure = createAction('[Product] Load Failure', props<{ error: any }>());

export const loadSelectedProduct = createAction('[Product Details] Load Product', props<{ id:  string}>());
export const loadSelectedProductsSuccess = createAction('[Product Details] Load Product Success', props<{ selectedProduct: Product }>());
export const loadSelectedProductsFailure = createAction('[Product Details] Load Product Failure', props<{ error: any }>());
