import { Component, computed, input } from '@angular/core';

// Alternate plain text with intact compounds without changing the displayed characters.
function splitWords(text: string): string[] {
  const parts: string[] = [];
  let end = 0;
  for (const token of text.matchAll(/\S+/gu)) {
    if (/[\/@]/u.test(token[0])) continue;
    for (const word of token[0].matchAll(/\.?[\p{L}\d]+(?:[-‐][\p{L}\d]+)+(?:\.exe\b|[-‐])?/gu)) {
      const start = token.index + word.index;
      parts.push(text.slice(end, start), word[0]);
      end = start + word[0].length;
    }
  }
  parts.push(text.slice(end));
  return parts;
}

@Component({
  selector: '[werkText]',
  template: '@for (part of parts(); track $index) { @if ($odd) { <span class="keep-word">{{ part }}</span> } @else { {{ part }} } }'
})
export class Words {
  readonly werkText = input.required<string>();
  readonly parts = computed(() => splitWords(this.werkText()));
}
