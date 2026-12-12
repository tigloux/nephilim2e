export const NEPHILIM2E = {};

/**
 * Les cinq Ka-éléments du Pentacle Nephilim 2E.
 * Ordre horaire à partir du sommet supérieur (conforme à assets/pentacle.png) :
 * Feu (haut-gauche), Air (haut-droite), Eau (bas-droite), Lune (bas), Terre (gauche).
 */
NEPHILIM2E.kaElements = {
  feu: {
    label: "NEPHILIM2E.Elements.Feu",
    planete: "Mars",
    caracteristique: "for",
    neutres: ["terre", "air"],
    opposes: ["lune", "eau"],
    symbole: "🜂",
    couleur: "#c84b31",
    position: "top"
  },
  air: {
    label: "NEPHILIM2E.Elements.Air",
    planete: "Jupiter",
    caracteristique: "int",
    neutres: ["feu", "eau"],
    opposes: ["lune", "terre"],
    symbole: "🜁",
    couleur: "#5b9bd5",
    position: "top-right"
  },
  eau: {
    label: "NEPHILIM2E.Elements.Eau",
    planete: "Mercure",
    caracteristique: "dex",
    neutres: ["air", "lune"],
    opposes: ["feu", "terre"],
    symbole: "🜄",
    couleur: "#2e8b8b",
    position: "bottom-right"
  },
  lune: {
    label: "NEPHILIM2E.Elements.Lune",
    planete: "Lune",
    caracteristique: "cha",
    neutres: ["eau", "terre"],
    opposes: ["feu", "air"],
    symbole: "☾",
    couleur: "#8e7cc3",
    position: "bottom-left"
  },
  terre: {
    label: "NEPHILIM2E.Elements.Terre",
    planete: "Vénus",
    caracteristique: "con",
    neutres: ["feu", "lune"],
    opposes: ["air", "eau"],
    symbole: "🜃",
    couleur: "#6aa84f",
    position: "top-left"
  }
};

/**
 * Table étendue des Ka-éléments en fonction du Ka (Livre de base 2E, p. 98 & p. 300).
 * Index = valeur du Ka (0..40). Au-delà de 40, extrapolation proportionnelle (80% / 60% / 40% / 20%).
 */
NEPHILIM2E.tableKaElements = {
  favorable:   [0, 1, 1, 2, 3, 4, 5, 6, 6, 7, 8, 9, 9, 10, 11, 12, 13, 14, 14, 15, 16, 17, 18, 18, 19, 20, 21, 22, 22, 23, 24, 25, 26, 26, 27, 28, 29, 30, 30, 31, 32],
  defavorable: [0, 1, 1, 2, 2, 3, 4, 4, 5, 5, 6, 7, 7,  8,  8,  9, 10, 10, 11, 11, 12, 13, 13, 14, 14, 15, 16, 16, 17, 17, 18, 19, 19, 20, 20, 21, 22, 22, 23, 23, 24],
  mineur:      [0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 4, 5,  5,  6,  6,  6,  7,  7,  8,  8,  8,  9,  9, 10, 10, 10, 11, 11, 12, 12, 12, 13, 13, 14, 14, 14, 15, 15, 16, 16],
  majeur:      [0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2,  3,  3,  3,  3,  3,  4,  4,  4,  4,  4,  5,  5,  5,  5,  5,  6,  6,  6,  6,  6,  7,  7,  7,  7,  7,  8,  8,  8]
};

/**
 * Calcule la valeur d'un Ka-élément selon le Ka global et son rang dans le Pentacle.
 * @param {number} ka
 * @param {"dominant"|"favorable"|"defavorable"|"mineur"|"majeur"} rang
 * @returns {number}
 */
NEPHILIM2E.calculerKaElementParRang = function (ka, rang) {
  const val = Math.max(0, Math.floor(Number(ka) || 0));
  if (val === 0) return 0;
  if (rang === "dominant") return val;

  const table = NEPHILIM2E.tableKaElements[rang];
  if (table && val < table.length) return table[val];

  const ratios = { favorable: 0.8, defavorable: 0.6, mineur: 0.4, majeur: 0.2 };
  return Math.max(1, Math.round(val * (ratios[rang] ?? 0.2)));
};

