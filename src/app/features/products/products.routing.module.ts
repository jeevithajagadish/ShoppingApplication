// src/app/users/users-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductScrollListComponent } from './components/product-scroll-list/product-scroll-list.component';

const routes: Routes = [
  { path: '', component: ProductScrollListComponent },
  { path: 'product/:id', loadComponent: () => import('./components/product-info/product-info.component').then(m => m.ProductInfoComponent)}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductsRoutingModule {}
