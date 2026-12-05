import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { Observable } from 'rxjs';

import { environment } from '../environments/environment';
import { DiscordMessage } from '../models/discord-message.model';

import moment from 'moment';
import 'moment-timezone';

@Injectable({
  providedIn: 'root',
})
export class CoreService {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          CONSTANTS                          *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  private readonly _COOKIE_KEY: string = 'vj-cookies-accepted';
  private readonly _LANG_COOKIE_KEY: string = 'vj-preferred-language';

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly isCookiesAccepted = computed<boolean>(() =>
    this._isCookiesAccepted(),
  );

  public readonly preferredLanguage = computed<string>(() =>
    this._preferredLanguage(),
  );

  private readonly _http = inject(HttpClient);
  private readonly _translocoService = inject(TranslocoService);

  private readonly _timezone: string = moment.tz.guess();

  private readonly _isCookiesAccepted = signal<boolean>(
    localStorage.getItem(this._COOKIE_KEY) === 'true',
  );

  private readonly _preferredLanguage = signal<string>(
    localStorage.getItem(this._LANG_COOKIE_KEY) ||
      this._translocoService.getDefaultLang(),
  );

  private readonly _today: moment.Moment = moment()
    .tz(this._timezone)
    .startOf('day');

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PUBLIC                            *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public acceptCookies(): void {
    localStorage.setItem(this._COOKIE_KEY, 'true');
    this._isCookiesAccepted.set(true);
  }

  public logToDiscordWebhook(message: DiscordMessage): Observable<void> {
    return this._http.post<void>(environment.discordWebhookUrl, message);
  }

  public setPreferredLanguage(preferredLanguage: string): void {
    localStorage.setItem(this._LANG_COOKIE_KEY, preferredLanguage);
    this._preferredLanguage.set(preferredLanguage);
  }

  /* * * * * * * * * * * * * * * *\
  |*           GETTERS           *|
  \* * * * * * * * * * * * * * * */

  public get birthdayDate(): moment.Moment {
    return this._toLocalDay(environment.birthdayDate);
  }

  public get christmasEndDate(): moment.Moment {
    return this._toLocalDay(environment.christmasEndDate);
  }

  public get christmasStartDate(): moment.Moment {
    return this._toLocalDay(environment.christmasStartDate);
  }

  public get isBirthday(): boolean {
    const birthday = this.birthdayDate;

    return (
      this._today.date() === birthday.date() &&
      this._today.month() === birthday.month()
    );
  }

  public get newYearDate(): moment.Moment {
    return this._toLocalDay(environment.newYearDate);
  }

  public get today(): moment.Moment {
    return this._today;
  }

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PRIVATE                           *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  private _toLocalDay(date: moment.Moment): moment.Moment {
    return date.clone().tz(this._timezone).startOf('day');
  }
}
