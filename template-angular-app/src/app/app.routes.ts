import { Routes } from '@angular/router';

import { ShellComponent } from './core/layout/shell/shell.component';
import { BaseComponent } from './features/base/base.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { StyleDemoComponent } from './features/style-demo/style-demo.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', redirectTo: 'base', pathMatch: 'full' },
      { path: 'base', component: BaseComponent, title: 'pages.base.title' },
      { path: 'styledemo', component: StyleDemoComponent, title: 'pages.styleDemo.title' },
    ],
  },
  { path: '404', component: NotFoundComponent, title: 'pages.notFound.title' },
  { path: '**', redirectTo: '404' },
];
