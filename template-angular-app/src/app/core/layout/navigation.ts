import { IconName } from '../../shared/icon/icons';

export interface NavLink {
  labelKey: string;
  link: string;
}

export interface NavItem {
  labelKey: string;
  icon: IconName;
  link?: string;
  children?: NavLink[];
}

export const NAVIGATION: NavItem[] = [
  { labelKey: 'pages.base.title', icon: 'house', link: '/base' },
  {
    labelKey: 'pages.designSystem.title',
    icon: 'palette',
    children: [
      { labelKey: 'pages.designSystem.nav.tokens', link: '/design-system/tokens' },
      { labelKey: 'pages.designSystem.nav.layout', link: '/design-system/layout' },
      { labelKey: 'pages.designSystem.nav.actions', link: '/design-system/actions' },
      { labelKey: 'pages.designSystem.nav.forms', link: '/design-system/forms' },
      { labelKey: 'pages.designSystem.nav.feedback', link: '/design-system/feedback' },
      { labelKey: 'pages.designSystem.nav.data', link: '/design-system/data' },
    ],
  },
  { labelKey: 'pages.notFound.title', icon: 'file-x', link: '/404' },
];
