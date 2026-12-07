import { Component, input, signal } from '@angular/core';
import type { Language } from './content';
import { Icon } from './icon';
import { Words } from './words';
import { footer, label, path, primary, RouteKey, site, translate } from './navigation';

@Component({
  selector: 'werk-shell',
  imports: [Icon, Words],
  templateUrl: './shell.html'
})
export class Shell {
  readonly language = input.required<Language>();
  readonly page = input.required<RouteKey>();
  readonly open = signal(false);
  readonly primary = primary;
  readonly footer = footer;
  readonly site = site;

  t(de: string, en: string) { return translate(this.language(), de, en); }
  url(page: RouteKey = 'home') { return path(this.language(), page); }
  name(page: RouteKey) { return label(this.language(), page); }
  alternateUrl() { return path(this.otherLanguage(), this.page()); }
  otherLanguage() { return this.language() === 'de' ? 'en' : 'de'; }
  actionUrl() { return site.release ? this.url('download') : this.url() + '#demo'; }
  actionLabel() {
    return site.release ? this.t('WERK-AI Player herunterladen', 'Download WERK-AI Player')
      : this.t('WERK-AI Player entdecken', 'Explore WERK-AI Player');
  }

  toggleMenu() { this.open.update(current => !current); }

  closeMenu(event: Event) {
    if (!this.open()) return;
    this.open.set(false);
    (event.currentTarget as HTMLElement).querySelector('button')?.focus();
  }
}
