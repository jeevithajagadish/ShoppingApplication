import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Observable } from 'rxjs';
import { Product } from '../../models/product.model';
import { selectAllProducts } from '../../store/selectors/products.selectors';
import { Store } from '@ngrx/store';
import { loadProducts } from '../../store/actions/products.actions';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-product-list',
  // imports: [ButtonModule, CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
  standalone: false
})
export class ProductListComponent {
    products$: any;

    constructor(private store: Store, private router: Router) {
      this.products$ = this.store.select(selectAllProducts);


    }
    ngOnInit(): void {
      this.store.dispatch(loadProducts());
      console.log('this.products$', this.products$);
    }

    
}
