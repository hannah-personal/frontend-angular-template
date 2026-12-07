# Notifications

Toasts are shown with `NotificationService`. Nothing shows a toast automatically; the calling code decides when to.

## Using it

Each toast is a message plus the entity it's about:

```ts
notify.success('created', 'item'); // "Item created"
notify.error('saveFailed', 'item'); // "Item could not be saved"
```

There's one method per type: `success`, `info`, `warning` and `error`. Each returns an id you can pass to `dismiss()`. Pass `{ duration: null }` to keep a toast until the user closes it.

Toasts say what failed, not why. Never show server error details.

## Adding messages and entities

Messages and entities are listed in `notification-messages.ts`, each mapped to a translation key under `notifications` or `entities`. Add the name there and the text to every language file. See the [translations guide](../i18n/README.md#notifications) for how to write the templates.

When a message reads badly for one entity, add a specific key and list it in the overrides in the same file.

## Configuring

Each type closes itself after its own duration, and only a set number of toasts show at once (5 by default, newest at the top). Change either in `app.config.ts`:

```ts
provideNotifications({ max: 3, durations: { error: null } });
```

## Startup errors

If the app fails to start, toasts can't show. A fixed message in `index.html` is shown instead.
