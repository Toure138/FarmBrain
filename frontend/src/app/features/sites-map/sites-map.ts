import { Component, inject, signal, OnInit } from '@angular/core';
import { ApiService, Site, Metrics } from '../../core/api.service';
import { TPipe } from '../../core/t.pipe';
import { CountUp } from '../../shared/count-up';

@Component({
  selector: 'fb-sites-map',
  standalone: true,
  imports: [TPipe, CountUp],
  templateUrl: './sites-map.html',
  styleUrl: './sites-map.scss',
})
export class SitesMap implements OnInit {
  private api = inject(ApiService);
  sites = signal<Site[]>([]);
  metrics = signal<Metrics | null>(null);
  active = signal<Site | null>(null);

  ngOnInit() {
    this.api.getSites().subscribe(s => { this.sites.set(s); this.active.set(s[0] ?? null); });
    this.api.getMetrics().subscribe(m => this.metrics.set(m));
  }

  select(s: Site) { this.active.set(s); }
}
