import { Component, computed, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgIcon } from '@ng-icons/core';

import { Project } from '../../../../models/project.model';

@Component({
  selector: 'app-project-modal',
  templateUrl: './project-modal.component.html',
  styleUrl: './project-modal.component.scss',
  imports: [NgIcon, TranslocoPipe],
})
export class ProjectModalComponent {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly modal = inject(NgbActiveModal);

  public readonly project = signal<Project>({
    title: '',
    description: '',
    technicalStack: '',
  });

  public readonly imageUrl = computed<string>(
    () =>
      `images/projects/${this.project().title.replace(/ /g, '-').toLowerCase()}.webp`,
  );
}
