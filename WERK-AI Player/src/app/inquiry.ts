import { Component, signal } from '@angular/core';
import { Icon } from './icon';
import { Words } from './words';
import { site } from './navigation';
import { interactionReady, PageBase } from './page-base';

@Component({
  selector: 'werk-inquiry',
  imports: [Icon, Words],
  templateUrl: './inquiry.html'
})
export class Inquiry extends PageBase {
  readonly ready = interactionReady();
  readonly status = signal('');
  readonly emailDraft = signal('');
  readonly site = site;
  readonly title = this.t('Individuelle KI-Lösung anfragen', 'Request a custom AI solution');

  constructor() {
    super();
    this.describe(this.title, this.t('Beschreibe dein Vorhaben und erstelle einen Anfrageentwurf für WERK-AI Player.',
      'Describe your project and prepare an inquiry draft for WERK-AI Player.'));
  }

  clearDraft() {
    this.emailDraft.set('');
    this.status.set('');
  }

  prepare(event: SubmitEvent, form: HTMLFormElement) {
    event.preventDefault();
    this.clearDraft();
    if (!form.reportValidity()) return;

    const fields = new FormData(form);
    const name = String(fields.get('name') ?? '').trim();
    const email = String(fields.get('email') ?? '').trim();
    const message = String(fields.get('message') ?? '').trim();
    if (!name || !message) {
      this.status.set(this.t('Gib deinen Namen und eine kurze Beschreibung ein.', 'Enter your name and a short description.'));
      return;
    }
    const subject = this.t('Anfrage zu WERK-AI Player', 'WERK-AI Player inquiry');
    const body = [this.t('Name: ', 'Name: ') + name, this.t('E-Mail: ', 'Email: ') + email, '', message].join('\r\n');

    if (site.contactEmail) {
      this.emailDraft.set(`mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
      this.status.set(this.t('Der Entwurf ist für dein E-Mail-Programm vorbereitet.', 'The draft is ready for your email app.'));
      return;
    }

    const objectUrl = URL.createObjectURL(new Blob([subject, '\r\n\r\n', body], { type: 'text/plain;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = this.t('werk-ai-anfrage.txt', 'werk-ai-inquiry.txt');
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    this.status.set(this.t('Dein Entwurf wurde als Textdatei bereitgestellt.', 'Your draft is ready as a text file.'));
  }
}
