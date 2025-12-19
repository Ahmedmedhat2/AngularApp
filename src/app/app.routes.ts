import { Routes } from '@angular/router';
import { ProductsComponent } from './products';

export const routes: Routes = [
  { 
    path: 'products', 
    component: ProductsComponent
  },
  { 
    path: '', 
    redirectTo: 'products', 
    pathMatch: 'full'
  },
  { 
  path: 'cart', 
  loadComponent: () => import('./cart').then(m => m.Cart)
}
];
