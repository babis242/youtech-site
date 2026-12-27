// src/data/astuces.ts
// Pour ajouter une astuce : copiez un bloc, puis créez la page src/pages/astuces/<slug>.astro
export const astuces = [
  {
    slug: 'faux-appel-banque',
    titre: 'Démasquer un faux appel de votre banque avec l’IA',
    resume: 'On vous annonce que votre compte sera bloqué et on vous demande un code ? La méthode complète, avec les prompts à copier et un entraînement. ',
    theme: 'Sécurité',
    date: '27 décembre 2026',
    lecture: '8 min',
    image: '/img/astuces/faux-appel.jpg',
  },
];

export const bientot = [
  { icone: '💼', titre: 'Préparer un entretien d’embauche', c: '#2563eb' },
  { icone: '📚', titre: 'Apprendre n’importe quel sujet', c: '#f97316' },
  { icone: '✉️', titre: 'Écrire un e-mail difficile', c: '#ec4899' },
  { icone: '🔎', titre: 'Vérifier les réponses d’une IA', c: '#ef233c' },
];