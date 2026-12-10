import { Component } from '@angular/core';

/** The umbrella mark: agent (circle, accent), skills (block), users (arch), verticals (columns). */
@Component({
  selector: 'app-mark',
  template: `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="9" cy="9" r="5.6" class="agent" />
        <rect x="17.6" y="3.4" width="10.9" height="10.9" rx="2.2" />
        <path d="M3.4 28.6 L3.4 23 A5.6 5.6 0 0 1 14.6 23 L14.6 28.6 Z" />
        <path d="M18.2 18 V28.4 M23 18 V28.4 M27.8 18 V28.4" stroke-width="2.6" />
      </g>
    </svg>
  `,
  styles: `
    :host { display: inline-flex; width: 26px; height: 26px; }
    svg { width: 100%; height: 100%; }
    .agent { stroke: var(--mark-agent, var(--accent)); }
  `,
})
export class Mark {}
