import { Injectable, signal } from '@angular/core';

@Injectable()
export class DesignSystemState {
  readonly split = signal(false);
}
