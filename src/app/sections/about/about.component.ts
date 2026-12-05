import { Component, inject, signal } from '@angular/core';
import { provideTranslocoScope, TranslocoPipe } from '@jsverse/transloco';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';
import { NgIcon } from '@ng-icons/core';
import { AnimateOnScroll } from 'primeng/animateonscroll';

import { CoreService } from '../../services/core.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  providers: [provideTranslocoScope({ scope: 'about', alias: 'a' })],
  imports: [AnimateOnScroll, NgbCollapse, NgIcon, TranslocoPipe],
})
export class AboutComponent {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly isCollapsed = signal<boolean>(true);

  private readonly _coreService = inject(CoreService);

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PUBLIC                            *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public toggleMore(): void {
    this.isCollapsed.update((isCollapsed) => !isCollapsed);
  }

  /* * * * * * * * * * * * * * * *\
  |*           GETTERS           *|
  \* * * * * * * * * * * * * * * */

  public get birthdayDate(): string {
    return this._coreService.birthdayDate.format('DD.MM.YYYY');
  }

  public get currentAge(): number {
    return this._coreService.today.diff(
      this._coreService.birthdayDate,
      'years',
    );
  }

  public get isBirthday(): boolean {
    return this._coreService.isBirthday;
  }
}
