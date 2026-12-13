import { Component } from '@angular/core';
import { PageBase } from './page-base';
import links from './group-links.generated.json';

@Component({
  selector: 'werk-business-terms',
  templateUrl: './terms.generated.html'
})
export class BusinessTerms extends PageBase {
  readonly copy = links.terms[this.language];

  constructor() {
    super();
    this.describe(this.copy.title, this.copy.description);
  }
}
