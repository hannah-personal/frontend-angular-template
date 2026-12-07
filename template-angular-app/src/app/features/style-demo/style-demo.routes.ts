import { Routes } from '@angular/router';

import { StyleDemoComponent } from './style-demo.component';

export const STYLE_DEMO_ROUTES: Routes = [
  {
    path: '',
    component: StyleDemoComponent,
    children: [
      { path: '', redirectTo: 'tokens', pathMatch: 'full' },
      {
        path: 'tokens',
        loadComponent: () => import('./tokens/tokens.component').then((m) => m.TokensComponent),
      },
      {
        path: 'layout',
        loadComponent: () => import('./layout/layout.component').then((m) => m.LayoutComponent),
      },
      {
        path: 'actions',
        loadComponent: () => import('./actions/actions.component').then((m) => m.ActionsComponent),
      },
      {
        path: 'forms',
        loadComponent: () => import('./forms/forms.component').then((m) => m.FormsComponent),
      },
      {
        path: 'feedback',
        loadComponent: () =>
          import('./feedback/feedback.component').then((m) => m.FeedbackComponent),
      },
      {
        path: 'data',
        loadComponent: () => import('./data/data.component').then((m) => m.DataComponent),
      },
    ],
  },
];
