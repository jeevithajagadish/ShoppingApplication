// state/selectors/product.selectors.ts
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState } from '../reducers/products.reducers';

export const selectProductState = createFeatureSelector<ProductState>('products');

export const selectAllProducts = createSelector(selectProductState, state => state.products);
export const selectProductLoading = createSelector(selectProductState, state => state.loading);

export const selectSelectedProduct = createSelector(selectProductState, state => state.selectedProduct);
