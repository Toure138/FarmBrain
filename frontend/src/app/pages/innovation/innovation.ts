import { Component } from '@angular/core';
import { TPipe } from '../../core/t.pipe';
import { RevealDirective } from '../../core/reveal.directive';
import { AiVision } from '../../features/ai-vision/ai-vision';
import { PointageVocal } from '../../features/pointage-vocal/pointage-vocal';
import { AssistantIa } from '../../features/assistant-ia/assistant-ia';
import { SitesMap } from '../../features/sites-map/sites-map';

@Component({
  selector: 'page-innovation',
  standalone: true,
  imports: [TPipe, RevealDirective, AiVision, PointageVocal, AssistantIa, SitesMap],
  templateUrl: './innovation.html',
  styleUrl: './innovation.scss',
})
export class Innovation {}
