import {
  Component,
  computed,
  DOCUMENT,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { fromEvent, map } from 'rxjs';

import { BirthdayBallonsComponent } from './components/birthday-ballons/birthday-ballons.component';
import { CookiesComponent } from './components/cookies/cookies.component';
import { FireworksComponent } from './components/fireworks/fireworks.component';
import { SnowflakesComponent } from './components/snowflakes/snowflakes.component';
import { AboutComponent } from './sections/about/about.component';
import { ContactComponent } from './sections/contact/contact.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { FooterComponent } from './sections/footer/footer.component';
import { HomeComponent } from './sections/home/home.component';
import { NavbarComponent } from './sections/navbar/navbar.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { TrainingComponent } from './sections/training/training.component';
import { CoreService } from './services/core.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [
    AboutComponent,
    BirthdayBallonsComponent,
    ContactComponent,
    CookiesComponent,
    ExperienceComponent,
    FireworksComponent,
    FooterComponent,
    HomeComponent,
    NavbarComponent,
    ProjectsComponent,
    SnowflakesComponent,
    TrainingComponent,
  ],
})
export class AppComponent implements OnInit {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly isCookiesAccepted = computed<boolean>(() =>
    this._coreService.isCookiesAccepted(),
  );

  public readonly mobileMenuOpened = signal<boolean>(false);

  private readonly _coreService = inject(CoreService);
  private readonly _document = inject(DOCUMENT);

  private readonly _darkModeQuery = window.matchMedia(
    '(prefers-color-scheme: dark)',
  );

  private readonly _isDarkMode = toSignal(
    fromEvent<MediaQueryListEvent>(this._darkModeQuery, 'change').pipe(
      map((event) => event.matches),
    ),
    { initialValue: this._darkModeQuery.matches },
  );

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                        CONSTRUCTORS                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  constructor() {
    effect(() => {
      this._document
        .querySelector('#favicon')
        ?.setAttribute(
          'href',
          this._isDarkMode() ? 'darkicon.ico' : 'lighticon.ico',
        );
    });
  }

  public ngOnInit(): void {
    window.scrollTo(0, 0);
  }

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PUBLIC                            *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  /* * * * * * * * * * * * * * * *\
  |*           GETTERS           *|
  \* * * * * * * * * * * * * * * */

  public get isBirthday(): boolean {
    return this._coreService.isBirthday;
  }

  public get isChristmas(): boolean {
    return this._coreService.today.isBetween(
      this._coreService.christmasStartDate,
      this._coreService.christmasEndDate,
      'day',
      '[]',
    );
  }

  public get isNewYear(): boolean {
    return this._coreService.today.isSame(this._coreService.newYearDate, 'day');
  }
}
