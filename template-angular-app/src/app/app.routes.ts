import { Routes } from '@angular/router';

import { ShellComponent } from './core/layout/shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', redirectTo: 'base', pathMatch: 'full' },
      {
        path: 'base',
        loadComponent: () => import('./features/base/base.component').then((m) => m.BaseComponent),
        title: 'pages.base.title',
      },
      {
        path: 'design-system',
        loadChildren: () =>
          import('./features/design-system/design-system.routes').then(
            (m) => m.DESIGN_SYSTEM_ROUTES,
          ),
        title: 'pages.designSystem.title',
      },
    ],
  },
  {
    path: '404',
    loadComponent: () =>
      import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'pages.notFound.title',
  },
  { path: '**', redirectTo: '404' },
];
