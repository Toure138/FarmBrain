import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export type Lang = 'fr' | 'en';
type Dict = Record<string, string>;

@Injectable({ providedIn: 'root' })
export class I18nService {
  private http = inject(HttpClient);
  private dicts: Record<Lang, Dict> = { fr: {}, en: {} };

  readonly lang = signal<Lang>((localStorage.getItem('fb_lang') as Lang) || 'fr');

  async load(): Promise<void> {
    const [fr, en] = await Promise.all([
      firstValueFrom(this.http.get<Dict>('/i18n/fr.json')),
      firstValueFrom(this.http.get<Dict>('/i18n/en.json')),
    ]);
    this.dicts.fr = fr;
    this.dicts.en = en;
    document.documentElement.lang = this.lang();
  }

  set(lang: Lang): void {
    this.lang.set(lang);
    localStorage.setItem('fb_lang', lang);
    document.documentElement.lang = lang;
  }

  toggle(): void {
    this.set(this.lang() === 'fr' ? 'en' : 'fr');
  }

  t(key: string): string {
    return this.dicts[this.lang()][key] ?? key;
  }
}
