// products.service.ts
import { Injectable } from '@angular/core';
import { of, delay } from 'rxjs';
import { Product } from './product.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private products: Product[] = [
    { id: 1, name: 'Headphones', price: 99 },
    { id: 2, name: 'Keyboard', price: 45 },
    { id: 3, name: 'Mouse', price: 25 },
    { id: 4, name: 'Monitor', price: 200 }
  ];

  getProducts() {
    return of(this.products).pipe(delay(800));
  }
}