import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  imports: [TranslocoPipe],
})
export class FooterComponent {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          CONSTANTS                          *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  private readonly NB_BUBBLES: number = 32;
  private readonly START_YEAR: number = 2023;

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly bubbles: string[] = Array.from(
    { length: this.NB_BUBBLES },
    () => `
      --size: ${this._random(2, 2)}rem;
      --distance: ${this._random(4, 4)}rem;
      --position: ${this._random(-2, 100)}%;
      --time: ${this._random(2, 2)}s;
      --delay: ${-this._random(2, 2)}s;
    `,
  );

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PUBLIC                            *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  /* * * * * * * * * * * * * * * *\
  |*           GETTERS           *|
  \* * * * * * * * * * * * * * * */

  public get copyright(): string {
    const currentYear = new Date().getFullYear();

    if (currentYear === this.START_YEAR) {
      return `${this.START_YEAR}`;
    }

    return `${this.START_YEAR}-${currentYear}`;
  }

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PRIVATE                           *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  private _random(min: number, range: number): number {
    return min + Math.random() * range;
  }
}
