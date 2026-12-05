import {
  AfterContentInit,
  Component,
  computed,
  DOCUMENT,
  effect,
  inject,
  output,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { provideTranslocoScope, TranslocoPipe } from '@jsverse/transloco';
import { NgbScrollSpyService } from '@ng-bootstrap/ng-bootstrap';
import { NgIcon } from '@ng-icons/core';

import { LangSelectorComponent } from './components/lang-selector/lang-selector.component';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  providers: [provideTranslocoScope({ scope: 'navbar', alias: 'n' })],
  host: {
    '(window:resize)': 'onResize()',
    '(window:scroll)': 'onScroll()',
  },
  imports: [LangSelectorComponent, NgIcon, TranslocoPipe],
})
export class NavbarComponent implements AfterContentInit {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          CONSTANTS                          *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  private readonly HEIGHT_OFFSET: number = 150;
  private readonly MOBILE_MAX_WIDTH: number = 767;

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly mobileMenuOpened = output<boolean>();

  public readonly isMenuOpen = signal<boolean>(false);

  public readonly isScrolled = signal<boolean>(false);

  public readonly menuIcon = computed<string>(() =>
    this.isMenuOpen() ? 'faSolidX' : 'faSolidBarsStaggered',
  );

  private readonly _document = inject(DOCUMENT);
  private readonly _scrollSpy = inject(NgbScrollSpyService, { skipSelf: true });

  private readonly _activeFragment = toSignal(this._scrollSpy.active$, {
    initialValue: '',
  });

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                        CONSTRUCTORS                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  constructor() {
    effect(() => {
      this._document.body.style.overflow = this.isMenuOpen()
        ? 'hidden'
        : 'auto';
    });
  }

  public ngAfterContentInit(): void {
    this._scrollSpy.start({
      fragments: [
        'home',
        'about',
        'experience',
        'projects',
        'training',
        'contact',
      ],
    });
  }

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PUBLIC                            *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public isActive(fragment: string): boolean {
    return this._activeFragment() === fragment;
  }

  public scrollTo(fragment: string): void {
    this._scrollSpy.scrollTo(fragment);

    if (this.isMenuOpen()) {
      this.toggleMenu();
    }
  }

  public toggleMenu(): void {
    this.isMenuOpen.update((isMenuOpen) => !isMenuOpen);
    this.mobileMenuOpened.emit(this.isMenuOpen());
  }

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          LISTENERS                          *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  protected onResize(): void {
    if (window.innerWidth > this.MOBILE_MAX_WIDTH && this.isMenuOpen()) {
      this.toggleMenu();
    }
  }

  protected onScroll(): void {
    this.isScrolled.set(window.scrollY > this.HEIGHT_OFFSET);
  }
}
