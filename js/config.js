/* =========================================================
   VOCE, Face à face : RÉGLAGES ET CONTENU
   C'est le seul fichier à modifier pour changer les chants,
   les textes ou les noms des fichiers audio.
   ========================================================= */

window.VOCE = {

  // Nombre de pas à faire pour passer au chant suivant.
  // À ajuster lors du test dans le couloir (mesure la distance entre deux paires de panneaux).
  pasParChant: 10,

  // À partir de quel angle (en degrés) on entend 100 % de l'archive ou 100 % de la reprise.
  // 40 = il faut tourner le téléphone d'environ 40° vers un mur.
  angleComplet: 40,

  // Lien vers les archives en ligne (écran de fin).
  lienArchives: "https://risorse.patrimoniu.isula.corsica/",

  // Les cinq comparaisons, dans l'ordre du couloir.
  // Mets tes musiques dans le dossier audio/ avec exactement ces noms.
  // Tant qu'un fichier manque, le site joue un son de test à la place.
  chants: [
    {
      titre: "PADRE",
      type: "Madrigale à plusieurs voix",
      phrase: "Trois voix qui tiennent ensemble. Ici, la polyphonie se transmet presque à l’identique.",
      archive: { audio: "audio/1-padre-archive.mp3", image: "img/1-archive.jpg", titre: "PADRE",
                 voix: "Chanteurs de Tagliu", annee: "1960", collecte: "François Flori" },
      reprise: { audio: "audio/1-padre-reprise.mp3", image: "img/1-reprise.jpg", titre: "PADRE",
                 voix: "A Cumpagnia", annee: "2019", detail: "« in paghjella »" }
    },
    {
      titre: "U LAMENTU",
      type: "Lamentu, une seule voix",
      phrase: "Une voix seule enregistrée dans un village, puis reprise par une cantatrice d’opéra.",
      archive: { audio: "audio/2-lamentu-archive.mp3", image: "img/2-archive.jpg", titre: "U LAMENTU",
                 voix: "Jean Simon Raffaelli", annee: "1948, Moltifau", collecte: "Félix Quilici" },
      reprise: { audio: "audio/2-lamentu-reprise.mp3", image: "img/2-reprise.jpg", titre: "U LAMENTU",
                 voix: "Marta Angelici", annee: "1955", detail: "avec guitare" }
    },
    {
      titre: "U PINU",
      type: "Chant d’amour, une lettre",
      phrase: "Une lettre à une jeune fille. D’un village à l’autre, les paroles ne sont déjà plus les mêmes.",
      archive: { audio: "audio/3-pinu-archive.mp3", image: "img/3-archive.jpg", titre: "U PINU",
                 voix: "J. Mondoloni", annee: "1949, Zonza", collecte: "Félix Quilici" },
      reprise: { audio: "audio/3-pinu-reprise.mp3", image: "img/3-reprise.jpg", titre: "U PINU",
                 voix: "Diana di l’alba", annee: "1979", detail: "" }
    },
    {
      titre: "O ZIA MARIA",
      type: "Voceru, chant de deuil",
      phrase: "Un chant de deuil devenu un chant de joie, avec balafon, trombone et basse électrique.",
      archive: { audio: "audio/4-ziamaria-archive.mp3", image: "img/4-archive.jpg", titre: "O ZIA MARIA",
                 voix: "GhjuvanAndria Culioli", annee: "1962", collecte: "Félix Quilici" },
      reprise: { audio: "audio/4-ziamaria-reprise.mp3", image: "img/4-reprise.jpg", titre: "A BALLATA",
                 voix: "Zamballarana", annee: "1999", detail: "album Lucia" }
    },
    {
      titre: "U CATAGNONU",
      type: "Poème chanté",
      phrase: "Un poème d’amour à sa maison, chanté par le grand-père, puis par son petit-fils.",
      // Pas d'image du son pour ce chant : le vers s'affiche à la place.
      vers: "[un vers d’U Catagnonu, en corse]",
      traduction: "[sa traduction en français]",
      archive: { audio: "audio/5-catagnonu-archive.mp3", image: "", titre: "U CATAGNONU",
                 voix: "GhjuvanAndria Culioli", annee: "1962", collecte: "Félix Quilici" },
      reprise: { audio: "audio/5-catagnonu-reprise.mp3", image: "", titre: "U CATAGNONU",
                 voix: "Jacques Culioli", annee: "2000", detail: "son petit-fils" }
    }
  ]
};
