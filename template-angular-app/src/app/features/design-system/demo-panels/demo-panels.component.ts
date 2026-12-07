import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  contentChild,
  inject,
  TemplateRef,
} from '@angular/core';

import { DesignSystemState } from '../design-system-state';

type Scheme = 'light' | 'dark';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-demo-panels',
  imports: [NgTemplateOutlet],
  templateUrl: 'demo-panels.component.html',
  styleUrl: 'demo-panels.component.scss',
})
export class DemoPanelsComponent {
  protected readonly state = inject(DesignSystemState);
  protected readonly content = contentChild.required(TemplateRef);
  protected readonly schemes: Scheme[] = ['light', 'dark'];
}
