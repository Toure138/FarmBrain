import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TPipe } from '../../core/t.pipe';
import { RevealDirective } from '../../core/reveal.directive';
import { CountUp } from '../../shared/count-up';
import { SitesMap } from '../../features/sites-map/sites-map';
import { ApiService, Metrics } from '../../core/api.service';

@Component({
  selector: 'page-home',
  standalone: true,
  imports: [RouterLink, TPipe, RevealDirective, CountUp, SitesMap],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private api = inject(ApiService);
  m = signal<Metrics | null>(null);

  innovations = [
    { icon: '👁️', t: 'innov.vision.title', d: 'innov.vision.desc', link: '/agribot' },
    { icon: '🎙️', t: 'innov.voice.title', d: 'innov.voice.desc', link: '/akili' },
    { icon: '🤖', t: 'innov.assistant.title', d: 'innov.assistant.desc', link: '/akili' },
    { icon: '🗺️', t: 'innov.map.title', d: 'innov.map.desc', link: '/innovation' },
  ];
  testimonials = [1, 2, 3];

  ngOnInit() { this.api.getMetrics().subscribe(m => this.m.set(m)); }
}
