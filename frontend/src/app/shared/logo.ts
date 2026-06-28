import { Component, Input } from '@angular/core';

@Component({
  selector: 'fb-logo',
  standalone: true,
  template: `
    <span class="fb-logo" [class.fb-logo--light]="light">
      <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="#0E3B2E"/>
        <path d="M24 11c5 0 9 2 11 6-6 .4-10 2.6-12 7-1.6 3.4-1.6 7-1.4 9.6C18 39 15 33 15 27c0-9 4-16 9-16z" fill="#3FA34D"/>
        <path d="M24 13c-1 4-1 8 .4 11.6C26 28 29 30 33 30c2.4-6-1-13-9-17z" fill="#7bd389"/>
        <g fill="#F39C12">
          <circle cx="24" cy="35" r="4.4"/>
          <g>
            <rect x="22.6" y="27.5" width="2.8" height="4" rx="1"/>
            <rect x="22.6" y="38.5" width="2.8" height="4" rx="1"/>
            <rect x="16" y="33.6" width="4" height="2.8" rx="1"/>
            <rect x="28" y="33.6" width="4" height="2.8" rx="1"/>
          </g>
          <circle cx="24" cy="35" r="1.8" fill="#0E3B2E"/>
        </g>
      </svg>
      <span class="fb-logo__txt">Farm<span>Brain</span></span>
    </span>
  `,
  styles: [`
    .fb-logo { display:inline-flex; align-items:center; gap:10px; }
    .fb-logo__txt { font-family:'Poppins',sans-serif; font-weight:800; font-size:1.28rem; color:var(--forest); letter-spacing:-.02em; }
    .fb-logo__txt span { color:var(--orange); }
    .fb-logo--light .fb-logo__txt { color:#fff; }
  `],
})
export class Logo { @Input() light = false; }
