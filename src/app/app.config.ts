import { provideHttpClient, withXhr } from '@angular/common/http';
import {
  ApplicationConfig,
  isDevMode,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideTransloco } from '@jsverse/transloco';
import { provideIcons } from '@ng-icons/core';
import {
  faBrandDiscord,
  faBrandGithub,
  faBrandInstagram,
  faBrandLinkedinIn,
} from '@ng-icons/font-awesome/brands';
import {
  faSolidAddressCard,
  faSolidArrowUpRightFromSquare,
  faSolidBarsStaggered,
  faSolidBinoculars,
  faSolidBrain,
  faSolidBriefcase,
  faSolidBuilding,
  faSolidBullseye,
  faSolidCakeCandles,
  faSolidFlag,
  faSolidGraduationCap,
  faSolidHandshake,
  faSolidHouseChimney,
  faSolidLaptopCode,
  faSolidMapPin,
  faSolidMotorcycle,
  faSolidMountain,
  faSolidMusic,
  faSolidPersonSnowboarding,
  faSolidPersonSwimming,
  faSolidUserSecret,
  faSolidUsersRays,
  faSolidX,
} from '@ng-icons/font-awesome/solid';

import { TranslocoHttpLoader } from './transloco-loader';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideHttpClient(withXhr()),
    provideTransloco({
      config: {
        availableLangs: ['en', 'fr'],
        defaultLang: 'fr',
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader,
    }),
    provideIcons({
      faBrandDiscord,
      faBrandGithub,
      faBrandInstagram,
      faBrandLinkedinIn,
      faSolidAddressCard,
      faSolidArrowUpRightFromSquare,
      faSolidBarsStaggered,
      faSolidBinoculars,
      faSolidBrain,
      faSolidBriefcase,
      faSolidBuilding,
      faSolidBullseye,
      faSolidCakeCandles,
      faSolidFlag,
      faSolidGraduationCap,
      faSolidHandshake,
      faSolidHouseChimney,
      faSolidLaptopCode,
      faSolidMapPin,
      faSolidMotorcycle,
      faSolidMountain,
      faSolidMusic,
      faSolidPersonSnowboarding,
      faSolidPersonSwimming,
      faSolidUserSecret,
      faSolidUsersRays,
      faSolidX,
    }),
  ],
};
