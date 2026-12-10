import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

export const origin = 'https://soft2.ai';

/**
 * Per-page search and link-preview tags, from each route's title and data.description.
 * Pages are prerendered, so the tags land in the static HTML that crawlers read.
 */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  constructor() {
    const router = inject(Router);
    router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      let route: ActivatedRouteSnapshot = router.routerState.snapshot.root;
      while (route.firstChild) route = route.firstChild;
      this.update(route);
    });
  }

  private update(route: ActivatedRouteSnapshot): void {
    const title = route.title ?? 'Soft2Labs';
    const description: string = route.data['description'] ?? '';
    const indexed = route.data['indexed'] !== false;
    // GitHub Pages serves every page as a folder, so the address it settles on ends with a slash.
    const path = route.routeConfig?.path;
    const url = `${origin}/${path ? `${path}/` : ''}`;

    if (description) this.meta.updateTag({ name: 'description', content: description });
    else this.meta.removeTag('name="description"');
    this.meta.updateTag({ name: 'robots', content: indexed ? 'index, follow' : 'noindex' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!indexed) {
      canonical?.remove();
      this.meta.removeTag('property="og:url"');
      return;
    }
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = url;
    this.meta.updateTag({ property: 'og:url', content: url });
  }
}
