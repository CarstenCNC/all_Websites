import { Component, computed, input } from '@angular/core';

const icons: Record<string, string> = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  external: 'M6 18 18 6M8 6h10v10',
  chevron: 'm6 9 6 6 6-6',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'm6 6 12 12M18 6 6 18',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z',
  chat: 'M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3A7.5 7.5 0 1 1 20 11.5Z',
  layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  file: 'M6 3h7l5 5v13H6V3Zm7 0v5h5M9 12h6m-6 4h6',
  settings: 'M10 3h4l.5 2.5 2 .9 2.5-.8 2 3.4-1.9 1.7v2.6l1.9 1.7-2 3.4-2.5-.8-2 .9L14 21h-4l-.5-2.5-2-.9-2.5.8-2-3.4 1.9-1.7v-2.6L3 9l2-3.4 2.5.8 2-.9L10 3Zm5 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  monitor: 'M3 4h18v13H3zM8 21h8m-4-4v4',
  server: 'M4 3h16v7H4zm0 11h16v7H4zm3-7h.01M7 18h.01',
  cloud: 'M7 19a4 4 0 1 1 .6-8A5.5 5.5 0 0 1 18 12a3.5 3.5 0 1 1 .5 7H7Z',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  box: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9L4 7.5m8 4.5 8-4.5M12 12v9M8 5.3l8 4.5',
  shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-10 2 2 4-4',
  spark: 'M12 2c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z',
  factory: 'M3 21V10l6 3V9l6 4V3h4l2 18H3Zm4-4h1m4 0h1m4 0h1',
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  check: 'm5 12 4 4L19 6',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 4v-4m0-4h.01',
  terminal: 'M3 4h18v16H3zm4 5 3 3-3 3m6 0h4'
};

@Component({
  selector: 'werk-icon',
  template: `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path [attr.d]="drawing()"/></svg>`
})
export class Icon {
  readonly name = input.required<string>();
  readonly drawing = computed(() => icons[this.name()] ?? icons['grid']);
}
