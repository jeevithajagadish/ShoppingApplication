// state/reducers/product.reducer.ts
import { createReducer, on } from '@ngrx/store';
import * as ProductActions from '../actions/products.actions';
import { Product } from '../../models/product.model';

export interface ProductState {
  products: Product[];
  selectedProduct: Product | null,
  loading: boolean;
  error: any;
}

export const initialState: ProductState = {
  products: [],
  selectedProduct: null,
  loading: false,
  error: null
};

export const productReducer = createReducer(
  initialState,
  on(ProductActions.loadProducts, state => ({ ...state, loading: true })),
  on(ProductActions.loadProductsSuccess, (state, { products }) => ({ ...state, loading: false, products })),
  on(ProductActions.loadProductsFailure, (state, { error }) => ({ ...state, loading: false, error })),
  on(ProductActions.loadSelectedProduct, state => ({ ...state, selectedProduct: null, loading: true })),
  on(ProductActions.loadSelectedProductsSuccess, (state, { selectedProduct  }) => ({ ...state, loading: false, selectedProduct: selectedProduct  })),
  on(ProductActions.loadProductsFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
