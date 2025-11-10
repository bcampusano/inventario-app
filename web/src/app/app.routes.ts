import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { ProductsComponent } from './features/products/products.component';
import { BranchesComponent } from './features/branches/branches.component';
import { StockComponent } from './features/stock/stock.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: LoginComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'branches', component: BranchesComponent },
  { path: 'stock', component: StockComponent },
  { path: '**', redirectTo: 'login' }
];
