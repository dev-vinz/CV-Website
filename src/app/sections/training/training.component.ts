import { Component } from '@angular/core';
import { provideTranslocoScope, TranslocoPipe } from '@jsverse/transloco';
import { AnimateOnScroll } from 'primeng/animateonscroll';
import { TimelineCardComponent } from '../../components/timeline-card/timeline-card.component';

@Component({
  selector: 'app-training',
  templateUrl: './training.component.html',
  styleUrl: './training.component.scss',
  providers: [provideTranslocoScope({ scope: 'training', alias: 't' })],
  imports: [AnimateOnScroll, TimelineCardComponent, TranslocoPipe],
})
export class TrainingComponent {}
