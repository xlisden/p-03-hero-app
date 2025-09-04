import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'heroapp',
    loadComponent: () => import('./hero/pages/dashboard-page/dashboard-page.component'),
    children: [
      {
        path: 'buscar',
        loadComponent: () => import('./hero/pages/search-page/search-page.component')
      },
      {
        path: 'history/:query',
        loadComponent: () => import('./hero/pages/heroes-history/heroes-history.component')
      },
      {
        path: '**',
        redirectTo: 'buscar'
      }
    ]
  },

  {
    path: '**',
    redirectTo: 'heroapp'
  }
];
