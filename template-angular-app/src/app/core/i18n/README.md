# Translations

All user-facing text lives in the JSON files in `src/i18n`, one per language, and is shown with ngx-translate. English is the source language and the fallback for anything missing.

The files are bundled at build time: each language becomes a separate chunk with a content-hashed name, loaded only when that language is used. A deploy changes the name, so browsers and CDNs never serve stale text.

The app starts in the language the user last picked, otherwise the browser's language if we support it, otherwise English. It waits for the translations to load before rendering, so you never see raw keys.

## Using it

In templates, use the translate pipe:

```html
<h1>{{ 'pages.base.heading' | translate }}</h1>
<button [attr.aria-label]="'layout.toggleNavigation' | translate"></button>
```

Route titles are keys too, and are translated automatically.

Keep user-facing text out of TypeScript where you can. If you need to change language from code, use the language service in this folder rather than ngx-translate directly, so the choice is saved and the page language stays in sync.

## Keys

Keys for the header, sidebar and footer go under layout, and page content goes under pages, grouped by page. Toast messages go under notifications and the nouns they mention go under entities; see below. Keep them camelCase and in alphabetical order. Every key in the English file must exist in every other language file.

## Notifications

Toast messages are generic templates with an `{{entity}}` placeholder, such as "{{entity}} created", and the entity is translated separately ("Item"). That keeps the file at one line per action plus one per entity, rather than one per pair. Never join translated fragments together; the translator needs the whole sentence.

Write the templates so they don't depend on the entity's grammar: start with the entity and avoid articles, so they read correctly whatever the noun's gender. When a template still reads badly for one entity, add a specific key and list it in the overrides in `core/notifications/notification-messages.ts`.

## Adding a language

Copy `en.json` to a new file named after the language code, for example `fr.json`, and translate the values without changing the keys. Then add the code to the language list in `language.service.ts`. It shows up in the header's language switcher automatically.

German is included for testing.

## Checks

Lint fails on hard-coded text in templates, including text in attributes like aria-label, title, alt and placeholder. If you add a component input that takes user-facing text, add its name to the list in `eslint-rules/no-hardcoded-text.js`.

`npm run i18n:check` fails if code uses a key that's missing from the English file, or if any other language is missing a key. It warns about unused keys. The same check runs in CI whenever code or translations change.

Neither check can follow keys that are built at runtime, such as `'nav.' + id`. Write keys out in full instead, for example in a small lookup object.

Dates, numbers and plurals aren't localised yet.
