import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-footer',
  styleUrl: 'footer.component.scss',
  templateUrl: 'footer.component.html',
})
export class FooterComponent {}
