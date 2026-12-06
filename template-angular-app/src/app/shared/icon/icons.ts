import { LucideMenu, LucideMoon, LucideSun } from '@lucide/angular';

export const ICONS = {
  menu: LucideMenu,
  moon: LucideMoon,
  sun: LucideSun,
} as const;

export type IconName = keyof typeof ICONS;
