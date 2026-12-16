/* =========================================================
   VOCE, Face à face : RÉGLAGES ET CONTENU
   C'est le seul fichier à modifier.
   ========================================================= */

window.VOCE = {

  // Nombre de pas pour passer au chant suivant (à régler dans le couloir).
  pasParChant: 10,

  // De combien il faut tourner le téléphone (en degrés) pour n'entendre qu'une version.
  angleComplet: 40,

  // Zone où l'on entend les deux voix en même temps (en degrés de chaque côté du centre).
  // Au delà, on n'entend plus qu'une seule voix. Plus petit = bascule plus franche.
  zoneMelange: 10,

  // Tant que le visiteur est tourné de moins de ce nombre de degrés, le chant reste caché à l'écran.
  // Il doit se tourner vers un mur pour découvrir le titre et le chanteur.
  angleCache: 12,

  // Son qui « flotte » : volume général (0 à 1) et part d'écho (0 = son sec, 1 = très lointain).
  volume: 0.6,
  echo: 0.3,

  // Fond : la caméra arrière du téléphone (on voit le couloir). Mettre false pour garder les photos.
  camera: true,

  lienArchives: "https://risorse.patrimoniu.isula.corsica/",

  // Photos de fond par défaut (noir et blanc). Tu peux en mettre une par chant.
  photoArchive: "img/photo-archive.jpg",
  photoReprise: "img/photo-reprise.jpg",

  // Les cinq comparaisons. Mets tes musiques dans audio/ avec ces noms.
  // Tant qu'un fichier manque, un son de test le remplace.
  chants: [
    {
      phrase: "Trois voix qui tiennent ensemble depuis toujours",
      // Madrigale de Tagliu. Archive : extrait de 27 s du site du Musée de la Corse.
      // TODO à vérifier avec le responsable des archives : c'est sans doute la version
      // de Jules Bernardini et ses fils, 11.09.1973, fonds W. Laade.
      archive: { titre: "Ecco bella", qui: "Jules Bernardini et ses fils", annee: "1973",
                 audio: "audio/1-eccobella-archive.mp3", vignette: "img/1-archive.jpg" },
      // TODO : année de l'enregistrement d'A Cumpagnia (youtube.com/watch?v=kz01g_ThwWI)
      reprise: { titre: "Ecco bella", qui: "A Cumpagnia", annee: "",
                 audio: "audio/1-eccobella-reprise.mp3", vignette: "img/1-reprise.jpg" }
    },
    {
      phrase: "Une voix de village devenue une voix d’opéra",
      archive: { titre: "U lamentu di Fasgianu", qui: "Jean Simon Raffaelli", annee: "1948",
                 audio: "audio/2-lamentu-archive.mp3", vignette: "img/2-archive.jpg" },
      reprise: { titre: "U lamentu di Fasgianu", qui: "Marta Angelici", annee: "1955",
                 audio: "audio/2-lamentu-reprise.mp3", vignette: "img/2-reprise.jpg" }
    },
    {
      phrase: "Une lettre d’amour qui change d’un village à l’autre",
      archive: { titre: "U pinu tunisianu", qui: "J. Mondoloni", annee: "1949",
                 audio: "audio/3-pinu-archive.mp3", vignette: "img/3-archive.jpg" },
      reprise: { titre: "U pinu tunisianu", qui: "Diana di l’alba", annee: "1979",
                 audio: "audio/3-pinu-reprise.mp3", vignette: "img/3-reprise.jpg",
                 debut: 65 }   // commence à 1 min 05 : avant, il n'y a pas de paroles
    },
    {
      phrase: "Un chant de deuil devenu un chant de joie",
      archive: { titre: "O zia Maria", qui: "GhjuvanAndria Culioli", annee: "1962",
                 audio: "audio/4-ziamaria-archive.mp3", vignette: "img/4-archive.jpg",
                 debut: 20 },   // commence à 20 s
      reprise: { titre: "A Ballata", qui: "Zamballarana", annee: "1999",
                 audio: "audio/4-ziamaria-reprise.mp3", vignette: "img/4-reprise.jpg" }
    },
    {
      phrase: "Le grand-père, puis son petit-fils",
      archive: { titre: "U Catagnonu", qui: "GhjuvanAndria Culioli", annee: "1962",
                 audio: "audio/5-catagnonu-archive.mp3", vignette: "" },
      reprise: { titre: "U Catagnonu", qui: "Jacques Culioli", annee: "2000",
                 audio: "audio/5-catagnonu-reprise.mp3", vignette: "" }
    }
  ]
};
