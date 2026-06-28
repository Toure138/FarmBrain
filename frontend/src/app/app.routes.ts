import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.Home), title: 'FarmBrain — L\'agritech africaine qui prouve' },
  { path: 'agribot', loadComponent: () => import('./pages/agribot/agribot').then(m => m.Agribot), title: 'AgriBot — Robot agricole autonome | FarmBrain' },
  { path: 'akili', loadComponent: () => import('./pages/akili/akili').then(m => m.Akili), title: 'Akili — Plateforme de gestion RH | FarmBrain' },
  { path: 'innovation', loadComponent: () => import('./pages/innovation/innovation').then(m => m.Innovation), title: 'Innovation IA | FarmBrain' },
  { path: 'about', loadComponent: () => import('./pages/about/about').then(m => m.About), title: 'À propos | FarmBrain' },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then(m => m.Contact), title: 'Contact | FarmBrain' },
  { path: '**', redirectTo: '' },
];
