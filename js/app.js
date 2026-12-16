/* =========================================================
   VOCE, Face à face : fonctionnement
   - boussole : tourné à gauche = archive, à droite = reprise
   - pas : au bout de N pas, on passe à la comparaison suivante
   ========================================================= */
(function () {
  const C = window.VOCE;
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);

  /* ---------- état ---------- */
  let indexChant = 0;        // chant en cours (0 à 4)
  let pas = 0;               // pas faits dans ce chant
  let melange = 0.5;         // 0 = archive, 1 = reprise
  let capReference = null;   // direction "face au couloir"
  let capActuel = null;
  let angleSim = 0;          // angle simulé (ordinateur)
  let simulation = params.get('sim') === '1';
  let capteursRecus = false;

  /* ---------- écrans ---------- */
  function montrer(id) {
    document.querySelectorAll('.ecran').forEach((e) => e.classList.toggle('actif', e.id === id));
  }

  /* =========================================================
     SON : deux pistes (archive / reprise) mélangées selon l'orientation
     ========================================================= */
  let ctx = null;
  const pistes = {};          // { archive: {...}, reprise: {...} }

  function creerPiste(cote) {
    const el = new Audio();
    el.loop = true;
    el.preload = 'auto';
    el.setAttribute('playsinline', '');
    const source = ctx.createMediaElementSource(el);
    const gain = ctx.createGain();
    gain.gain.value = 0;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    // l'archive vient un peu de la gauche, la reprise un peu de la droite
    if (pan) { pan.pan.value = cote === 'archive' ? -0.35 : 0.35; source.connect(gain).connect(pan).connect(ctx.destination); }
    else { source.connect(gain).connect(ctx.destination); }
    const piste = { el, gain, test: null, cote };
    // fichier absent : on joue un son de test à la place
    el.addEventListener('error', () => lancerSonTest(piste));
    return piste;
  }

  // Son de test (tant que les vraies musiques ne sont pas dans audio/)
  function lancerSonTest(piste) {
    arreterSonTest(piste);
    const base = [196, 220, 247, 262, 294][indexChant] || 220;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const g = ctx.createGain();
    const filtre = ctx.createBiquadFilter();
    if (piste.cote === 'archive') {
      osc.type = 'triangle'; osc.frequency.value = base; osc2.type = 'sine'; osc2.frequency.value = base * 1.5;
      filtre.type = 'lowpass'; filtre.frequency.value = 900; g.gain.value = 0.12;
    } else {
      osc.type = 'sawtooth'; osc.frequency.value = base * 2; osc2.type = 'square'; osc2.frequency.value = base * 2.52;
      filtre.type = 'lowpass'; filtre.frequency.value = 2400; g.gain.value = 0.05;
    }
    osc.connect(filtre); osc2.connect(filtre); filtre.connect(g).connect(piste.gain);
    osc.start(); osc2.start();
    piste.test = [osc, osc2];
  }
  function arreterSonTest(piste) {
    if (piste.test) { piste.test.forEach((o) => { try { o.stop(); } catch (e) {} }); piste.test = null; }
  }

  function demarrerAudio() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    pistes.archive = creerPiste('archive');
    pistes.reprise = creerPiste('reprise');
    ctx.resume();   // la lecture démarre ensuite au clic sur « Je suis prêt »
  }

  function chargerSons() {
    const chant = C.chants[indexChant];
    ['archive', 'reprise'].forEach((cote) => {
      const p = pistes[cote];
      arreterSonTest(p);
      p.el.src = chant[cote].audio;
      p.el.currentTime = 0;
      p.el.play().catch(() => lancerSonTest(p));
    });
  }

  function appliquerVolumes() {
    if (!ctx) return;
    // mélange à puissance constante : pas de "trou" au milieu
    const gA = Math.cos(melange * Math.PI / 2);
    const gR = Math.sin(melange * Math.PI / 2);
    pistes.archive.gain.gain.setTargetAtTime(gA, ctx.currentTime, 0.08);
    pistes.reprise.gain.gain.setTargetAtTime(gR, ctx.currentTime, 0.08);
  }

  /* =========================================================
     AFFICHAGE
     ========================================================= */
  function afficherChant() {
    const chant = C.chants[indexChant];
    $('chant-numero').textContent = (indexChant + 1) + '/' + C.chants.length;
    $('chant-type').textContent = chant.type;
    $('chant-phrase').textContent = chant.phrase;
    ['archive', 'reprise'].forEach((cote) => {
      const img = $('img-' + cote), vers = $('vers-' + cote);
      if (chant[cote].image) { img.src = chant[cote].image; img.hidden = false; vers.textContent = ''; }
      else { img.hidden = true; vers.textContent = cote === 'archive' ? chant.vers : (chant.vers + '\n' + chant.traduction); }
    });
    $('fa-voix').textContent = chant.archive.voix;
    $('fa-annee').textContent = chant.archive.annee;
    $('fa-collecte').textContent = 'Collecte : ' + chant.archive.collecte;
    $('fr-voix').textContent = chant.reprise.voix;
    $('fr-annee').textContent = chant.reprise.annee;
    $('fr-detail').textContent = chant.reprise.detail || '';
    $('etiq-archive').textContent = 'ARCHIVE ' + chant.archive.annee.split(',')[0];
    $('etiq-reprise').textContent = chant.reprise.annee.split(',')[0] + ' AUJOURD’HUI';
    $('btn-revenir').style.visibility = indexChant === 0 ? 'hidden' : 'visible';
    afficherMarche();
    afficherMelange();
  }

  function afficherMelange() {
    const chant = C.chants[indexChant];
    // le trait (le visiteur) se déplace : à gauche toute = on voit l'archive en entier
    const position = (1 - melange) * 100;
    $('cote-reprise').style.clipPath = 'inset(0 0 0 ' + position + '%)';
    $('trait').style.left = position + '%';
    $('fiche-archive').style.opacity = 0.3 + 0.7 * (1 - melange);
    $('fiche-reprise').style.opacity = 0.3 + 0.7 * melange;
    $('etiq-archive').style.opacity = melange < 0.85 ? 1 : 0;
    $('etiq-reprise').style.opacity = melange > 0.15 ? 1 : 0;
    const titre = melange > 0.5 ? chant.reprise.titre : chant.archive.titre;
    if ($('chant-titre').textContent !== titre) $('chant-titre').textContent = titre;
  }

  function afficherMarche() {
    $('marche-rempli').style.width = Math.min(100, (pas / C.pasParChant) * 100) + '%';
    const reste = Math.max(0, C.pasParChant - pas);
    $('marche-texte').textContent = 'Avance : ' + reste + ' pas';
  }

  /* =========================================================
     CHANGER DE CHANT
     ========================================================= */
  let enTransition = false;
  function allerAuChant(n) {
    if (enTransition) return;
    if (n >= C.chants.length) { terminer(); return; }
    if (n < 0) n = 0;
    enTransition = true;
    const ecran = $('chant');
    ecran.classList.add('change');
    if (ctx) Object.values(pistes).forEach((p) => p.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.15));
    setTimeout(() => {
      indexChant = n; pas = 0;
      afficherChant();
      if (ctx) { chargerSons(); appliquerVolumes(); }
      ecran.classList.remove('change');
      history.replaceState(null, '', '?zone=' + (n + 1) + (simulation ? '&sim=1' : ''));
      enTransition = false;
    }, 600);
  }

  function terminer() {
    if (ctx) Object.values(pistes).forEach((p) => { p.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.4); });
    setTimeout(() => Object.values(pistes).forEach((p) => { p.el.pause(); arreterSonTest(p); }), 1500);
    montrer('fin');
  }

  /* =========================================================
     BOUSSOLE : direction du téléphone
     ========================================================= */
  // Formule du W3C : cap de la boussole, même téléphone tenu droit (Android)
  function capDepuisAngles(alpha, beta, gamma) {
    const d = Math.PI / 180;
    const x = (beta || 0) * d, y = (gamma || 0) * d, z = (alpha || 0) * d;
    const cX = Math.cos(x), cY = Math.cos(y), cZ = Math.cos(z), sX = Math.sin(x), sY = Math.sin(y), sZ = Math.sin(z);
    const Vx = -cZ * sY - sZ * sX * cY;
    const Vy = -sZ * sY + cZ * sX * cY;
    let cap = Math.atan(Vx / Vy);
    if (Vy < 0) cap += Math.PI; else if (Vx < 0) cap += 2 * Math.PI;
    return cap * 180 / Math.PI;
  }

  let capLisse = null;
  function nouveauCap(cap) {
    capteursRecus = true;
    // lissage (évite que le son tremble)
    if (capLisse === null) capLisse = cap;
    else capLisse = capLisse + 0.25 * difference(cap, capLisse);
    capActuel = (capLisse + 360) % 360;
    if (capReference === null) return;
    majMelange(difference(capActuel, capReference));
  }

  // différence d'angle entre -180 et 180 (négatif = tourné à gauche)
  function difference(a, b) { return ((a - b + 540) % 360) - 180; }

  function majMelange(angle) {
    const A = C.angleComplet;
    melange = Math.min(1, Math.max(0, (angle + A) / (2 * A)));
    appliquerVolumes();
    afficherMelange();
  }

  function ecouterBoussole() {
    let absolu = false;
    window.addEventListener('deviceorientationabsolute', (e) => {
      if (e.alpha === null) return;
      absolu = true;
      nouveauCap(capDepuisAngles(e.alpha, e.beta, e.gamma));
    });
    window.addEventListener('deviceorientation', (e) => {
      if (typeof e.webkitCompassHeading === 'number') { nouveauCap(e.webkitCompassHeading); return; } // iPhone
      if (absolu || e.alpha === null) return;
      nouveauCap(capDepuisAngles(e.alpha, e.beta, e.gamma));
    });
  }

  /* =========================================================
     PAS : accéléromètre
     ========================================================= */
  function ecouterPas() {
    let gravite = 9.81, dernierPas = 0, arme = true;
    window.addEventListener('devicemotion', (e) => {
      const a = e.accelerationIncludingGravity;
      if (!a || a.x === null) return;
      const m = Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
      gravite = gravite * 0.92 + m * 0.08;            // moyenne lente
      const dyn = m - gravite;                          // mouvement
      const t = performance.now();
      if (arme && dyn > 1.3 && t - dernierPas > 330) { // un pic = un pas
        dernierPas = t; arme = false; unPas();
      }
      if (dyn < 0.3) arme = true;
    });
  }

  function unPas() {
    if (!$('chant').classList.contains('actif') || enTransition) return;
    pas++;
    afficherMarche();
    if (pas >= C.pasParChant) allerAuChant(indexChant + 1);
  }

  /* =========================================================
     PERMISSIONS (iPhone) + DÉMARRAGE
     ========================================================= */
  async function demanderCapteurs() {
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        const r = await DeviceOrientationEvent.requestPermission();
        if (r !== 'granted') return false;
      }
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        await DeviceMotionEvent.requestPermission();
      }
      return true;
    } catch (e) { return false; }
  }

  $('btn-commencer').addEventListener('click', async () => {
    demarrerAudio();                       // doit se faire dans le clic (iPhone)
    const ok = await demanderCapteurs();
    ecouterBoussole();
    ecouterPas();
    montrer('calibrage');
    $('etat-capteurs').textContent = ok ? 'Capteurs : recherche…' : 'Capteurs refusés : mode simulation';
    if (!ok) simulation = true;
    setTimeout(() => {
      if (!capteursRecus) { simulation = true; $('etat-capteurs').textContent = 'Pas de boussole détectée : mode simulation'; }
      else $('etat-capteurs').textContent = 'Capteurs : OK';
    }, 1500);
  });

  $('btn-pret').addEventListener('click', () => {
    capReference = capActuel;              // la direction actuelle = face au couloir
    $('sim').hidden = !simulation;
    const zone = parseInt(params.get('zone') || (location.hash.match(/zone-(\d+)/) || [])[1], 10);
    indexChant = zone >= 1 && zone <= C.chants.length ? zone - 1 : 0;
    montrer('chant');
    afficherChant();
    chargerSons();
    majMelange(0);
  });

  $('btn-suivant').addEventListener('click', () => allerAuChant(indexChant + 1));
  $('btn-revenir').addEventListener('click', () => allerAuChant(indexChant - 1));

  /* simulation sur ordinateur */
  $('sim-angle').addEventListener('input', (e) => { angleSim = +e.target.value; majMelange(angleSim); });
  $('sim-pas').addEventListener('click', unPas);
  window.addEventListener('keydown', (e) => {
    if (!$('chant').classList.contains('actif')) return;
    if (e.key === 'ArrowLeft') { angleSim = Math.max(-90, angleSim - 10); }
    else if (e.key === 'ArrowRight') { angleSim = Math.min(90, angleSim + 10); }
    else if (e.key === 'ArrowUp' || e.key === ' ') { e.preventDefault(); unPas(); return; }
    else return;
    $('sim-angle').value = angleSim; majMelange(angleSim);
  });

  /* =========================================================
     FIN : vote anonyme
     ========================================================= */
  document.querySelectorAll('.fin__bouton').forEach((b) => b.addEventListener('click', () => {
    const choix = b.dataset.choix;
    try {
      const v = JSON.parse(localStorage.getItem('voce-votes') || '{"garder":0,"transformer":0}');
      v[choix]++; localStorage.setItem('voce-votes', JSON.stringify(v));
    } catch (e) {}
    // À FAIRE : envoyer le vote à un formulaire en ligne ou à Firebase pour le bilan.
    $('fin-message').textContent = 'Merci. Tu as choisi : ' + (choix === 'garder' ? 'garder.' : 'transformer.');
    $('fin-choix').hidden = true;
    const liste = $('fin-versions');
    liste.innerHTML = '';
    C.chants.forEach((c) => {
      const p = document.createElement('p');
      const n = document.createElement('span'); n.className = 'n'; n.textContent = c.titre;
      const a = document.createElement('span'); a.className = 'mono petit'; a.textContent = c.archive.annee.split(',')[0] + ' / ' + c.reprise.annee;
      p.append(n, a); liste.append(p);
    });
    const lien = document.createElement('a'); lien.href = C.lienArchives; lien.target = '_blank'; lien.rel = 'noopener'; lien.textContent = 'Écouter les archives en ligne ›';
    liste.append(lien);
    liste.hidden = false;
  }));
})();
