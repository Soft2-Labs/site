import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <main class="missing">
      <p class="eyebrow">404</p>
      <h1>This page doesn’t exist.</h1>
      <p class="lead">It may have moved, or the address has a typo.</p>
      <div class="actions"><a routerLink="/" class="button primary">Go to the home page</a></div>
    </main>
  `,
  styles: `.missing { padding: 96px 0; }`,
})
export class NotFound {}
