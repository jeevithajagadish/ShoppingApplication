import { Routes } from '@angular/router';
import path from 'path';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    loadComponent: () =>
      import('./features/shop-layout/shop-layout.component').then(m => m.ShopLayoutComponent),
      children: [
        {
          path: '',
          loadComponent: () =>
            import('./features/home-page/home-page.component').then(m => m.HomePageComponent)
        },
        {
          path: 'products',
          loadChildren: () =>
            import('./features/products/products.module').then(m => m.ProductsModule)
        }
      ]
  }, 
];