import {
  LucideCalendar,
  LucideChevronDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideCircleCheck,
  LucideCircleX,
  LucideClock,
  LucideEye,
  LucideEyeOff,
  LucideInfo,
  LucideMenu,
  LucideMoon,
  LucideSun,
  LucideTriangleAlert,
  LucideUser,
  LucideX,
} from '@lucide/angular';

export const ICONS = {
  calendar: LucideCalendar,
  'chevron-down': LucideChevronDown,
  'chevron-left': LucideChevronLeft,
  'chevron-right': LucideChevronRight,
  'circle-check': LucideCircleCheck,
  'circle-x': LucideCircleX,
  clock: LucideClock,
  eye: LucideEye,
  'eye-off': LucideEyeOff,
  info: LucideInfo,
  menu: LucideMenu,
  moon: LucideMoon,
  sun: LucideSun,
  'triangle-alert': LucideTriangleAlert,
  user: LucideUser,
  x: LucideX,
} as const;

export type IconName = keyof typeof ICONS;
