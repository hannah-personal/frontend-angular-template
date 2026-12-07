import { Routes } from '@angular/router';

import { DesignSystemComponent } from './design-system.component';

export const DESIGN_SYSTEM_ROUTES: Routes = [
  {
    path: '',
    component: DesignSystemComponent,
    children: [
      { path: '', redirectTo: 'tokens', pathMatch: 'full' },
      {
        path: 'tokens',
        data: { breadcrumb: 'pages.designSystem.nav.tokens' },
        loadComponent: () => import('./tokens/tokens.component').then((m) => m.TokensComponent),
      },
      {
        path: 'layout',
        data: { breadcrumb: 'pages.designSystem.nav.layout' },
        loadComponent: () => import('./layout/layout.component').then((m) => m.LayoutComponent),
      },
      {
        path: 'actions',
        data: { breadcrumb: 'pages.designSystem.nav.actions' },
        loadComponent: () => import('./actions/actions.component').then((m) => m.ActionsComponent),
      },
      {
        path: 'forms',
        data: { breadcrumb: 'pages.designSystem.nav.forms' },
        loadComponent: () => import('./forms/forms.component').then((m) => m.FormsComponent),
      },
      {
        path: 'feedback',
        data: { breadcrumb: 'pages.designSystem.nav.feedback' },
        loadComponent: () =>
          import('./feedback/feedback.component').then((m) => m.FeedbackComponent),
      },
      {
        path: 'data',
        data: { breadcrumb: 'pages.designSystem.nav.data' },
        loadComponent: () => import('./data/data.component').then((m) => m.DataComponent),
      },
    ],
  },
];
