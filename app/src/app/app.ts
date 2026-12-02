import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { labModules, type LabModule } from '../shared/labModules.data';

import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faBlog } from '@fortawesome/free-solid-svg-icons';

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

}
