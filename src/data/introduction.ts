// src/data/introduction.ts
// Cours 1 : collez ici l'identifiant YouTube de chaque vidéo (ce qui suit « v= » dans le lien).
export type Chapitre = { num: string; titre: string; duree: string; video: string; retenir: string[] };

export const chapitres: Chapitre[] = [
  { num: 'Intro', titre: 'Bienvenue dans le cours', duree: '0:45', video: 'BKEQlClSABU', retenir: [
    'Un geste simple d’un robot cache beaucoup d’ingénierie.',
    'La mécanique, la commande et l’intelligence artificielle travaillent ensemble.',
    'Le cours compte 5 chapitres : 4 pour apprendre, 1 pour appliquer.'] },
  { num: '1', titre: 'Qu’est-ce qu’un robot ?', duree: '3:40', video: '9er2WJXkv_8', retenir: [
    'Un robot est une machine reprogrammable qui agit dans le monde physique.',
    'Il repose sur 3 fonctions : percevoir, décider, agir.',
    'Il n’a pas besoin de ressembler à un humain.'] },
  { num: '2', titre: 'Anatomie d’un robot', duree: '3:21', video: '_hVQX6aSBCI', retenir: [
    'Des segments reliés par des articulations, entre une base et un outil.',
    'Une articulation rotoïde tourne, une articulation prismatique glisse.',
    'Il faut au moins 6 degrés de liberté pour toute position et toute orientation.'] },
  { num: '3', titre: 'Les grandes familles de robots', duree: '3:23', video: 'iQ-YoGsda4c', retenir: [
    'Bras articulé, SCARA, delta, cartésien, mobile et cobot.',
    'Chaque famille est un compromis entre vitesse, précision, charge et volume de travail.',
    'Le meilleur robot est celui qui convient à la tâche.'] },
  { num: '4', titre: 'Applications et conception', duree: '3:05', video: 'XgC9xb8e1q4', retenir: [
    'Automobile, électronique, agroalimentaire, logistique, santé, agriculture.',
    '4 raisons : répétabilité, cadence, qualité, sécurité.',
    '5 étapes : définir le besoin, choisir le robot, concevoir la cellule, simuler, valider.'] },
  { num: '5', titre: 'Étude de cas : choisir un robot', duree: '2:59', video: 'aAm-93IlGZM', retenir: [
    'Décrire la tâche avec des coordonnées.',
    'Compter les degrés de liberté, puis choisir la famille.',
    'Vérifier l’espace de travail. Pour le pick-and-place sur table : le SCARA.'] },
];

export const quiz = [
  { q: 'Qu’est-ce qui distingue un robot d’une machine à laver ?', r: ['Sa forme humaine', 'On peut le reprogrammer pour changer de tâche', 'Il utilise de l’électricité'], ok: 1, pourquoi: 'La machine à laver répète ses séquences prévues ; le robot peut recevoir une nouvelle tâche.' },
  { q: 'Quelles sont les 3 fonctions d’un robot ?', r: ['Percevoir, décider, agir', 'Souder, peindre, emballer', 'Tourner, glisser, porter'], ok: 0, pourquoi: 'Les capteurs perçoivent, le contrôleur décide, les actionneurs agissent.' },
  { q: 'Que fait une articulation prismatique ?', r: ['Elle tourne autour d’un axe', 'Elle mesure un angle', 'Elle glisse le long d’une droite'], ok: 2, pourquoi: 'Comme un tiroir ou le piston d’un vérin.' },
  { q: 'Quel robot est suspendu et très rapide pour trier ?', r: ['Le cartésien', 'Le delta', 'Le cobot'], ok: 1, pourquoi: 'Ses moteurs restent fixes, les parties en mouvement sont donc légères.' },
  { q: 'Pour le pick-and-place sur table, combien de degrés de liberté faut-il ?', r: ['4', '2', '7'], ok: 0, pourquoi: '3 pour la position et 1 pour tourner la pièce autour de la verticale.' },
];

export const playlist = 'https://www.youtube.com/playlist?list=PLKZvaSno0Q6E';
