import { Component } from '@angular/core';
import { PageKey, pages } from './content';
import { Icon } from './icon';
import { Words } from './words';
import { RouteKey, site } from './navigation';
import { PageBase } from './page-base';

const related: Record<PageKey, RouteKey[]> = {
  features: ['models', 'gettingStarted'],
  models: ['packages', 'inquiry'],
  packages: ['gettingStarted', 'download'],
  useCases: ['models', 'inquiry'],
  privacy: ['privacyPolicy', 'help'],
  gettingStarted: ['download', 'help'],
  download: ['gettingStarted', 'help'],
  help: ['gettingStarted', 'inquiry'],
  legal: ['privacyPolicy'],
  privacyPolicy: ['privacy', 'legal'],
  licensing: ['inquiry', 'terms', 'business'],
  terms: ['legal', 'licensing', 'business'],
  notFound: ['home', 'help']
};

const pageIcons: Partial<Record<PageKey, string>> = {
  features: 'grid', models: 'layers', packages: 'box', useCases: 'factory', privacy: 'shield',
  gettingStarted: 'check', download: 'download', help: 'chat'
};

@Component({
  selector: 'werk-interior',
  imports: [Icon, Words],
  templateUrl: './interior.html'
})
export class Interior extends PageBase {
  readonly pageKey = this.key as PageKey;
  readonly content = pages[this.language][this.pageKey];
  readonly icon = pageIcons[this.pageKey];
  readonly links = related[this.pageKey];
  readonly site = site;
  readonly description = this.key === 'download' && site.release
    ? this.t('Freigegebene Windows-Dateien, Kompatibilität und Installationshinweise.', 'Published Windows files, compatibility and installation details.')
    : this.content.description;

  constructor() {
    super();
    this.describe(this.content.title, this.description);
  }
}
