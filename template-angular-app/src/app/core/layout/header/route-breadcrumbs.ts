import { ActivatedRouteSnapshot } from '@angular/router';

import { Breadcrumb } from '../../../shared/breadcrumbs/breadcrumbs.component';

export function routeBreadcrumbs(root: ActivatedRouteSnapshot): Breadcrumb[] {
  const crumbs: Breadcrumb[] = [];
  let url = '';
  for (let route = root.firstChild; route; route = route.firstChild) {
    const path = route.url.map((segment) => segment.path).join('/');
    if (path) url += `/${path}`;
    const labelKey = (route.data['breadcrumb'] as string | undefined) ?? route.title;
    if (labelKey && labelKey !== crumbs.at(-1)?.labelKey) {
      crumbs.push({ labelKey, link: url || '/' });
    }
  }
  return crumbs;
}
