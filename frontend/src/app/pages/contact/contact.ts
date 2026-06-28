import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TPipe } from '../../core/t.pipe';
import { ApiService } from '../../core/api.service';

@Component({
  selector: 'page-contact',
  standalone: true,
  imports: [FormsModule, TPipe],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private api = inject(ApiService);
  model = { nom: '', email: '', message: '' };
  status = signal<'idle' | 'sending' | 'ok' | 'err'>('idle');

  submit() {
    if (this.status() === 'sending') return;
    this.status.set('sending');
    this.api.contact(this.model).subscribe({
      next: () => { this.status.set('ok'); this.model = { nom: '', email: '', message: '' }; },
      error: () => this.status.set('err'),
    });
  }
}
