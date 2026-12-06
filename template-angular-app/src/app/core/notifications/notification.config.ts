import { EnvironmentProviders, InjectionToken, makeEnvironmentProviders } from '@angular/core';

export type ToastType = 'success' | 'info' | 'warning' | 'error';

export interface NotificationConfig {
  max: number;
  durations: Record<ToastType, number | null>;
}

const DEFAULT_CONFIG: NotificationConfig = {
  max: 5,
  durations: { success: 4000, info: 5000, warning: 6000, error: 8000 },
};

export const NOTIFICATION_CONFIG = new InjectionToken<NotificationConfig>('NOTIFICATION_CONFIG', {
  factory: () => DEFAULT_CONFIG,
});

export function provideNotifications(
  config: Partial<Omit<NotificationConfig, 'durations'>> & {
    durations?: Partial<NotificationConfig['durations']>;
  } = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: NOTIFICATION_CONFIG,
      useValue: {
        max: config.max ?? DEFAULT_CONFIG.max,
        durations: { ...DEFAULT_CONFIG.durations, ...config.durations },
      },
    },
  ]);
}
