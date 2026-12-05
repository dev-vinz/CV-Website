import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';

import { Fireworks } from 'fireworks-js';

@Component({
  selector: 'app-fireworks',
  templateUrl: './fireworks.component.html',
  styleUrl: './fireworks.component.scss',
})
export class FireworksComponent {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  private readonly _destroyRef = inject(DestroyRef);

  private readonly _fireworksContainer =
    viewChild.required<ElementRef<HTMLDivElement>>('fireworks');

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                        CONSTRUCTORS                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  constructor() {
    afterNextRender(() => {
      const fireworks = new Fireworks(
        this._fireworksContainer().nativeElement,
        {
          autoresize: true,
          hue: {
            min: 0,
            max: 360,
          },
          acceleration: 1.02,
          brightness: {
            min: 50,
            max: 80,
          },
          decay: {
            min: 0.015,
            max: 0.03,
          },
          delay: {
            min: 30,
            max: 60,
          },
          explosion: 5,
          flickering: 50,
          intensity: 10,
          friction: 0.97,
          gravity: 1.5,
          opacity: 0.5,
          particles: 200,
          traceLength: 3,
          traceSpeed: 10,
          rocketsPoint: {
            min: 40,
            max: 60,
          },
          lineWidth: {
            explosion: {
              min: 1,
              max: 4,
            },
            trace: {
              min: 0.1,
              max: 1,
            },
          },
          lineStyle: 'square',
        },
      );

      fireworks.start();

      this._destroyRef.onDestroy(() => fireworks.stop());
    });
  }
}
