import { Component, ElementRef, inject, signal, viewChild, AfterViewChecked } from '@angular/core';
import { ApiService } from '../../core/api.service';
import { I18nService } from '../../core/i18n.service';
import { TPipe } from '../../core/t.pipe';

interface Msg { role: 'user' | 'bot'; html: string; }

@Component({
  selector: 'fb-assistant-ia',
  standalone: true,
  imports: [TPipe],
  templateUrl: './assistant-ia.html',
  styleUrl: './assistant-ia.scss',
})
export class AssistantIa implements AfterViewChecked {
  private api = inject(ApiService);
  private i18n = inject(I18nService);
  scroller = viewChild<ElementRef<HTMLElement>>('scroller');

  input = signal('');
  busy = signal(false);
  messages = signal<Msg[]>([]);
  suggestions = ['assistant.s1', 'assistant.s2', 'assistant.s3', 'assistant.s4'];

  constructor() {
    this.messages.set([{ role: 'bot', html: this.fmt(this.i18n.t('assistant.welcome')) }]);
  }

  ngAfterViewChecked() {
    const el = this.scroller()?.nativeElement;
    if (el) el.scrollTop = el.scrollHeight;
  }

  ask(text?: string) {
    const q = (text ?? this.input()).trim();
    if (!q || this.busy()) return;
    this.messages.update(m => [...m, { role: 'user', html: this.escape(q) }]);
    this.input.set('');
    this.busy.set(true);
    this.api.ask(q).subscribe({
      next: (r) => { this.messages.update(m => [...m, { role: 'bot', html: this.fmt(r.answer) }]); this.busy.set(false); },
      error: () => { this.busy.set(false); },
    });
  }

  useSuggestion(key: string) { this.ask(this.i18n.t(key)); }

  onEnter(e: Event) { e.preventDefault(); this.ask(); }

  private escape(s: string) { return s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!)); }
  private fmt(s: string) {
    return this.escape(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
  }
}
