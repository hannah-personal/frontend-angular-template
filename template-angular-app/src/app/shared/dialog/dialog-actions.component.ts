import { ChangeDetectionStrategy, Component } from '@angular/core';

// Footer row for a dialog's buttons to keep consistent styles
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-dialog-actions',
  template: '<ng-content />',
  styles: `
    // Sticks to the bottom of the scrolling body; the negative margins cover the content padding
    :host {
      background: var(--color-surface);
      border-top: 1px solid var(--color-border);
      bottom: 0;
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
      justify-content: flex-end;
      margin: var(--space-5) calc(-1 * var(--space-5)) calc(-1 * var(--space-5));
      padding: var(--space-3) var(--space-5);
      position: sticky;
    }
  `,
})
export class DialogActionsComponent {}
