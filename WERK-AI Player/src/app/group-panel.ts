import { Component, input } from '@angular/core';
import type { Language } from './content';

@Component({
  selector: 'werk-group',
  templateUrl: './group-panel.generated.html'
})
export class GroupPanel {
  readonly part = input.required<'switcher' | 'section' | 'footer'>();
  readonly language = input.required<Language>();
}
