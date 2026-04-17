// src/app/features/products/services/product.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product.model';
import { map, Observable } from 'rxjs';
import { response } from 'express';


interface ProductResponse {
    limit: number,
    products: Product[]
}



@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly API_URL = 'https://dummyjson.com/products';
private readonly API_URL_PRODUCT = 'https://dummyjson.com/products/';


  constructor(private http: HttpClient) {}

  

  /**
   * Fetch all products
   */
  getAll(): Observable<Product[]> {
    return this.http.get<ProductResponse>(this.API_URL).pipe(
        map(response => response.products)
    );
  }

  getProductDetails(id: string): Observable<Product> {
    return this.http.get<Product>(this.API_URL_PRODUCT + id).pipe(
    )
  }

  
}
