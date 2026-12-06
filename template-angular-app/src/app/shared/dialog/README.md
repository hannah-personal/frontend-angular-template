# Dialogs

Dialogs are opened with `DialogService` and rendered in one place in `App`, each as a native modal `<dialog>`. The browser handles focus trapping, Escape and stacking, so a confirm opened on top of another dialog sits above it.

## Opening one

```ts
const ref = dialogs.open<Item>(EditItemComponent, {
  titleKey: 'pages.items.editTitle',
  inputs: { item },
});
const saved = await ref.closed; // the result, or undefined if it was dismissed
```

The content is a component (with `inputs`) or a `TemplateRef`, which receives the ref as `let-ref`. Every dialog gets a title and a close button; the rest is up to the content.

Pass `size` to pick a width: `sm` (32rem), `md` (default, 48rem), `lg` (64rem) or `xl` (80rem). On smaller screens every size shrinks to fit. The title bar and `<app-dialog-actions>` stay in place and only the content between them scrolls.

Pass `dismissible: false` to stop Escape, the backdrop and the close button from closing it, when the user has to pick an action.

Open dialogs close when the route changes.

## Closing

Every way of closing goes through the dialog's `DialogRef`, so the right one always closes:

- The content component calls `inject(DialogRef).close(result)`.
- The caller keeps the ref from `open()` and calls `ref.close()`.
- `dialogs.closeAll()` closes everything.

## Buttons

Put the buttons inside `<app-dialog-actions>` at the end of the content. It only lays them out, so the content decides how many there are and what they do, e.g. disabling Save until a form is valid.

## Confirm

`ConfirmService.ask()` opens a fixed "Are you sure?" dialog and resolves to `true` only when the user confirms:

```ts
if (await confirm.ask()) deleteItem();
```
