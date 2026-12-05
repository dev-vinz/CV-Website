import { Component, computed, inject, Renderer2 } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  provideTranslocoScope,
  TranslocoPipe,
  TranslocoService,
} from '@jsverse/transloco';
import { NgbScrollSpyService } from '@ng-bootstrap/ng-bootstrap';
import { NgxTypedJsModule } from 'ngx-typed-js';
import { AnimateOnScroll } from 'primeng/animateonscroll';

import { SocialComponent } from './components/social/social.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  providers: [provideTranslocoScope({ scope: 'home', alias: 'h' })],
  imports: [AnimateOnScroll, NgxTypedJsModule, SocialComponent, TranslocoPipe],
})
export class HomeComponent {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly typedStrings = computed<string[]>(() => this._typedStrings());

  private readonly _renderer = inject(Renderer2);
  private readonly _scrollSpy = inject(NgbScrollSpyService);
  private readonly _translocoService = inject(TranslocoService);

  private readonly _typedStrings = toSignal(
    this._translocoService.selectTranslate<string[]>(
      ['software-engineer', 'full-stack-developer', 'freelance-developer'],
      {},
      'home',
    ),
    { initialValue: [''] },
  );

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PUBLIC                            *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public downloadResume(): void {
    const activeLang = this._translocoService.getActiveLang();
    const link: HTMLElement = this._renderer.createElement('a');

    link.setAttribute('type', 'hidden');
    link.setAttribute('target', '_blank');
    link.setAttribute('href', `cv/${activeLang}.pdf`);
    link.setAttribute('download', 'Vincent_Jeannin.pdf');

    link.click();
    link.remove();
  }

  public scrollToAbout(): void {
    this._scrollSpy.scrollTo('about');
  }
}
