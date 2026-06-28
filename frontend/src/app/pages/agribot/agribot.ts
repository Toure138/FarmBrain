import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TPipe } from '../../core/t.pipe';
import { RevealDirective } from '../../core/reveal.directive';
import { AiVision } from '../../features/ai-vision/ai-vision';
import { ApiService, Metrics } from '../../core/api.service';

@Component({
  selector: 'page-agribot',
  standalone: true,
  imports: [RouterLink, TPipe, RevealDirective, AiVision],
  templateUrl: './agribot.html',
  styleUrl: './agribot.scss',
})
export class Agribot implements OnInit {
  private api = inject(ApiService);
  m = signal<Metrics | null>(null);
  specs = [1, 2, 3, 4];
  gallery = ['/img/team-robot.png', '/img/gallery-1.jpg', '/img/gallery-2.jpg', '/img/gallery-3.jpg'];

  ngOnInit() { this.api.getMetrics().subscribe(m => this.m.set(m)); }
}
