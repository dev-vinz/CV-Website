import { Component } from '@angular/core';
import { provideTranslocoScope, TranslocoPipe } from '@jsverse/transloco';
import { AnimateOnScroll } from 'primeng/animateonscroll';

import { TimelineCardComponent } from '../../components/timeline-card/timeline-card.component';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  providers: [provideTranslocoScope({ scope: 'experience', alias: 'e' })],
  imports: [AnimateOnScroll, TimelineCardComponent, TranslocoPipe],
})
export class ExperienceComponent {}
