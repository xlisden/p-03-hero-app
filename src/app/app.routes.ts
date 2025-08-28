import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'buscar',
    loadComponent: () => import('./hero/pages/dashboard-page/dashboard-page.component')
  },
  {
    path: '**',
    redirectTo: 'buscar'
  }
];
