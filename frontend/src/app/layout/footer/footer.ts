import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Logo } from '../../shared/logo';
import { TPipe } from '../../core/t.pipe';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, Logo, TPipe],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer { year = new Date().getFullYear(); }
