// src/data/dessin.ts
// Cours 2 : dessin technique. Les identifiants sont ce qui suit « v= » dans le lien YouTube.
import toc from './cours2/sommaire.json';

export const playlist = 'https://www.youtube.com/playlist?list=PLCfEgm00ULMM';
export const pdf = 'https://pub-954873d947d540f383b2deb7cba7552e.r2.dev/robotique/YouTech_Cours2_support.pdf';
export const base = '/cours/dessin-technique';
export const intro = { video: 'ng1YdTEGiG8', duree: '1:43' };

export const chapitres = [
  { slug: 'chapitre-1', titre: 'Le langage du plan ', video: 'tpKa7XN8gyg', duree: '5:50',
    desc: 'Les documents d’un projet, la feuille et le  cartouche, les types de traits,  les échelles et une méthode pour lire un plan.' },
  { slug: 'chapitre-2', titre: 'Représenter  un volume', video: 'yj23Y7csbUs', duree: '6:31',
    desc: 'La projection orthogonale, la disposition des vues, les perspectives et le passage des vues au volume.' },
  { slug: 'chapitre-3', titre: 'Coupes, sections et filetages', video: 'UtHHgW6nE0E', duree: '6:24',
    desc: 'Voir à l’intérieur d’une pièce : le principe de la coupe, les hachures, les sections et la représentation des filetages.' },
  { slug: 'chapitre-4', titre: 'Coter et ajuster', video: 'cF1u8jlSVx8', duree: '6:58',
    desc: 'La cotation, les tolérances dimensionnelles, le système ISO 286, les ajustements et les chaînes de cotes.' },
  { slug: 'chapitre-5', titre: 'Spécifier la géométrie', video: '-9JCblv5qMA', duree: '6:15',
    desc: 'Tolérances de forme, d’orientation, de position et de battement, références et maximum de matière.' },
  { slug: 'chapitre-6', titre: 'Projet : définir un arbre de robot', video: 'Kx4AzA1A4to', duree: '5:29',
    desc: 'Du cahier des charges au contrôle : le dessin de définition complet d’un arbre d’articulation.' },
].map((c, i) => ({ ...c, n: i + 1, image: `/img/cours2/miniatures/${i + 1}.webp`, sections: toc[i] }));

export const memo = { slug: 'aide-memoire', titre: 'Aide-mémoire', sections: toc[6],
  desc: 'Toutes les règles, les symboles et les valeurs du cours réunis sur une seule page.' };
