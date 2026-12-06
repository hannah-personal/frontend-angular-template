export const ENTITIES = {
  item: 'entities.item',
} as const;

export const MESSAGES = {
  created: 'notifications.created',
  deleted: 'notifications.deleted',
  deleteFailed: 'notifications.deleteFailed',
  loadFailed: 'notifications.loadFailed',
  saveFailed: 'notifications.saveFailed',
  updated: 'notifications.updated',
} as const;

// e.g. { item: { created: 'notifications.itemCreated' } }
export const MESSAGE_OVERRIDES: Partial<Record<Entity, Partial<Record<Message, string>>>> = {};

export type Entity = keyof typeof ENTITIES;
export type Message = keyof typeof MESSAGES;
