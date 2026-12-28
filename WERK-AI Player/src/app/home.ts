import { Component, computed, signal } from '@angular/core';
import { Icon } from './icon';
import { Words } from './words';
import { site, studioUrl } from './navigation';
import { interactionReady, PageBase } from './page-base';

type Localized = readonly [de: string, en: string];
const profiles: { name: string; question: Localized; answer: Localized; source: Localized; note: Localized }[] = [
  {
    name: 'CNC Expert',
    question: ['Was gehört in eine Schichtübergabe?', 'What should a shift handover include?'],
    answer: [
      'Halte den Auftragsstand, den Zustand der Werkzeuge und offene Prüfungen fest. Nenne Abweichungen und den nächsten vereinbarten Arbeitsschritt.',
      'Record the job status, tool condition and pending checks. Note any deviations and the next agreed task.'
    ],
    source: ['Leitfaden Schichtübergabe · Abschnitt 2', 'Shift handover guide · Section 2'],
    note: ['Fiktiver Auszug: Offene Aufgaben mit Zuständigkeit und Frist übergeben.', 'Fictional excerpt: Hand over open tasks with an owner and due date.']
  },
  {
    name: 'Robotics Expert',
    question: ['Wie dokumentiere ich eine Anlagenstörung?', 'How do I document a cell fault?'],
    answer: [
      'Erfasse Zeitpunkt, Anlagenbereich, Meldungsnummer und die letzte beobachtete Aktion. Halte den Zustand der Anlage und die zuständige Stelle fest.',
      'Record the time, cell area, message code and last observed action. Include the current state and the team responsible.'
    ],
    source: ['Störungsprotokoll · Abschnitt 1', 'Fault report template · Section 1'],
    note: ['Fiktiver Auszug: Meldungsnummer und beobachteten Ablauf getrennt erfassen.', 'Fictional excerpt: Record the message code separately from the observed sequence.']
  },
  {
    name: 'Engineering Expert',
    question: ['Was prüfe ich vor der Zeichnungsfreigabe?', 'What should I check before releasing a drawing?'],
    answer: [
      'Prüfe Zeichnungsnummer und Revision, Werkstoff, Maße und Bezüge. Vergleiche die Zeichnung mit der freigegebenen Projektspezifikation und dokumentiere offene Abweichungen.',
      'Verify drawing number and revision, material, dimensions and datums. Compare the drawing with the approved project specification and record open deviations.'
    ],
    source: ['Zeichnungsprüfung · Abschnitt 3', 'Drawing review checklist · Section 3'],
    note: ['Fiktiver Auszug: Die geprüfte Revision muss in der Freigabe erfasst sein.', 'Fictional excerpt: The release record must identify the reviewed revision.']
  },
  {
    name: 'Purchasing Expert',
    question: ['Wie vergleiche ich Ersatzteilangebote?', 'How do I compare spare parts quotes?'],
    answer: [
      'Stelle Teilenummer, Kompatibilität, Preis, Lieferzeit und Lieferumfang gegenüber. Kläre offene Abweichungen mit dem zuständigen Fachbereich.',
      'Compare part number, compatibility, price, lead time and scope of supply. Review any open differences with the responsible team.'
    ],
    source: ['Einkaufsleitfaden · Abschnitt 4', 'Purchasing guide · Section 4'],
    note: ['Fiktiver Auszug: Abweichende Spezifikationen vor einer Bestellung abstimmen.', 'Fictional excerpt: Resolve differences in specification before placing an order.']
  }
];

@Component({
  selector: 'werk-home',
  imports: [Icon, Words],
  templateUrl: './home.html'
})
export class Home extends PageBase {
  readonly ready = interactionReady();
  readonly site = site;
  readonly studioLink = studioUrl(this.language);
  readonly profiles = profiles;
  readonly selected = signal(0);
  readonly mode = signal<'local' | 'cloud'>('local');
  readonly panel = signal<'chat' | 'docs' | 'settings'>('chat');
  readonly answered = signal(false);
  readonly profile = computed(() => this.profiles[this.selected()]);

  readonly heading = this.t('KI-Modelle für deinen Windows-PC', 'AI models for your Windows PC');

  constructor() {
    super();
    this.describe(this.heading,
      this.t('Erkunde die Demo von WERK-AI Player für Windows. Prüfe am Beispiel einer CNC-Schichtübergabe, wie Fachprofile, Antworten und Quellen zusammenpassen.',
        'Explore the WERK-AI Player demo for Windows. See how a specialist profile, an answer and its source fit together in a sample CNC shift handover.'));
  }

  selectModel(event: Event) {
    this.selected.set(Number((event.target as HTMLSelectElement).value));
    this.answered.set(false);
    this.panel.set('chat');
  }

  copy(text: Localized) { return this.t(...text); }

  readonly steps = [
    { icon: 'download', title: ['Installieren', 'Install'], text: ['Installiere den Player auf einem unterstützten Windows-PC.', 'Install Player on a supported Windows PC.'] },
    { icon: 'box', title: ['Modell auswählen', 'Choose a model'], text: ['Importiere ein kompatibles Modell oder ein bereitgestelltes .werkai-Paket.', 'Import a compatible model or a supplied .werkai package.'] },
    { icon: 'chat', title: ['KI verwenden', 'Start using AI'], text: ['Stelle Fragen und arbeite mit dem freigegebenen Fachwissen.', 'Ask questions and work with approved reference knowledge.'] }
  ] as const;

  readonly environments = [
    { icon: 'monitor', title: ['Auf deinem PC', 'On your PC'], text: ['Ein kompatibles Modell läuft auf eigener Hardware. Verarbeitung und Wissenszugriff können lokal bleiben, wenn alle Komponenten vor Ort sind.', 'A compatible model runs on your own hardware. Processing and knowledge access can stay on-device when all components are local.'] },
    { icon: 'server', title: ['Auf dem Unternehmensserver', 'On your company server'], text: ['Ein zentral bereitgestelltes Modell steht berechtigten Mitarbeitenden über die eigene Infrastruktur zur Verfügung.', 'A centrally hosted model is available to authorized staff through company infrastructure.'] },
    { icon: 'cloud', title: ['In einer freigegebenen Cloud', 'In an approved cloud'], text: ['Ein externer Dienst führt das Modell aus. Zugang und Verarbeitung richten sich nach den Freigaben deines Unternehmens.', 'An external service runs the model. Access and processing depend on your company’s approvals.'] }
  ] as const;
}
