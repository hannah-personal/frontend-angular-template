import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { BUILD_INFO } from '../../build-info/build-info.generated';
import { LanguageService } from '../../i18n/language.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe],
  selector: 'app-footer',
  styleUrl: 'footer.component.scss',
  templateUrl: 'footer.component.html',
})
export class FooterComponent {
  private readonly locale = inject(LanguageService).language;

  // Which build is running, for bug reports and debugging - should get updated with a session hash
  protected readonly build = computed(() => ({
    version: BUILD_INFO.version,
    commit: BUILD_INFO.commit,
    builtAt: new Intl.DateTimeFormat(this.locale(), {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(BUILD_INFO.builtAt)),
  }));
}
