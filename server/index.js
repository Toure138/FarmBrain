import express from 'express';
import cors from 'cors';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { answerWithRules, answerWithClaude } from './assistant.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const load = (f) => JSON.parse(readFileSync(join(__dirname, 'data', f), 'utf-8'));

const metrics = load('metrics.json');
const sites = load('sites.json');
const activities = load('activities.json');

const app = express();
app.use(cors());
app.use(express.json());

// --- API ---------------------------------------------------------------------
app.get('/api/metrics', (_req, res) => res.json(metrics));
app.get('/api/sites', (_req, res) => res.json(sites));
app.get('/api/activities', (_req, res) => res.json(activities));

app.post('/api/assistant', async (req, res) => {
  const question = (req.body?.question || '').toString().slice(0, 500);
  if (!question.trim()) return res.status(400).json({ error: 'question requise' });
  const viaClaude = await answerWithClaude(question, metrics, sites);
  const answer = viaClaude || answerWithRules(question, metrics, sites);
  res.json({ answer, engine: viaClaude ? 'claude-opus-4-8' : 'rules' });
});

app.post('/api/pointage', (req, res) => {
  const { nom, statut, activite } = req.body || {};
  if (!nom) return res.status(400).json({ error: 'nom requis' });
  const entry = {
    nom, statut: statut || 'present', activite: activite || 'Entretien courant',
    horodatage: new Date().toISOString()
  };
  console.log('[pointage]', entry);
  res.json({ ok: true, pointage: entry, message: `Pointage enregistré pour ${nom}.` });
});

app.post('/api/contact', (req, res) => {
  const { nom, email, message } = req.body || {};
  if (!nom || !email) return res.status(400).json({ error: 'nom et email requis' });
  console.log('[contact]', { nom, email, message: (message || '').slice(0, 200) });
  res.json({ ok: true, message: 'Merci, votre message a bien été reçu.' });
});

// --- Sert le build Angular en production -------------------------------------
const dist = join(__dirname, '..', 'frontend', 'dist', 'frontend', 'browser');
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(join(dist, 'index.html')));
}

const PORT = process.env.PORT || 3100;
app.listen(PORT, () => console.log(`FarmBrain API → http://localhost:${PORT}`));
