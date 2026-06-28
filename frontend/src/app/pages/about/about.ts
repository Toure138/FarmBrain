import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TPipe } from '../../core/t.pipe';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  selector: 'page-about',
  standalone: true,
  imports: [RouterLink, TPipe, RevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About { values = [1, 2, 3]; }
