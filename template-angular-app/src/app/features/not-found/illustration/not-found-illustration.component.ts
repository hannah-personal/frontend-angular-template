import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-not-found-illustration',
  styleUrl: 'not-found-illustration.component.scss',
  templateUrl: 'not-found-illustration.component.html',
})
export class NotFoundIllustrationComponent {}
