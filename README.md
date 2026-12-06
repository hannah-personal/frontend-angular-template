# Angular Frontend Template

A starter Angular app with an app shell, light/dark theming, design tokens, a small set of shared components and a lint/format/CI setup.

## Getting started

Requires Node 24 and NPM 12.

```bash
cd template-angular-app
npm install
npm start          # http://localhost:4200
```

| Script                 | What it does                                 |
| ---------------------- | -------------------------------------------- |
| `npm start`            | Dev server with reload                       |
| `npm run build`        | Production build to `dist/`                  |
| `npm test`             | Unit tests (Vitest)                          |
| `npm run lint`         | ESLint (TS + templates) and Stylelint (SCSS) |
| `npm run lint:fix`     | Same, with auto-fix                          |
| `npm run format`       | Format everything with Prettier              |
| `npm run format:check` | Check formatting only (used by CI)           |

## Project structure

```text
template-angular-app/
├── public/
│   └── theme-init.js        Applies the saved theme before first paint
└── src/
    ├── index.html
    ├── styles.scss           Global reset and base styles
    ├── styles/               SCSS partials (one include path: src/styles)
    │   ├── _breakpoints.scss
    │   ├── _theming_tokens.scss
    │   └── themes/
    └── app/
        ├── app.routes.ts     Routes (inside and outside the shell)
        ├── core/             App-wide singletons: layout shell, theme service
        ├── shared/           Reusable components: accordion, avatar, banner, breadcrumbs, button, button group, calendar, card, checkbox, chip, date pickers, dialog, form field, icon, input, input group, menu, multi-select, popover helpers, radio, select, spinner, switch, tabs, textarea, time picker, tooltip
        └── features/         Pages: base, style demo, 404
```

- **`core/`** holds things that exist once (the shell, header, sidebar, footer, themeService).
- **`shared/`** holds things used in many places.
- **`features/`** holds pages. Components used by only one page live inside that page's folder.

## Customising

### App name and title

- App name: `<title>` in `src/index.html`.
- Page titles, header, sidebar and footer text, and all other wording: the translation files in `src/i18n/` (`en.json`, plus each other language). Page titles are under `pages.<page>.title`; tabs show `AppName | Page`.
- Favicon: replace `public/favicon.ico`.

### Colours, spacing, type and shape

All design values are CSS custom properties in **`src/styles/_theming_tokens.scss`**.

- Colours use `light-dark(lightValue, darkValue)`, so each token defines both modes on one line.
- Components only use **semantic** tokens (`--color-surface`, `--color-primary`, …), never raw colours. Change a value here and it updates everywhere.
- Every `--color-x` used as a background has a matching `--color-on-x` for text on top of it. Keep the pair readable in both modes.

**Rule:** when you add or change a token, add it to the style demo's Tokens page (`src/app/features/style-demo/tokens`), check it at `/styledemo/tokens` in light, dark and split view, then use it in the app.

### Adding a theme

1. Copy `src/styles/themes/_theme-template.scss` to `themes/_<name>.scss` and rename the selector to `:root[data-theme='<name>']`.
2. Override **every** colour token (anything missing falls back to the default theme).
3. `@use 'themes/<name>';` in `src/styles.scss`.
4. Add `'<name>'` to `THEMES` in `src/app/core/themes/theme.service.ts`.

It then appears in the theme picker on `/styledemo`. Each theme gets light and dark mode automatically.

### Light / dark mode

- Default follows the OS. Users can override it, and the choice is saved in `localStorage`.
- The keys are defined in **both** `ThemeService` and `public/theme-init.js`. Change them in both places.

### Breakpoints

Defined in `src/styles/_breakpoints.scss` (in `em`, for mobile first approach) and used with:

```scss
@use "breakpoints" as *;

.thing {
  @include bp(md) {
    /* md and up */
  }
}
```

The same values are exposed as `--breakpoint-sm` … `--breakpoint-xl` custom properties (in `src/styles.scss`), so TypeScript can read them instead of repeating them. See `matchBreakpoint()` in `src/app/core/layout/shell/shell.component.ts`.

### Layout shell (header, sidebar, footer)

`src/app/core/layout/shell/shell.component.scss` owns the size of each region:

- Sidebar width (expanded / collapsed): `grid-template-columns` on `:host` and `:host(.collapsed)`.
- Header and footer height: `grid-template-rows`.

Each part's own look (background, borders, padding) lives in its component under `core/layout/`.

### Text and translations

All user-facing text lives in `src/i18n/<lang>.json` and is shown with the `translate` pipe (`{{ 'pages.base.heading' | translate }}`). Hard-coded text in templates fails lint, and missing keys fail the _frontend check - translations_ workflow.

See the [translations guide](template-angular-app/src/app/core/i18n/README.md) for how it works, key conventions, adding a language and the checks.

### Pages and routes

Routes are in `src/app/app.routes.ts`:

- Pages **with** the header and sidebar go in the shell's `children`.
- Pages **without** it (404, login, …) go at the top level, next to `404`.

Pages are lazy-loaded (only the shell is eager) and preloaded in the background after the first render.

- A single page uses `loadComponent: () => import('./features/<page>/<page>.component').then((m) => m.<Page>Component)`.
- A feature with sub-routes uses `loadChildren` pointing at `features/<page>/<page>.routes.ts`.

Pages inside the shell should use `:host { display: block; min-height: 100%; }` so they fill the content area; `<main>` is the scroll container.

### Notifications

Toasts are shown through a shared notification service used throughout the project. See the [notifications guide](template-angular-app/src/app/core/notifications/README.md).

### Dialogs

Dialogs and confirms are opened through a shared dialog service. See the [dialogs guide](template-angular-app/src/app/shared/dialog/README.md).

### Adding an icon

Icons come from [Lucide](https://lucide.dev/icons). Only registered icons are bundled.

1. Find the icon on lucide.dev.
2. Import its `Lucide…` class in `src/app/shared/icon/icons.ts` and add it to `ICONS` with a kebab-case name.
3. Use `<app-icon name="your-name" />`.

### Adding a button variant

Add a `:host([data-variant='x'])` block in `src/app/shared/button/button.component.scss` setting `--button-bg`, `--button-fg` and `--button-border`, and add `'x'` to `ButtonVariant` in `button.component.ts`.

## Code style

- **Prettier** formats everything.
- **ESLint** sorts imports alphabetically, enforces Angular conventions (including `OnPush` change detection and template accessibility) and flags hard-coded text in templates.
- **Stylelint** sorts CSS properties alphabetically (custom properties first, in written order).
- Comments only explain rules the code can't make obvious.

## CI

Two workflows run on pull requests and on pushes to `main`:

- **frontend check - ci** (`.github/workflows/ci.yml`): install, lint, format check, tests (skipped until a `*.spec.ts` exists) and build.
- **frontend check - translations** (`.github/workflows/translations.yml`): checks translation keys with `npm run i18n:check`. It always starts, but skips the check when nothing in `src/` or the check script changed, so it can be a required check.

## Branching and merging

These rules are enforced in the repository's GitHub settings, so they aren't visible in the code:

- `main` is protected. Nobody pushes to it directly; every change goes through a pull request from a branch.
- Both checks above must pass before a pull request can be merged.
- Pull requests are squash merged, so each one lands on `main` as a single commit.
