import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { labModules, type LabModule } from '../shared/labModules.data';

import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faBlog, faCircleLeft, faCircleRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterOutlet, FaIconComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly faGithub = faGithub;
  protected readonly faLinkedin = faLinkedin;
  protected readonly faBlog = faBlog;
  protected readonly faCircleRight = faCircleRight;
  protected readonly faCircleLeft = faCircleLeft;

  modules = signal(labModules)
  activeIndex = signal((labModules.length - 1) / 2);

  currentModule(index: number) {
    this.activeIndex.set(index)
  }

  prevModule() {
    this.activeIndex.update(
      (current) => (current > 0 ? current - 1 : 0)
    )
  }

  nextModule() {
    this.activeIndex.update(
      (current) => (current <= this.modules().length - 1 ? current + 1 : current)
    )
  }
}
