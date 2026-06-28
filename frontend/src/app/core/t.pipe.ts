import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService } from './i18n.service';

// Impur : se recalcule à chaque détection de changement → suit le switch FR/EN.
@Pipe({ name: 't', standalone: true, pure: false })
export class TPipe implements PipeTransform {
  private i18n = inject(I18nService);
  transform(key: string): string {
    // lecture du signal pour lier la réactivité
    this.i18n.lang();
    return this.i18n.t(key);
  }
}
