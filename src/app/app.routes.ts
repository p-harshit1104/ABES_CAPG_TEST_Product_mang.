import { Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';
import { SearchProductComponent } from './search-product/search-product.component';

export const routes: Routes = [
  { path: '', redirectTo: 'search-product', pathMatch: 'full' },
  { path: 'search-product', component: SearchProductComponent },
  { path: 'product-list', component: ProductListComponent },
  { path: '**', redirectTo: 'search-product' }
];
