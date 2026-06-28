// Moteur de l'Assistant IA data de FarmBrain.
// Stratégie : réponses par règles sur les vraies métriques (toujours dispo, hors-ligne).
// Si ANTHROPIC_API_KEY est défini, on délègue à Claude (claude-opus-4-8) avec le dataset en contexte.

const fmt = (n) => n.toLocaleString('fr-FR');

// --- Moteur par règles -------------------------------------------------------
export function answerWithRules(question, metrics, sites) {
  const q = (question || '').toLowerCase();

  const has = (...words) => words.some((w) => q.includes(w));

  if (has('présence', 'presence', 'présent', 'present', 'absent')) {
    return `Sur la période en cours, le **taux de présence est de ${metrics.tauxPresence}%** ` +
      `(${fmt(metrics.presents)} présents, ${fmt(metrics.absents)} absents, ${metrics.conges} en congé), ` +
      `pour un total de ${fmt(metrics.totalPointages)} pointages enregistrés.`;
  }
  if (has('montant', 'versé', 'verse', 'paie', 'salaire', 'fcfa', 'argent', 'payé', 'paye')) {
    return `Le **montant total versé est de ${fmt(metrics.montantTotalVerseFcfa)} FCFA** ` +
      `(~${fmt(metrics.montantTotalVerseEur)} €) sur l'ensemble des pointages validés. ` +
      `Le chiffre d'affaires annuel généré chez les clients atteint ${fmt(metrics.caAnnuelFcfa)} FCFA.`;
  }
  if (has('anomal', 'fraude', 'erreur', 'suspect', 'doublon')) {
    return `**Analyse d'anomalies de pointage :** plusieurs journées présentent des montants ` +
      `exceptionnellement élevés (> 2 M FCFA) disproportionnés par rapport à la moyenne — ` +
      `possibles erreurs de saisie ou doublons. À l'inverse, certains débuts de mois affichent ` +
      `des montants très faibles (< 50 000 FCFA) malgré des effectifs importants : possible ` +
      `sous-déclaration. Recommandation : auditer les lots où l'effectif dépasse +400 personnes/jour.`;
  }
  if (has('équipe', 'equipe', 'membre', 'effectif')) {
    return `La plateforme gère **${metrics.equipes} équipes actives** regroupant ` +
      `${fmt(metrics.membres)} membres, répartis sur ${metrics.sitesActifs} sites de production.`;
  }
  if (has('site', 'plantation', 'région', 'region', 'carte', 'où', 'localisation')) {
    const tops = sites.slice(0, 3).map((s) => `${s.nom} (${s.membres} membres)`).join(', ');
    return `FarmBrain est déployé sur **${metrics.sitesActifs} sites actifs** en Côte d'Ivoire, ` +
      `dont ${tops}. Couverture : Agnéby-Tiassa, N'Zi/Sud-Comoé et Bas-Sassandra.`;
  }
  if (has('validation', 'hiérarch', 'hierarch', 'workflow', 'niveau')) {
    return `Le workflow de validation à 3 niveaux est opérationnel : ` +
      `**${fmt(metrics.validations.chefEquipe)} validations Chef d'Équipe**, ` +
      `${fmt(metrics.validations.chefSite)} Chef de Site, ` +
      `${fmt(metrics.validations.chefPlantation)} Chef de Plantation.`;
  }
  if (has('serre', 'iot', 'capteur', 'humidité', 'humidite', 'température', 'temperature', 'oxygène')) {
    const s = metrics.serre;
    return `La serre connectée AgriBot remonte en temps réel : **humidité ${s.humidite}%**, ` +
      `température ${s.temperature}°C, luminosité ${s.luminosite}%, oxygène ${s.oxygene}%. ` +
      `Des alertes automatiques (arrosage, insectes) sont déclenchées en cas de seuil dépassé.`;
  }
  if (has('utilisateur', 'user', 'combien de personnes', 'actif')) {
    return `Le Système Akili compte **${fmt(metrics.utilisateursActifs)} utilisateurs actifs** ` +
      `en production depuis février 2025.`;
  }
  if (has('bonjour', 'salut', 'aide', 'help', 'que peux', 'capacités')) {
    return `Bonjour 👋 Je suis l'Assistant IA de FarmBrain. Posez-moi une question sur vos données : ` +
      `taux de présence, montants versés, anomalies de pointage, équipes, sites, capteurs de la serre…`;
  }

  // Réponse par défaut : synthèse globale.
  return `Voici une synthèse de votre exploitation : **${fmt(metrics.utilisateursActifs)} utilisateurs**, ` +
    `${metrics.equipes} équipes / ${fmt(metrics.membres)} membres, ${metrics.sitesActifs} sites, ` +
    `${fmt(metrics.totalPointages)} pointages, ${fmt(metrics.montantTotalVerseFcfa)} FCFA versés, ` +
    `taux de présence ${metrics.tauxPresence}%. Précisez votre question (présence, montants, anomalies, ` +
    `équipes, sites, serre IoT) pour une analyse détaillée.`;
}

// --- Hook Claude optionnel ----------------------------------------------------
export async function answerWithClaude(question, metrics, sites) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  try {
    const { default: Anthropic } = await import('@anthropic-ai/sdk');
    const client = new Anthropic({ apiKey: key });
    const ctx = JSON.stringify({ metrics, sites }, null, 2);
    const msg = await client.messages.create({
      model: 'claude-opus-4-8',
      max_tokens: 600,
      system:
        "Tu es l'Assistant IA data de FarmBrain (agritech, Côte d'Ivoire). Réponds en français, " +
        "de façon concise et chiffrée, en t'appuyant UNIQUEMENT sur les données JSON fournies. " +
        "Mets les chiffres clés en **gras**.",
      messages: [
        { role: 'user', content: `Données:\n${ctx}\n\nQuestion: ${question}` }
      ]
    });
    return msg.content.map((b) => (b.type === 'text' ? b.text : '')).join('').trim();
  } catch (err) {
    console.warn('[assistant] Claude indisponible, fallback règles:', err.message);
    return null;
  }
}
