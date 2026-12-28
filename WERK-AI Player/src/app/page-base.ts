import { afterNextRender, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import type { Language } from './content';
import { label, path, RouteKey, translate } from './navigation';

// Prerendered controls must wait for Angular to attach the client listeners.
export function interactionReady() {
  const ready = signal(false);
  afterNextRender(() => ready.set(true));
  return ready.asReadonly();
}

export class PageBase {
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);
  private readonly meta = inject(Meta);
  readonly language = this.route.snapshot.data['language'] as Language;
  readonly key = this.route.snapshot.data['key'] as RouteKey;

  t(de: string, en: string) { return translate(this.language, de, en); }
  url(key: RouteKey = 'home') { return path(this.language, key); }
  name(key: RouteKey) { return label(this.language, key); }

  protected describe(heading: string, description: string) {
    const title = heading + ' | WERK-AI Player';
    this.titleService.setTitle(title);
    for (const [name, content] of Object.entries({
      description, 'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': description
    })) {
      this.meta.updateTag({ name, content });
    }
    for (const [property, content] of Object.entries({
      'og:title': title, 'og:description': description, 'og:type': 'website', 'og:site_name': 'WERK-AI Player',
      'og:locale': this.t('de_DE', 'en_US')
    })) {
      this.meta.updateTag({ property, content });
    }
  }
}