/**
 * Calcule les rôles et valeurs des 5 éléments du Pentacle à partir du Ka global,
 * du Dominant, du Neutre favorable et de l'Opposé mineur.
 */
NEPHILIM2E.calculerPentacle = function (ka, dominant, neutreFavorable, opposeMineur) {
  const domKey = NEPHILIM2E.kaElements[dominant] ? dominant : "feu";
  const domCfg = NEPHILIM2E.kaElements[domKey];

  const favKey = domCfg.neutres.includes(neutreFavorable) ? neutreFavorable : domCfg.neutres[0];
  const defKey = domCfg.neutres.find((k) => k !== favKey);

  const minKey = domCfg.opposes.includes(opposeMineur) ? opposeMineur : domCfg.opposes[0];
  const majKey = domCfg.opposes.find((k) => k !== minKey);

  const rangs = {
    [domKey]: { rang: "dominant",    label: "Dominant" },
    [favKey]: { rang: "favorable",   label: "Neutre fav." },
    [defKey]: { rang: "defavorable", label: "Neutre déf." },
    [minKey]: { rang: "mineur",      label: "Opposé min." },
    [majKey]: { rang: "majeur",      label: "Opposé maj." }
  };

  const valeurs = {};
  for (const [elemKey, info] of Object.entries(rangs)) {
    valeurs[elemKey] = NEPHILIM2E.calculerKaElementParRang(ka, info.rang);
  }

  return {
    dominant: domKey,
    neutreFavorable: favKey,
    neutreDefavorable: defKey,
    opposeMineur: minKey,
    opposeMajeur: majKey,
    rangs,
    valeurs
  };
};

/**
 * Caractéristiques du Simulacre (et Méta-caractéristiques du Nephilim).
 */
NEPHILIM2E.caracteristiques = {
  for: { label: "NEPHILIM2E.Caracteristiques.FOR", abbr: "FOR", element: "feu",   jetNom: "Effort" },
  con: { label: "NEPHILIM2E.Caracteristiques.CON", abbr: "CON", element: "terre", jetNom: "Résistance" },
  dex: { label: "NEPHILIM2E.Caracteristiques.DEX", abbr: "DEX", element: "eau",   jetNom: "Agilité" },
  int: { label: "NEPHILIM2E.Caracteristiques.INT", abbr: "INT", element: "air",   jetNom: "Idée" },
  cha: { label: "NEPHILIM2E.Caracteristiques.CHA", abbr: "CHA", element: "lune",  jetNom: "Persuasion" }
};

/**
 * Règles Cthulhu Hack : Échelle des Dés de Ressources et dégradation (sur 1-2).
 */
NEPHILIM2E.desRessources = {
  d12: { label: "d12", faces: 12, suivant: "d10" },
  d10: { label: "d10", faces: 10, suivant: "d8" },
  d8:  { label: "d8",  faces: 8,  suivant: "d6" },
  d6:  { label: "d6",  faces: 6,  suivant: "d4" },
  d4:  { label: "d4",  faces: 4,  suivant: "0" },
  "0": { label: "Épuisé (0)", faces: 0, suivant: "0" }
};

NEPHILIM2E.ressourcesCthulhu = {
  torches:  { label: "NEPHILIM2E.Ressources.Torches",  icon: "fa-solid fa-fire-flame-curved" },
  bagou:    { label: "NEPHILIM2E.Ressources.Bagou",    icon: "fa-solid fa-comments" },
  richesse: { label: "NEPHILIM2E.Ressources.Richesse", icon: "fa-solid fa-coins" },
  respect:  { label: "NEPHILIM2E.Ressources.Respect",  icon: "fa-solid fa-handshake" }
};

/**
 * Groupes de compétences et liste fixe officielle de la Fiche Nephilim 2E.
 */
