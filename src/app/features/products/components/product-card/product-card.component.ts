import { Component, Input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { Product } from '../../models/product.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
  imports: [CardModule]
})
export class ProductCardComponent {
  @Input() productItem: Product = {
    id: 0,
    title: '',
    price: 0,
    description: '',
    thumbnail: ''
  };

  constructor(private router: Router) {

  }

  openProductDetails() {
      this.router.navigate(['products/product',this.productItem.id])
    }

}
