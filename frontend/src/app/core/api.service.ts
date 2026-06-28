import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Metrics {
  utilisateursActifs: number; sitesActifs: number; equipes: number; membres: number;
  activites: number; totalPointages: number; montantTotalVerseFcfa: number;
  montantTotalVerseEur: number; caAnnuelFcfa: number; tauxPresence: number; tauxAbsence: number;
  presents: number; absents: number; conges: number;
  validations: { chefEquipe: number; chefSite: number; chefPlantation: number };
  serre: { humidite: number; temperature: number; luminosite: number; oxygene: number };
}

export interface Site {
  id: string; nom: string; region: string; culture: string;
  x: number; y: number; equipes: number; membres: number; chef: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  getMetrics(): Observable<Metrics> { return this.http.get<Metrics>('/api/metrics'); }
  getSites(): Observable<Site[]> { return this.http.get<Site[]>('/api/sites'); }

  ask(question: string): Observable<{ answer: string; engine: string }> {
    return this.http.post<{ answer: string; engine: string }>('/api/assistant', { question });
  }
  pointage(body: { nom: string; statut?: string; activite?: string }): Observable<any> {
    return this.http.post('/api/pointage', body);
  }
  contact(body: { nom: string; email: string; message: string }): Observable<any> {
    return this.http.post('/api/contact', body);
  }
}