NEPHILIM2E.groupesCompetences = {
  confrontation: {
    label: "NEPHILIM2E.Groupes.Confrontation",
    formuleBase: "FOR + DEX",
    physique: true,
    specialitesAutorisees: true,
    competences: [
      "acrobatie", "armesEpaule", "armesPoing", "artsMartiaux", "athletisme",
      "bagarre", "couteau", "equitation", "escalade", "escrime",
      "esquive", "jet", "melee", "nager", "tir"
    ]
  },
  savoir: {
    label: "NEPHILIM2E.Groupes.Savoir",
    formuleBase: "INT × 2",
    physique: false,
    specialitesAutorisees: true,
    competences: [
      "architecture", "astronomie", "droit", "geographie", "histoire",
      "humanites", "informatique", "mathematiques", "medecine", "mythesLegendes",
      "navigation", "physiqueChimie", "sInformer", "sciencesHomme", "sciencesNaturelles"
    ]
  },
  adaptation: {
    label: "NEPHILIM2E.Groupes.Adaptation",
    formuleBase: "CON + INT",
    physique: true,
    specialitesAutorisees: true,
    competences: [
      "decouvrir", "orientation", "pister", "survie", "vigilance"
    ]
  },
  societe: {
    label: "NEPHILIM2E.Groupes.Societe",
    formuleBase: "INT + CHA",
    physique: false,
    specialitesAutorisees: true,
    competences: [
      "baratin", "corruption", "debrouillardise", "eloquence", "empathie",
      "negoce", "politique", "usages"
    ]
  },
  arts: {
    label: "NEPHILIM2E.Groupes.Arts",
    formuleBase: "INT + CHA",
    physique: false,
    specialitesAutorisees: true,
    competences: [
      "chant", "comedie", "danse", "litterature", "musique", "peinture", "sculpture"
    ]
  },
  techniques: {
    label: "NEPHILIM2E.Groupes.Techniques",
    formuleBase: "INT + DEX",
    physique: true,
    specialitesAutorisees: true,
    competences: [
      "audiovisuel", "bricolage", "deguisement", "electronique",
      "falsification", "gestion", "mecanique", "premierSecours", "securite"
    ]
  },
  discretion: {
    label: "NEPHILIM2E.Groupes.Discretion",
    formuleBase: "DEX × 2",
    physique: true,
    specialitesAutorisees: true,
    competences: [
      "filature", "pickpocket", "seCacher", "silencieux"
    ]
  },
  tradition: {
    label: "NEPHILIM2E.Groupes.Tradition",
    formuleBase: "0",
    physique: false,
    specialitesAutorisees: true,
    competences: [
      "akasha", "alchimie", "analogie", "astrologie", "bohemiens",
      "cryptographie", "esoterisme", "histoireInvisible", "kabbale", "magie",
      "mysteres", "parapsychologie", "rituels", "roseCroix", "selenim",
      "synarchie", "tarologie", "templiers", "theologie"
    ]
  },
  langues: {
    label: "NEPHILIM2E.Groupes.Langues",
    formuleBase: "0",
    physique: false,
    specialitesAutorisees: true,
    competences: []
  }
};

/**
 * Échelle des 7 niveaux de santé Nephilim 2E.
 */
NEPHILIM2E.niveauxSante = {
  0: { label: "NEPHILIM2E.Sante.Indemne", malusBrut: 0, malusSoigne: 0, inconscient: false },
  1: { label: "NEPHILIM2E.Sante.Choque", malusBrut: -10, malusSoigne: 0, inconscient: false },
  2: { label: "NEPHILIM2E.Sante.LegerementBlesse", malusBrut: -20, malusSoigne: 0, inconscient: false },
  3: { label: "NEPHILIM2E.Sante.Blesse", malusBrut: -30, malusSoigne: -10, inconscient: false },
  4: { label: "NEPHILIM2E.Sante.GravementBlesse", malusBrut: -50, malusSoigne: -20, inconscient: false },
  5: { label: "NEPHILIM2E.Sante.Incapacite", malusBrut: -80, malusSoigne: -30, inconscient: false },
  6: { label: "NEPHILIM2E.Sante.MortellementBlesse", malusBrut: -100, malusSoigne: -50, inconscient: true }
};

/**
 * Sciences Occultes : Cercles de Magie, Kabbale et Alchimie.
 */
NEPHILIM2E.cerclesMagie = {
  basse: { label: "NEPHILIM2E.Magie.BasseMagie", multiplicateur: 3, uniteTemps: "passes" },
  haute: { label: "NEPHILIM2E.Magie.HauteMagie", multiplicateur: 2, uniteTemps: "minutes" },
  grandSecret: { label: "NEPHILIM2E.Magie.GrandSecret", multiplicateur: 1, uniteTemps: "heures" }
};

