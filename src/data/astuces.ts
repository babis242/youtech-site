// src/data/astuces.ts
// Pour ajouter une astuce : copiez un bloc, puis créez la page src/pages/astuces/<slug>.astro
export const astuces = [
  {
    slug: 'evier-bouche',
    titre: 'Évier bouché : prenez une photo et suivez l’IA',
    resume: 'Le plombier ne répond pas ? Seau, ventouse, siphon : la méthode en 6 étapes, le prompt à copier et les cas où il faut un professionnel.',
    theme: 'À la maison',
    date: '2 janvier 2027',
    lecture: '5 min',
    image: '/img/astuces/evier-bouche.jpg',
  },
  {
    slug: 'planifier-son-annee',
    titre: 'Planifier son année : Gemini remplit votre Google Agenda',
    resume: 'Vos résolutions deviennent des rendez-vous, sans rien recopier : la méthode en 5 étapes, les prompts à copier et un générateur.',
    theme: 'Organisation',
    date: '1er janvier 2027',
    lecture: '6 min',
    image: '/img/astuces/planifier-son-annee.jpg',
  },
  {
    slug: 'cable-qui-chauffe',
    titre: 'Câble qui chauffe : bien choisir la section avec l’IA',
    resume: 'Grand four ou rallonge : calculez le courant, choisissez la section et le disjoncteur. Prompts à copier, calculateur et gestes en cas de feu.',
    theme: 'Sécurité électrique',
    date: '30 décembre 2026',
    lecture: '7 min',
    image: '/img/astuces/cable-qui-chauffe.jpg',
  },
  {
    slug: 'onduleur-batterie-coupure',
    titre: 'Coupure de courant : bien choisir onduleur et batterie avec l’IA',
    resume: 'Bilan de puissance, calcul de la batterie et choix de l’onduleur : la méthode détaillée, les prompts à copier et un calculateur.',
    theme: 'Énergie',
    date: '29 décembre 2026',
    lecture: '9 min',
    image: '/img/astuces/onduleur-batterie.jpg',
  },
  {
    slug: 'ecrire-a-son-chef',
    titre: 'Écrire à son chef avec l’IA',
    resume: 'Absence, retard ou congé : transformez « je viens pas demain » en un message poli et clair, avec des prompts à copier.',
    theme: 'Au travail',
    date: '28 décembre 2026',
    lecture: '4 min',
    image: '/img/astuces/message-chef.jpg',
  },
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
  { icone: '📝', titre: 'Résumer un long document', c: '#ec4899' },
  { icone: '🔎', titre: 'Vérifier les réponses d’une IA', c: '#ef233c' },
];