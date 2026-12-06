import { Injectable, signal } from '@angular/core';

@Injectable()
export class StyleDemoState {
  readonly split = signal(false);
}
