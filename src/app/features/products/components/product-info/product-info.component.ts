import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectSelectedProduct } from '../../store/selectors/products.selectors';
import { Observable } from 'rxjs';
import { Product } from '../../models/product.model';
import { loadSelectedProduct } from '../../store/actions/products.actions';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-product-info',
  imports: [CommonModule, CardModule],
  templateUrl: './product-info.component.html',
  styleUrl: './product-info.component.scss'
})
export class ProductInfoComponent implements OnInit {

  private activatedRoute = inject(ActivatedRoute);
  productId = this.activatedRoute.snapshot.paramMap.get('id');
  selectProduct$: Observable<Product | null>;

  constructor(private store: Store, private route: ActivatedRoute) {
    this.selectProduct$ = this.store.select(selectSelectedProduct);
  }
  ngOnInit() {
    const id = this.productId ? this.productId : '0';
    this.store.dispatch(loadSelectedProduct({id}))
  }

}
