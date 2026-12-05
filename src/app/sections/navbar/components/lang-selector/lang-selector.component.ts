import { Component, computed, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';

import { Language } from '../../../../models/language.model';
import { CoreService } from '../../../../services/core.service';

@Component({
  selector: 'app-lang-selector',
  templateUrl: './lang-selector.component.html',
  styleUrl: './lang-selector.component.scss',
})
export class LangSelectorComponent implements OnInit {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          CONSTANTS                          *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  private readonly LANGUAGES: Language[] = [
    { code: 'fr', name: 'Français' },
    { code: 'en', name: 'English' },
    { code: 'de', name: 'Deutsch' },
  ];

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly languages = computed<Language[]>(() =>
    this.LANGUAGES.filter((lang) =>
      this._translocoService
        .getAvailableLangs()
        .map((l) => l.toString())
        .includes(lang.code),
    ),
  );

  public readonly isMany = computed<boolean>(() => this.languages().length > 1);

  public readonly activeLang = computed<string>(
    () =>
      this.languages().find((lang) => lang.code === this._activeLangCode())
        ?.name || '',
  );

  public readonly iconUrl = computed<string>(() =>
    this.buildIconUrl(this._activeLangCode()),
  );

  private readonly _coreService = inject(CoreService);
  private readonly _translocoService = inject(TranslocoService);

  private readonly _activeLangCode = toSignal(
    this._translocoService.langChanges$,
    { initialValue: this._translocoService.getActiveLang() },
  );

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                        CONSTRUCTORS                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public ngOnInit(): void {
    this._translocoService.setActiveLang(this._coreService.preferredLanguage());
  }

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PUBLIC                            *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public buildIconUrl(lang: string): string {
    return `images/countries/${lang}.webp`;
  }

  public changeLang(lang: string): void {
    this._coreService.setPreferredLanguage(lang);
    this._translocoService.setActiveLang(lang);
  }
}
