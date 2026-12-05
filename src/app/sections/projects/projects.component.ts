import { Component } from '@angular/core';
import { provideTranslocoScope, TranslocoPipe } from '@jsverse/transloco';
import { AnimateOnScroll } from 'primeng/animateonscroll';
import { ProjectCardComponent } from './components/project-card/project-card.component';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  providers: [provideTranslocoScope({ scope: 'projects', alias: 'p' })],
  imports: [AnimateOnScroll, ProjectCardComponent, TranslocoPipe],
})
export class ProjectsComponent {}
