// cart.service.ts
import { Injectable, signal } from '@angular/core';
import { CartItem, Product } from './product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  cartItems = signal<CartItem[]>([]);
  
  addToCart(product: Product) {
    this.cartItems.update(items => {
      const existing = items.find(i => i.id === product.id);
      if (existing) {
        return items.map(i => 
          i.id === product.id ? {...i, quantity: i.quantity + 1} : i
        );
      }
      return [...items, {...product, quantity: 1}];
    });
  }
  
  cartCount() {
    return this.cartItems().reduce((acc, item) => acc + item.quantity, 0);
  }
}