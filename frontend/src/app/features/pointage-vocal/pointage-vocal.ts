import { Component, inject, signal } from '@angular/core';
import { ApiService } from '../../core/api.service';
import { TPipe } from '../../core/t.pipe';

interface Parsed { nom: string; statut: string; activite: string; }

const LANGS = [
  { code: 'fr', label: 'Français', speech: 'fr-FR', demo: 'Kouassi Yao, présent, activité binage' },
  { code: 'dioula', label: 'Dioula', speech: null, demo: 'Kouassi Yao, a be yan, baara: binage' },
  { code: 'malinke', label: 'Malinké', speech: null, demo: 'Kouassi Yao, a nana, baara: repiquage' },
  { code: 'baoule', label: 'Baoulé', speech: null, demo: 'Kouassi Yao, ɔ wo lɛ, junman: récolte' },
];

@Component({
  selector: 'fb-pointage-vocal',
  standalone: true,
  imports: [TPipe],
  templateUrl: './pointage-vocal.html',
  styleUrl: './pointage-vocal.scss',
})
export class PointageVocal {
  private api = inject(ApiService);
  langs = LANGS;
  activeLang = signal(LANGS[0]);
  listening = signal(false);
  transcript = signal('');
  parsed = signal<Parsed | null>(null);
  sent = signal(false);
  supported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  private recog: any = null;

  selectLang(code: string) {
    const l = LANGS.find(x => x.code === code)!;
    this.activeLang.set(l);
    this.reset();
  }

  toggleMic() {
    const lang = this.activeLang();
    if (!this.supported || !lang.speech) { this.playDemo(); return; }
    if (this.listening()) { this.recog?.stop(); return; }

    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    this.recog = new SR();
    this.recog.lang = lang.speech;
    this.recog.interimResults = true;
    this.recog.continuous = false;
    this.reset();
    this.listening.set(true);
    this.recog.onresult = (e: any) => {
      const txt = Array.from(e.results).map((r: any) => r[0].transcript).join(' ');
      this.transcript.set(txt);
    };
    this.recog.onerror = () => { this.listening.set(false); this.playDemo(); };
    this.recog.onend = () => {
      this.listening.set(false);
      if (this.transcript()) this.parse(this.transcript());
    };
    this.recog.start();
  }

  playDemo() {
    this.reset();
    const demo = this.activeLang().demo;
    this.listening.set(true);
    let i = 0;
    const timer = setInterval(() => {
      i += 2;
      this.transcript.set(demo.slice(0, i));
      if (i >= demo.length) {
        clearInterval(timer);
        this.listening.set(false);
        this.parse(demo);
      }
    }, 45);
  }

  private parse(text: string) {
    const parts = text.split(',').map(s => s.trim());
    const nom = parts[0] || 'Ouvrier';
    const lower = text.toLowerCase();
    const statut = /(absent|sortie|sɔ)/.test(lower) ? 'absent' : 'present';
    let activite = 'Entretien courant';
    const m = lower.match(/(binage|repiquage|récolte|recolte|irrigation|désherbage|desherbage|taille)/);
    if (m) activite = m[1].charAt(0).toUpperCase() + m[1].slice(1);
    this.parsed.set({ nom, statut, activite });
  }

  send() {
    const p = this.parsed();
    if (!p) return;
    this.api.pointage(p).subscribe(() => this.sent.set(true));
  }

  reset() {
    this.transcript.set('');
    this.parsed.set(null);
    this.sent.set(false);
  }
}
