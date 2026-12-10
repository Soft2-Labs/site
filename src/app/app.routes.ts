import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { K2ools } from './pages/k2ools';
import { NotFound } from './pages/not-found';
import { Soft2Agent } from './pages/soft2agent';

// Each page's title and description feed the search and link-preview tags (see seo.ts).
// A new page also needs its URL in public/sitemap.xml.
export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Soft2Labs: AI agents that learn your work',
    data: {
      description:
        'Soft2Labs builds one agent foundation that experts teach through conversation, and turns what it learns into focused AI products for whole industries.',
    },
  },
  {
    path: 'soft2agent',
    component: Soft2Agent,
    title: 'Soft2Agent: conversational skill development for enterprise AI agents',
    data: {
      description:
        'Soft2Agent lets you teach an enterprise AI agent a new skill by describing it: role-aware, secure by design, any model. Coming soon from Soft2Labs.',
    },
  },
  {
    path: 'k2ools',
    component: K2ools,
    title: 'k2ools: open-source Kubernetes tools by Soft2Labs',
    data: {
      description:
        'k2ools are free, open-source command-line tools for Kubernetes from Soft2Labs, starting with unklog for debugging pods.',
    },
  },
  // Prerendered to 404.html, which GitHub Pages serves for any unknown address.
  { path: '404', component: NotFound, title: 'Page not found · Soft2Labs', data: { indexed: false } },
  { path: '**', component: NotFound, title: 'Page not found · Soft2Labs', data: { indexed: false } },
];
