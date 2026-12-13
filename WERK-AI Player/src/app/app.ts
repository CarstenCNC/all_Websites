import { Location } from '@angular/common';
import { Component, computed, DOCUMENT, effect, inject } from '@angular/core';
import { provideClientHydration, withNoIncrementalHydration } from '@angular/platform-browser';
import { NavigationEnd, provideRouter, Route, Router, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { Shell } from './shell';
import { languages, path, RouteKey, slugs } from './navigation';

function languageRoutes(language: (typeof languages)[number]): Route[] {
  return [
    ...Object.entries(slugs[language]).map(([key, slug]): Route => ({
      path: slug, pathMatch: 'full', data: { language, key },
      loadComponent: key === 'home' ? () => import('./home').then(module => module.Home)
        : key === 'inquiry' ? () => import('./inquiry').then(module => module.Inquiry)
        : key === 'business' ? () => import('./terms').then(module => module.BusinessTerms)
        : () => import('./interior').then(module => module.Interior)
    })),
    {
      path: '**', data: { language, key: 'notFound' },
      loadComponent: () => import('./interior').then(module => module.Interior)
    }
  ];
}

const routes: Route[] = [
  { path: '', pathMatch: 'full', redirectTo: 'de' },
  ...languages.map(language => ({ path: language, children: languageRoutes(language) })),
  {
    path: '**', data: { language: 'de', key: 'notFound' },
    loadComponent: () => import('./interior').then(module => module.Interior)
  }
];

@Component({
  selector: 'werk-app',
  imports: [RouterOutlet, Shell],
  template: `
    <werk-shell [language]="language()" [page]="page()">
      <router-outlet />
    </werk-shell>
  `
})
export class App {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly location = inject(Location);
  private readonly url = toSignal(this.router.events.pipe(
    filter(event => event instanceof NavigationEnd),
    map(event => event.urlAfterRedirects)
  ), { initialValue: this.location.path(true) || this.router.url });

  readonly language = computed(() => /^\/en(?:\/|[?#]|$)/.test(this.url()) ? 'en' : 'de');
  readonly page = computed(() => {
    const clean = this.url().split(/[?#]/)[0].replace(/\/?$/, '/');
    if (clean === '/') return 'home';
    return (Object.keys(slugs[this.language()]) as RouteKey[]).find(key => path(this.language(), key) === clean)
      ?? 'notFound';
  });

  constructor() {
    effect(() => {
      const language = this.language();
      if (this.document.documentElement.lang !== language) {
        this.document.documentElement.lang = language;
      }
    });
  }
}

export const appConfig = { providers: [provideRouter(routes), provideClientHydration(withNoIncrementalHydration())] };
