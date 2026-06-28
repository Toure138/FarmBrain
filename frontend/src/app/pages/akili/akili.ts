import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TPipe } from '../../core/t.pipe';
import { RevealDirective } from '../../core/reveal.directive';
import { PointageVocal } from '../../features/pointage-vocal/pointage-vocal';
import { AssistantIa } from '../../features/assistant-ia/assistant-ia';

@Component({
  selector: 'page-akili',
  standalone: true,
  imports: [RouterLink, TPipe, RevealDirective, PointageVocal, AssistantIa],
  templateUrl: './akili.html',
  styleUrl: './akili.scss',
})
export class Akili { flow = [1, 2, 3]; }
