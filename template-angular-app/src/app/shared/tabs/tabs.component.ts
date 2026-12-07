import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  ElementRef,
  forwardRef,
  inject,
  input,
  model,
  viewChildren,
} from '@angular/core';

let nextId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-tab',
  template: '<ng-content />',
  styles: `
    :host([hidden]) {
      display: none;
    }
  `,
  host: {
    role: 'tabpanel',
    tabindex: '0',
    '[id]': 'tabs.panelId(index())',
    '[attr.aria-labelledby]': 'tabs.tabId(index())',
    '[hidden]': '!active()',
  },
})
export class TabComponent {
  readonly heading = input.required<string>();

  protected readonly tabs = inject(forwardRef(() => TabsComponent));
  protected readonly index = computed(() => this.tabs.items().indexOf(this));
  protected readonly active = computed(() => this.index() === this.tabs.selected());
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-tabs',
  templateUrl: 'tabs.component.html',
  styleUrl: 'tabs.component.scss',
})
export class TabsComponent {
  readonly label = input<string>();
  readonly selected = model(0);

  readonly items = contentChildren(TabComponent);
  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('tab');
  private readonly id = `tabs-${nextId++}`;

  tabId(index: number): string {
    return `${this.id}-tab-${index}`;
  }

  panelId(index: number): string {
    return `${this.id}-panel-${index}`;
  }

  protected onKeydown(event: KeyboardEvent): void {
    const count = this.items().length;
    const current = this.selected();
    const target = {
      ArrowRight: (current + 1) % count,
      ArrowLeft: (current - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    this.selected.set(target);
    this.buttons()[target]?.nativeElement.focus();
  }
}
