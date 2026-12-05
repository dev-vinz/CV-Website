import { Component, computed, inject, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgIcon } from '@ng-icons/core';

import { projectImageUrl } from '../../../../models/project.model';
import { ProjectModalComponent } from '../project-modal/project-modal.component';

@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
  imports: [NgIcon, TranslocoPipe],
})
export class ProjectCardComponent {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly description = input.required<string>();

  public readonly githubUrl = input<string>();

  public readonly projectUrl = input<string>();

  public readonly technicalStack = input.required<string>();

  public readonly title = input.required<string>();

  public readonly imageUrl = computed<string>(() =>
    projectImageUrl(this.title()),
  );

  private readonly _modalService = inject(NgbModal);

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PUBLIC                            *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public openModal(): void {
    const modalRef = this._modalService.open(ProjectModalComponent, {
      centered: true,
    });

    const modal: ProjectModalComponent = modalRef.componentInstance;

    modal.project.set({
      title: this.title(),
      description: this.description(),
      technicalStack: this.technicalStack(),
      githubUrl: this.githubUrl(),
      projectUrl: this.projectUrl(),
    });
  }
}
