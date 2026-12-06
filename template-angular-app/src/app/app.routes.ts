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
      { path: 'base', component: BaseComponent, title: 'Base' },
      { path: 'styledemo', component: StyleDemoComponent, title: 'Styles' },
    ],
  },
  { path: '404', component: NotFoundComponent, title: 'Page not found' },
  { path: '**', redirectTo: '404' },
];
