import { Component, inject, linkedSignal } from '@angular/core';
import { provideTranslocoScope, TranslocoPipe } from '@jsverse/transloco';

import { CoreService } from '../../services/core.service';

@Component({
  selector: 'app-cookies',
  templateUrl: './cookies.component.html',
  styleUrl: './cookies.component.scss',
  providers: [provideTranslocoScope({ scope: 'cookies', alias: 'co' })],
  imports: [TranslocoPipe],
})
export class CookiesComponent {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly isAccepted = linkedSignal<boolean>(() =>
    this._coreService.isCookiesAccepted(),
  );

  private readonly _coreService = inject(CoreService);

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PUBLIC                            *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public acceptCookies(): void {
    this.isAccepted.set(true);

    // Delay to show the animation
    setTimeout(() => {
      this._coreService.acceptCookies();
    }, 1000);
  }
}
