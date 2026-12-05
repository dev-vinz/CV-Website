import { Component, input } from '@angular/core';
import { NgIcon } from '@ng-icons/core';

@Component({
  selector: 'app-timeline-card',
  templateUrl: './timeline-card.component.html',
  styleUrl: './timeline-card.component.scss',
  imports: [NgIcon],
})
export class TimelineCardComponent {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly company = input<string>();

  public readonly companyUrl = input<string>();

  public readonly description = input.required<string>();

  public readonly icon = input<string>('faSolidGraduationCap');

  public readonly location = input.required<string>();

  public readonly title = input.required<string>();

  public readonly year = input.required<string>();
}
