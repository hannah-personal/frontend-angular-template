# Tables

`<app-table>` shows a list of objects as a native `<table>`. Sorting, searching and paging all happen in the browser on the rows you pass, so it suits lists that load in one go. There's a working example at `/design-system/data`.

## Showing data

```html
<app-table
  [label]="'pages.members.tableLabel' | translate"
  [rows]="members()"
  [columns]="columns"
  [trackBy]="trackMember"
/>
```

```ts
protected readonly trackMember = (member: Member) => member.id;
protected readonly columns: TableColumn<Member>[] = [
  { key: 'name', type: 'avatar', headerKey: 'pages.members.columns.name', sortable: true },
  { key: 'email', headerKey: 'pages.members.columns.email' },
  { key: 'joined', type: 'date', headerKey: 'pages.members.columns.joined', sortable: true },
];
```

The columns pick which fields of the row show, in that order. `key` must be a field of the row type, so a typo fails to compile. `headerKey` is a translation key for the heading. `label` names the table for screen readers.

`trackBy` keeps rows in place when the data is replaced; without it rows are matched by object identity.

## Column types

| `type`           | Shows                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| `text` (default) | The field as it is                                                                               |
| `number`         | Formatted for the current language and right-aligned; `format` takes `Intl.NumberFormat` options |
| `date`           | An ISO date such as `2026-12-06`, formatted for the current language                             |
| `avatar`         | An avatar followed by the name                                                                   |
| `icon`           | The icon returned by `icon: (row) => …`, or nothing                                              |
| `chip`           | The chip returned by `chip: (row) => …`, or nothing                                              |
| `actions`        | A button per action, inline                                                                      |
| `menu`           | The same actions behind a ⋯ button                                                               |

Icons and chips are worked out per row, so their text goes in a lookup object of full keys:

```ts
const STATUS_CHIPS: Record<Status, TableChip> = {
  active: { labelKey: 'pages.members.status.active', variant: 'success' },
  invited: { labelKey: 'pages.members.status.invited', variant: 'info' },
};

{ key: 'status', type: 'chip', headerKey: '…', chip: (member) => STATUS_CHIPS[member.status] }
```

An icon needs a `labelKey` saying what it means. `variant` colours it with the chip colours, and `filled: true` puts it on a filled circle of that colour, since the icons are outlines.

Every column also takes:

- `sortable` to sort by it, and `sortValue: (row) => …` when it should sort by something other than its field.
- `hidden` to leave it out without deleting it.
- `align`: `start`, `center` or `end`. Numbers default to `end`.
- `width`: any CSS length, such as `12rem` or `20%`. Text in the column wraps to stay within it. Columns without a width size to their content.

## Custom cells

For anything the types don't cover, give a column's `key` a template:

```html
<app-table [rows]="members()" [columns]="columns" ...>
  <ng-template appTableCell="email" [appTableCellOf]="members()" let-member>
    <a [href]="'mailto:' + member.email">{{ member.email }}</a>
  </ng-template>
</app-table>
```

`appTableCellOf` only types `member`; pass the same rows as the table. Links and buttons in a custom cell stay clickable when the rows are links.

## Actions

Action columns take a list of actions. Clicking one emits `(action)` with the action's `id` and the row:

```ts
{
  key: 'actions',
  type: 'menu', // or 'actions' for inline buttons
  headerKey: 'pages.members.columns.actions',
  align: 'end',
  actions: [
    { id: 'suspend', labelKey: '…', icon: 'ban', hidden: (member) => member.suspended },
    { id: 'delete', labelKey: '…', icon: 'trash' },
  ],
}
```

```html
<app-table ... (action)="onAction($event)" />
```

Inline, an action with an `icon` is an icon-only button with a tooltip; without one it's a text button, and `variant` picks the button style. In a menu, the icon sits beside the text. `hidden` leaves an action out for some rows, and a menu with nothing left in it doesn't show.

Pass `rowLabel` so screen readers hear which row a button is for, as in "Delete Ada Lovelace":

```html
<app-table ... [rowLabel]="memberName" />
```

## Sorting

Clicking a sortable heading sorts ascending, then descending, then not at all. Numbers sort as numbers, text in the current language's order, and empty values always go last. `[(sort)]` reads or sets it, e.g. `{ key: 'name', direction: 'asc' }`.

## Paging

`[pageSize]` turns on paging. The footer has a rows-per-page dropdown, the range ("1–10 of 42") and first, previous, next and last buttons.

- `pageSizes` sets the dropdown's choices, by default `[10, 20, 50, 100]`. Pass `[]` to hide it.
- `[(pageSize)]` and `[(page)]` read or set them, e.g. to remember the user's choice.

Sorting or searching goes back to page 1.

## Searching

`filterable` shows a search field. It searches when the field loses focus or Enter is pressed, not while typing, and emptying the field shows every row straight away.

A row matches when every word typed is found in one of its visible columns, in any order, ignoring case and accents. Words of three or more letters also match loosely, so "lvlc" finds "Lovelace". Cells are searched as shown and by their raw value, so "2024" finds a formatted date, and chips and icons by their label. `[(filter)]` reads or sets the text.

## Choosing columns

`columnPicker` adds a Columns menu where users hide and show columns. It only lists the columns the page shows, so users can narrow the table but not add to it. Action columns always stay, and the last column can't be hidden. Hiding the sorted column clears the sort.

`[(hiddenColumns)]` holds the keys of the hidden columns, for saving the choice.

## Rows as links

`rowLink` makes each row a link, so clicking anywhere on it opens the item, and middle-click and the keyboard work as for any link:

```ts
protected readonly memberLink = (member: Member) => `/members/${member.id}`;
```

The link sits in the first column that isn't actions. Buttons, menus and custom cells stay clickable above it.

## Loading and scrolling

- `loading` shows a spinner in place of the rows and hides the footer.
- `maxHeight` (any CSS length) makes the rows scroll inside the table, with the header kept in view.

Wide tables scroll sideways on small screens instead of squashing their columns.
