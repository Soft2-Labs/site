import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { github, unklog } from './links';
import { Mark } from './mark';
import { Seo } from './seo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Mark],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly github = github;
  protected readonly unklog = unklog;
  protected readonly year = new Date().getFullYear();

  constructor() {
    inject(Seo);
  }
}
