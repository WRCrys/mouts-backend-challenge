import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { PageLayoutComponent } from './shared/components/page-layout/page-layout';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login').then((m) => m.LoginComponent),
  },
  {
    path: '',
    component: PageLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'sales', pathMatch: 'full' },
      {
        path: 'sales',
        loadComponent: () =>
          import('./features/sales/sales-list/sales-list').then(
            (m) => m.SalesListComponent,
          ),
      },
      {
        path: 'sales/new',
        loadComponent: () =>
          import('./features/sales/sale-form/sale-form').then(
            (m) => m.SaleFormComponent,
          ),
      },
      {
        path: 'sales/:id/edit',
        loadComponent: () =>
          import('./features/sales/sale-form/sale-form').then(
            (m) => m.SaleFormComponent,
          ),
      },
      {
        path: 'sales/:id',
        loadComponent: () =>
          import('./features/sales/sale-detail/sale-detail').then(
            (m) => m.SaleDetailComponent,
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/users/user-profile/user-profile').then(
            (m) => m.UserProfileComponent,
          ),
      },
    ],
  },
  { path: '**', redirectTo: 'sales' },
];
