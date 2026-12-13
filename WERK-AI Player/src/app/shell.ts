import { Component, ElementRef, inject, input, signal } from '@angular/core';
import type { Language } from './content';
import { Icon } from './icon';
import { GroupPanel } from './group-panel';
import { Words } from './words';
import { footer, label, overviewUrl, path, primary, RouteKey, site, studioUrl, translate } from './navigation';

@Component({
  selector: 'werk-shell',
  imports: [Icon, Words, GroupPanel],
  templateUrl: './shell.html',
  host: {
    '(document:pointerdown)': 'dismissMenus($event)',
    '(document:focusin)': 'dismissMenus($event)'
  }
})
export class Shell {
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  readonly language = input.required<Language>();
  readonly page = input.required<RouteKey>();
  readonly open = signal(false);
  readonly primary = primary;
  readonly footer = footer;
  readonly site = site;
  readonly overviewUrl = overviewUrl;
  readonly studioUrl = studioUrl;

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

  dismissMenus(event: Event) {
    const target = event.target as Node;
    const network = this.host.querySelector<HTMLDetailsElement>('.s2g-switch[open]');
    if (network && !network.contains(target)) network.open = false;
    if (this.open() && !this.host.querySelector('.header-layout')?.contains(target)) this.open.set(false);
  }

  closeMenu(event: Event) {
    const network = this.host.querySelector<HTMLDetailsElement>('.s2g-switch[open]');
    if (network) {
      network.open = false;
      network.querySelector('summary')?.focus();
      return;
    }
    if (!this.open()) return;
    this.open.set(false);
    (event.currentTarget as HTMLElement).querySelector('button')?.focus();
  }
}