NEPHILIM2E.cerclesKabbale = {
  premier: { label: "NEPHILIM2E.Kabbale.PremierCercle", niveau: 1 },
  deuxieme: { label: "NEPHILIM2E.Kabbale.DeuxiemeCercle", niveau: 2 },
  troisieme: { label: "NEPHILIM2E.Kabbale.TroisiemeCercle", niveau: 3 }
};

NEPHILIM2E.cerclesAlchimie = {
  oeuvreNoir: { label: "NEPHILIM2E.Alchimie.OeuvreNoir", multiplicateur: 3, doses: 1 },
  oeuvreBlanc: { label: "NEPHILIM2E.Alchimie.OeuvreBlanc", multiplicateur: 2, doses: 2 },
  oeuvreRouge: { label: "NEPHILIM2E.Alchimie.OeuvreRouge", multiplicateur: 1, doses: 3 }
};

NEPHILIM2E.mondesKabbale = {
  sohar: "Sohar",
  zakai: "Zakaï",
  aresh: "Aresh",
  pachad: "Pachad",
  meborack: "Meborack"
};

/**
 * Éphémérides : Jours planétaires et Mois zodiacaux (Livre de base 2E, p. 173-176).
 */
NEPHILIM2E.joursPlanetaires = {
  lundi: { label: "Lundi (Lune — Lune)", planete: "Lune", element: "lune" },
  mardi: { label: "Mardi (Mars — Feu)", planete: "Mars", element: "feu" },
  mercredi: { label: "Mercredi (Mercure — Eau)", planete: "Mercure", element: "eau" },
  jeudi: { label: "Jeudi (Jupiter — Air)", planete: "Jupiter", element: "air" },
  vendredi: { label: "Vendredi (Vénus — Terre)", planete: "Vénus", element: "terre" },
  samedi: { label: "Samedi (Saturne — Orichalque)", planete: "Saturne", element: "orichalque" },
  dimanche: { label: "Dimanche (Soleil — Aléatoire)", planete: "Soleil", element: "soleil" }
};

NEPHILIM2E.moisZodiacaux = {
  belier: { label: "Bélier (Mars — Feu)", element: "feu" },
  taureau: { label: "Taureau (Vénus — Terre)", element: "terre" },
  gemeaux: { label: "Gémeaux (Mercure — Eau)", element: "eau" },
  cancer: { label: "Cancer (Lune — Lune)", element: "lune" },
  lion: { label: "Lion (Soleil — Aléatoire)", element: "soleil" },
  vierge: { label: "Vierge (Mercure — Eau)", element: "eau" },
  balance: { label: "Balance (Vénus — Terre)", element: "terre" },
  scorpion: { label: "Scorpion (Mars — Feu)", element: "feu" },
  sagittaire: { label: "Sagittaire (Jupiter — Air)", element: "air" },
  capricorne: { label: "Capricorne (Saturne — Orichalque)", element: "orichalque" },
  verseau: { label: "Verseau (Saturne — Orichalque)", element: "orichalque" },
  poissons: { label: "Poissons (Jupiter — Air)", element: "air" }
};

/**
 * Table d'Influence des Ka-éléments sur les Méta-caractéristiques (Livre de base 2E, p. 98).
 * 1-4: +1, 5-8: +2, 9-12: +3, 13-16: +4, 17-20: +5, 21-24: +6, 25-28: +7,
 * 29-39: +8, 40-49: +9, 50-59: +10, 60-79: +11, 80+: +12.
 * @param {number} kaValue
 * @returns {number}
 */
NEPHILIM2E.calculerBonusMeta = function (kaValue) {
  const v = Number(kaValue) || 0;
  if (v <= 0) return 0;
  if (v <= 28) return Math.ceil(v / 4);
  if (v <= 39) return 8;
  if (v <= 49) return 9;
  if (v <= 59) return 10;
  if (v <= 79) return 11;
  return 12;
};

/**
 * Table de Résolution Universelle (Livre de base 2E, p. 119).
 * @param {number} actif
 * @param {number} passif
 * @returns {number} Seuil de réussite en % (borné entre 5 et 95).
 */
NEPHILIM2E.calculerSeuilTU = function (actif, passif) {
  const a = Number(actif) || 0;
  const p = Number(passif) || 0;
  return Math.min(95, Math.max(5, 50 + (a - p) * 5));
};
