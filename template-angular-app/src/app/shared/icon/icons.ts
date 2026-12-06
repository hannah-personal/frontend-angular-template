import {
  LucideCircleCheck,
  LucideCircleX,
  LucideInfo,
  LucideMenu,
  LucideMoon,
  LucideSun,
  LucideTriangleAlert,
  LucideX,
} from '@lucide/angular';

export const ICONS = {
  'circle-check': LucideCircleCheck,
  'circle-x': LucideCircleX,
  info: LucideInfo,
  menu: LucideMenu,
  moon: LucideMoon,
  sun: LucideSun,
  'triangle-alert': LucideTriangleAlert,
  x: LucideX,
} as const;

export type IconName = keyof typeof ICONS;
