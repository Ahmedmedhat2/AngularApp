import { Injectable } from '@angular/core';
import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { of, delay, repeat, from } from 'rxjs';
import { signal } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { ProductsService } from './products.service'; // Will create this
import { CartService } from './cart.service'; // Will create this
import { Product } from './product.model'; // Will create this



@Component({
  standalone: true,
  imports: [ 
    CommonModule,
    AsyncPipe,
    MatCardModule, 
    MatProgressSpinnerModule,
    MatButtonModule
  ],
  template: `
    <div class="product-grid">
      <ng-container *ngIf="products$ | async as products; else loading">
        <mat-card *ngFor="let product of products" class="product-card">
          <mat-card-header>
            <mat-card-title>{{ product.name }}</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p>Price: {{ product.price }}</p>
          </mat-card-content>
          <mat-card-actions>  
            <button mat-raised-button color="primary" 
                    (click)="addToCart(product)">
              Add to Cart
            </button>
          </mat-card-actions>
        </mat-card>
      </ng-container>
      <ng-template #loading>
        <div class="spinner-container">
          <mat-spinner></mat-spinner>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 20px;
      padding: 20px;
    }
    .spinner-container {
      display: flex;
      justify-content: center;
      padding: 50px;
    }
  `]
})
export class ProductsComponent {
  private productsService = inject(ProductsService);
  private cartService = inject(CartService);
  
  products$ = this.productsService.getProducts();
  
  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}