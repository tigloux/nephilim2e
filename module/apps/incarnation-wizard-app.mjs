import { INCARNATION_CATALOG, findCatalogEra } from "./incarnation-catalog.mjs";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

const SIMULACRE_COSTS = [2, 4, 6];

const SPELL_PACK_MAP = {
  sortilege: { systemPack: "nephilim2e.sortileges", worldPack: "world.nephilim2e-sortileges", label: "Magie — Sortilèges" },
  invocation: { systemPack: "nephilim2e.invocations", worldPack: "world.nephilim2e-invocations", label: "Kabbale — Invocations" },
  formule: { systemPack: "nephilim2e.formules", worldPack: "world.nephilim2e-formules", label: "Alchimie — Formules" }
};

const CERCLE_META = {
  // Magie
  basse: { order: 1, label: "1er Cercle — Basse Magie", isFirst: true },
  haute: { order: 2, label: "2e Cercle — Haute Magie", isFirst: false },
  grandSecret: { order: 3, label: "3e Cercle — Grand Secret", isFirst: false },
  // Kabbale
  premier: { order: 1, label: "1er Cercle — Sceaux", isFirst: true },
  deuxieme: { order: 2, label: "2e Cercle — Pentacles", isFirst: false },
  troisieme: { order: 3, label: "3e Cercle — Clés", isFirst: false },
  // Alchimie
  oeuvreNoir: { order: 1, label: "1er Cercle — Œuvre au Noir", isFirst: true },
  oeuvreBlanc: { order: 2, label: "2e Cercle — Œuvre au Blanc", isFirst: false },
  oeuvreRouge: { order: 3, label: "3e Cercle — Grand Œuvre", isFirst: false }
};

/**
 * Normalise une chaîne pour la comparaison de noms de compétences/spécialités.
 */
function _norm(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/**
 * Analyse un texte d'effet de niveau d'intrigue pour détecter les choix exclusifs ("ou")
 * et les emplacements de sorts / invocations / formules à sélectionner dans les compendiums.
 */
function _analyzeLevelChoices(intId, niveau, effectText) {
  const text = String(effectText || "");
  const key = `${intId}:${niveau}`;
  const result = {
    key,
    niveau,
    // Choix exclusif éventuel : "sort_ou_magie" | "magie_ou_kabbale" | null
    choiceKind: null,
    choiceSpellTypes: ["sortilege", "invocation", "formule"],
    choiceMagieVal: 10,
    // Emplacements de sorts fixes (non conditionnels au choix exclusif)
    fixedSlots: []
  };

  // 1. Cas "Un sort ou Magie +10 %" / "Un sortilège ou Magie +10 %"
  const mSortOuMagie = text.match(/Un\s+(sortil[èe]ge|sort)\s+ou\s+Magie\s*\+\s*(\d+)\s*%/i);
  if (mSortOuMagie) {
    result.choiceKind = "sort_ou_magie";
    result.choiceSpellTypes = /sortil[èe]ge/i.test(mSortOuMagie[1])
      ? ["sortilege"]
      : ["sortilege", "invocation", "formule"];
    result.choiceMagieVal = Number(mSortOuMagie[2]) || 10;
    return result;
  }

  // 2. Cas "Magie ou Kabbale +10 %"
  const mMagOuKab = text.match(/Magie\s+ou\s+Kabbale\s*\+\s*(\d+)\s*%/i);
  if (mMagOuKab) {
    result.choiceKind = "magie_ou_kabbale";
    result.choiceMagieVal = Number(mMagOuKab[1]) || 10;
  }

  // 2b. Cas "Mystères +10 % ou Selenim +10 %" / "Ésotérisme +10 % ou Akasha +10 %"
  const mSkillOuSkill = text.match(/(Myst[èe]res|[ÉE]sot[ée]risme)\s*\+\s*(\d+)\s*%\s+ou\s+(Selenim|Akasha)\s*\+\s*(\d+)\s*%/i);
  if (mSkillOuSkill) {
    result.choiceKind = "skill_ou_skill";
    result.skillA = { label: mSkillOuSkill[1], val: Number(mSkillOuSkill[2]) || 10 };
    result.skillB = { label: mSkillOuSkill[3], val: Number(mSkillOuSkill[4]) || 10 };
  }

  // 3. Emplacements de sorts / Focus
  const addSlots = (count, types, labelPrefix, firstCircleOnly = false) => {
    for (let i = 0; i < count; i++) {
      const suffix = count > 1 ? ` (${i + 1}/${count})` : "";
      result.fixedSlots.push({
        slotKey: `${key}:slot${result.fixedSlots.length}`,
        label: `${labelPrefix}${suffix}`,
        types,
        firstCircleOnly
      });
    }
  };

  // Focus composés spécifiques en premier
  if (/Focus\s*\(2\s*sortil[èe]ges\s*\+\s*1\s*invocation\)/i.test(text)) {
    addSlots(2, ["sortilege"], "Focus — Sortilège");
    addSlots(1, ["invocation"], "Focus — Invocation");
  } else if (/Focus\s*\(2\s*sortil[èe]ges\)/i.test(text)) {
    addSlots(2, ["sortilege"], "Focus — Sortilège");
  } else if (/Focus\s*\(2\s*invocations\)/i.test(text)) {
    addSlots(2, ["invocation"], "Focus — Invocation");
  } else if (/Focus\s*\(2\s*formules\)/i.test(text)) {
    addSlots(2, ["formule"], "Focus — Formule");
  } else if (/focus\s*\([^)]*2\s*sorts\s*de\s*1er\s*cercle\)/i.test(text)) {
    addSlots(2, ["sortilege", "invocation", "formule"], "Focus 1er cercle — Sort", true);
  } else if (/focus\s*\([^)]*2\s*sorts\)/i.test(text)) {
    addSlots(2, ["sortilege", "invocation", "formule"], "Focus — Sort");
  } else if (/sortil[èe]ge\s+ou\s+invocation/i.test(text)) {
    addSlots(1, ["sortilege", "invocation"], "Sortilège ou Invocation");
  } else if (/\bDeux\s+sortil[èe]ges\b/i.test(text)) {
    addSlots(2, ["sortilege"], "Sortilège");
  } else if (/\bDeux\s+sorts\b/i.test(text)) {
    addSlots(2, ["sortilege", "invocation", "formule"], "Sort au choix");
  } else {
    if (/\bun\s+sortil[èe]ge(?:\s+offensif)?\b/i.test(text)) {
      const label = /offensif/i.test(text) ? "Sortilège offensif" : "Sortilège";
      addSlots(1, ["sortilege"], label);
    }
    if (/\bune\s+invocation\b/i.test(text)) {
      addSlots(1, ["invocation"], "Invocation");
    }
    if (/\bune\s+formule\b/i.test(text)) {
      addSlots(1, ["formule"], "Formule");
    }
    if (/\bun\s+sort\b(?!il)/i.test(text)) {
      addSlots(1, ["sortilege", "invocation", "formule"], "Sort au choix");
    }
  }

  return result;
}

/**
 * Parse les effets textuels d'une ligne d'intrigue en tenant compte des choix faits par le joueur.
 */
function _parseIntrigueRewards(effectText, choiceMeta = null, userChoice = null) {
  const rewards = {
    skills: [],
    occult: [],
    kaDelta: 0,
    arcane: "",
    items: [],
    notes: []
  };
  const text = String(effectText || "");
  if (!text) return rewards;

  // +1 en Ka / Ka +1
  if (/\+1\s*en\s*ka\b|\bka\s*\+1\b/i.test(text)) {
    rewards.kaDelta += 1;
  }

  // Adoption par un Arcane
  const mArc = text.match(/Adoption par (?:l['’])?Arcane\s+([IVX0-9]+(?:\s*\([^)]+\))?|au choix)/i);
  if (mArc) {
    rewards.arcane = mArc[1].trim();
  }

  // Gestion des choix exclusifs ("ou") avant l'extraction générique des sciences occultes
  let textForOccult = text;
  if (choiceMeta?.choiceKind === "sort_ou_magie") {
    const picked = userChoice || "magie";
    if (picked === "magie") {
      rewards.occult.push({ science: "magie", val: choiceMeta.choiceMagieVal });
    }
    textForOccult = textForOccult.replace(/Un\s+(?:sortil[èe]ge|sort)\s+ou\s+Magie\s*\+\s*\d+\s*%/gi, "");
  } else if (choiceMeta?.choiceKind === "magie_ou_kabbale") {
    const picked = userChoice || "magie";
    rewards.occult.push({ science: picked === "kabbale" ? "kabbale" : "magie", val: choiceMeta.choiceMagieVal });
    textForOccult = textForOccult.replace(/Magie\s+ou\s+Kabbale\s*\+\s*\d+\s*%/gi, "");
  }

  let textForSkills = text;
  if (choiceMeta?.choiceKind === "skill_ou_skill") {
    const picked = userChoice || "skillA";
    const chosen = picked === "skillB" ? choiceMeta.skillB : choiceMeta.skillA;
    textForSkills = textForSkills.replace(
      /(Myst[èe]res|[ÉE]sot[ée]risme)\s*\+\s*\d+\s*%\s+ou\s+(Selenim|Akasha)\s*\+\s*\d+\s*%/gi,
      `${chosen.label} +${chosen.val} %`
    );
  }

  // Sciences occultes : Magie +10 %, Kabbale +10 %, Alchimie +10 %, (Une) science occulte +10 %
  const occPatterns = [
    { re: /Magie\s*\+\s*(\d+)\s*%(?!\s*\(Tradition\))/gi, science: "magie" },
    { re: /Kabbale\s*\+\s*(\d+)\s*%/gi, science: "kabbale" },
    { re: /Kabbale\s*-\s*(\d+)\s*%/gi, science: "kabbale", neg: true },
    { re: /Alchimie\s*\+\s*(\d+)\s*%/gi, science: "alchimie" },
    { re: /(?:Une\s+)?science\s+occulte\s*\+\s*(\d+)\s*%/gi, science: "choix" },
    { re: /Trois sciences occultes\s*\+\s*(\d+)\s*%/gi, science: "toutes" }
  ];
  for (const p of occPatterns) {
    let m;
    while ((m = p.re.exec(textForOccult)) !== null) {
      const val = Number(m[1]) * (p.neg ? -1 : 1);
      if (p.science === "toutes") {
        rewards.occult.push({ science: "magie", val }, { science: "kabbale", val }, { science: "alchimie", val });
      } else {
        rewards.occult.push({ science: p.science, val });
      }
    }
  }

  // Compétences de Tradition classiques
  const tradMap = [
    { re: /Histoire invisible\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "histoireInvisible", label: "Histoire invisible" },
    { re: /[ÉE]sot[ée]risme\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "esoterisme", label: "Ésotérisme" },
    { re: /Rituels\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "rituels", label: "Rituels" },
    { re: /Myst[èe]res\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "mysteres", label: "Mystères" },
    { re: /Templiers\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "templiers", label: "Templiers" },
    { re: /Rose\+Croix\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "roseCroix", label: "Rose+Croix" },
    { re: /Synarchie\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "synarchie", label: "Synarchie" },
    { re: /Selenim\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "selenim", label: "Selenim" },
    { re: /Boh[ée]miens\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "bohemiens", label: "Bohémiens" },
    { re: /Tarologie\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "tarologie", label: "Tarologie" },
    { re: /Astrologie\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "astrologie", label: "Astrologie" },
    { re: /Analogie\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "analogie", label: "Analogie" },
    { re: /Akasha\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "akasha", label: "Akasha" },
    { re: /Th[ée]ologie\s*\+\s*(\d+)\s*%/gi, group: "tradition", skill: "theologie", label: "Théologie" },
    { re: /Magie\s*\(Tradition\)\s*\+\s*(\d+)\s*%?/gi, group: "tradition", skill: "magie", label: "Magie (Tradition)" },
    { re: /Kabbale\s*\(Tradition\)\s*\+\s*(\d+)\s*%?/gi, group: "tradition", skill: "kabbale", label: "Kabbale (Tradition)" },
    { re: /Mythes\s*&\s*L[ée]gendes\s*\+\s*(\d+)\s*%/gi, group: "savoir", skill: "mythesLegendes", label: "Mythes & Légendes" },
    { re: /Politique\s*\+\s*(\d+)\s*%/gi, group: "societe", skill: "politique", label: "Politique" }
  ];
  for (const t of tradMap) {
    let m;
    while ((m = t.re.exec(textForSkills)) !== null) {
      rewards.skills.push({ group: t.group, skill: t.skill, label: t.label, val: Number(m[1]) });
    }
  }

  // Spécialité Dracomachie (Compagnon — Tradition)
  let mDraco;
  const dracoRe = /Dracomachie\s*\+\s*(\d+)\s*%/gi;
  while ((mDraco = dracoRe.exec(textForSkills)) !== null) {
    rewards.skills.push({ group: "tradition", spec: true, label: "Dracomachie", val: Number(mDraco[1]) });
  }

  // Spécialités Religion(...) et Arcanes majeurs(...)
  let mSpec;
  const relRe = /Religion\s*\(([^)]+)\)\s*\+\s*(\d+)\s*%/gi;
  while ((mSpec = relRe.exec(text)) !== null) {
    rewards.skills.push({ group: "tradition", spec: true, label: `Religion (${mSpec[1].trim()})`, val: Number(mSpec[2]) });
  }
  const arcRe = /Arcanes?\s*(?:Majeurs?\s*)?\(?([IVX0-9]+|Papesse)\)?\s*\+\s*(\d+)\s*%/gi;
  while ((mSpec = arcRe.exec(text)) !== null) {
    rewards.skills.push({ group: "tradition", spec: true, label: `Arcane Majeur (${mSpec[1].trim()})`, val: Number(mSpec[2]) });
  }

  // Mentions d'objets/sorts
  if (/focus/i.test(text)) rewards.items.push("Focus");
  if (/artefact/i.test(text)) rewards.items.push("Artefact");
  if (/tatouage/i.test(text)) rewards.items.push("Tatouage magique");
  if (/sortil[èe]ge|invocation|formule|un sort|deux sorts/i.test(text)) rewards.notes.push(text);

  return rewards;
}

/**
 * Assistant interactif de création / édition d'Incarnation (Nephilim 2E — Foundry V14).
 * Supporte le mode Création standard (2d6), le mode Nephilim préexistant (saisie libre),
 * les choix exclusifs ("Un sort ou Magie +10 %", "Magie ou Kabbale +10 %")
 * et la sélection directe des sorts depuis les Compendiums.
 */
export class IncarnationWizardApp extends HandlebarsApplicationMixin(ApplicationV2) {
  #spellIndexCache = null;

  /**
   * @param {NephilimActor} actor
   * @param {NephilimItem|null} [item=null] Item incarnation existant ou nouvellement déposé.
   */
  constructor(actor, item = null, options = {}) {
    super(options);
    this.actor = actor;
    this.item = item;

    const matchedEra = item ? findCatalogEra(item.name, item.system?.epoque) : INCARNATION_CATALOG[0];
    this.wizardState = {
      mode: "creation", // "creation" | "preexistant"
      eraId: matchedEra ? matchedEra.id : "custom",
      customName: item?.name || "Nouvelle Incarnation",
      customEpoque: item?.system?.epoque || "",
      customSimulacre: item?.system?.simulacre || "",

      vecu: Number(item?.system?.vecu) || 0,
      sapience: Number(item?.system?.sapience) || 0,
      effetMnemos: Number(item?.system?.effetMnemos) || 0,

      // Simulacres choisis : Map<simId, { doubled: Set<string>, options: Set<string> }>
      selectedSims: new Map(),

      // Intrigues choisies : Map<intId, { niveau: number, staseRoll: number|null, staseEvitee: boolean }>
      selectedIntrigues: new Map(),

      // Choix exclusifs par niveau d'intrigue : Map<`${intId}:${niveau}`, "magie"|"sort"|"kabbale">
      levelChoices: new Map(),

      // Sorts sélectionnés dans les compendiums : Map<slotKey, uuid>
      spellPicks: new Map(),

      // Options Sapience transverses
      creerRefuge: false,
      retrouverRefuge: false,
      creerFraternite: false,

      // Choix science occulte libre ("Une science occulte +10%")
      scienceLibre: "magie",
      cercleMagie: "basse",
      cercleKabbale: "premier",
      cercleAlchimie: "oeuvreNoir",

      // Stase / Artefact / Akasha tirés ou choisis
      staseChoisie: "",
      artefactChoisi: "",
      akashaChoisi: "",
      arcaneChoisi: "",

      // Options d'application sur la fiche
      appliquerKa: true,
      appliquerBonus: true,
      creerItemsEquipement: true
    };
  }

  /** @override */
  static DEFAULT_OPTIONS = {
    id: "nephilim2e-incarnation-wizard",
    classes: ["nephilim2e", "incarnation-wizard"],
    position: {
      width: 820,
      height: 780
    },
    window: {
      title: "Assistant d'Incarnation — Nephilim 2E",
      icon: "fa-solid fa-hourglass-half",
      resizable: true
    },
    actions: {
      setMode: IncarnationWizardApp.#onSetMode,
      rollVecu: IncarnationWizardApp.#onRollVecu,
      rollSapience: IncarnationWizardApp.#onRollSapience,
      toggleSimulacre: IncarnationWizardApp.#onToggleSimulacre,
      toggleBaseDouble: IncarnationWizardApp.#onToggleBaseDouble,
      toggleOptionSkill: IncarnationWizardApp.#onToggleOptionSkill,
      setIntrigueLevel: IncarnationWizardApp.#onSetIntrigueLevel,
      setLevelChoice: IncarnationWizardApp.#onSetLevelChoice,
      rollStaseCheck: IncarnationWizardApp.#onRollStaseCheck,
      toggleEviterStase: IncarnationWizardApp.#onToggleEviterStase,
      rollTableD6: IncarnationWizardApp.#onRollTableD6,
      applyIncarnation: IncarnationWizardApp.#onApplyIncarnation,
      cancelWizard: IncarnationWizardApp.#onCancelWizard
    }
  };

  /** @override */
  static PARTS = {
    main: {
      template: "systems/nephilim2e/templates/apps/incarnation-wizard.hbs",
      scrollable: [""]
    }
  };

  get currentEra() {
    if (this.wizardState.eraId === "custom") return null;
    return INCARNATION_CATALOG.find((e) => e.id === this.wizardState.eraId) ?? null;
  }

  /**
   * Charge (avec mise en cache) l'index des sorts, invocations et formules depuis les Compendiums
   * (système puis monde, puis Items du monde en dernier recours).
   */
  async #getSpellIndex() {
    if (this.#spellIndexCache) return this.#spellIndexCache;

    const indexByType = { sortilege: [], invocation: [], formule: [] };
    const cfg = CONFIG.NEPHILIM2E;

    for (const [type, meta] of Object.entries(SPELL_PACK_MAP)) {
      const seenNames = new Set();
      const entries = [];

      const candidatePacks = [
        game.packs.get(meta.systemPack),
        game.packs.get(meta.worldPack)
      ].filter(Boolean);

      for (const pack of candidatePacks) {
        const idx = await pack.getIndex({ fields: ["system.cercle", "system.seuil", "system.element"] });
        for (const doc of idx.values()) {
          if (doc.type !== type || seenNames.has(doc.name)) continue;
          seenNames.add(doc.name);
          const cercleKey = doc.system?.cercle || (type === "sortilege" ? "basse" : type === "invocation" ? "premier" : "oeuvreNoir");
          const cMeta = CERCLE_META[cercleKey] ?? { order: 1, label: cercleKey, isFirst: true };
          const elKey = doc.system?.element || "";
          const elLabel = cfg?.kaElements?.[elKey] ? game.i18n.localize(cfg.kaElements[elKey].label) : elKey;
          const seuil = Number(doc.system?.seuil) || 0;
          entries.push({
            uuid: doc.uuid,
            name: doc.name,
            type,
            cercle: cercleKey,
            cercleOrder: cMeta.order,
            cercleLabel: cMeta.label,
            isFirstCircle: cMeta.isFirst,
            seuil,
            elementLabel: elLabel,
            displayLabel: `[${seuil}%] ${doc.name}${elLabel ? ` (${elLabel})` : ""}`
          });
        }
        if (entries.length > 0) break;
      }

      // Fallback sur les Items du monde si les compendiums ne sont pas encore peuplés
      if (entries.length === 0) {
        for (const doc of game.items.filter((i) => i.type === type)) {
          if (seenNames.has(doc.name)) continue;
          seenNames.add(doc.name);
          const cercleKey = doc.system?.cercle || (type === "sortilege" ? "basse" : type === "invocation" ? "premier" : "oeuvreNoir");
          const cMeta = CERCLE_META[cercleKey] ?? { order: 1, label: cercleKey, isFirst: true };
          const elKey = doc.system?.element || "";
          const elLabel = cfg?.kaElements?.[elKey] ? game.i18n.localize(cfg.kaElements[elKey].label) : elKey;
          const seuil = Number(doc.system?.seuil) || 0;
          entries.push({
            uuid: doc.uuid,
            name: doc.name,
            type,
            cercle: cercleKey,
            cercleOrder: cMeta.order,
            cercleLabel: cMeta.label,
            isFirstCircle: cMeta.isFirst,
            seuil,
            elementLabel: elLabel,
            displayLabel: `[${seuil}%] ${doc.name}${elLabel ? ` (${elLabel})` : ""}`
          });
        }
      }

      entries.sort((a, b) => {
        if (a.cercleOrder !== b.cercleOrder) return a.cercleOrder - b.cercleOrder;
        if (a.seuil !== b.seuil) return a.seuil - b.seuil;
        return a.name.localeCompare(b.name, "fr");
      });

      indexByType[type] = entries;
    }

    this.#spellIndexCache = indexByType;
    return indexByType;
  }

  /**
   * Construit les groupes d'options (<optgroup>) pour un sélecteur de sort donné.
   */
  #buildSpellGroups(spellIndex, allowedTypes, firstCircleOnly, selectedUuid) {
    const groups = [];
    for (const type of allowedTypes) {
      const list = (spellIndex[type] ?? []).filter((sp) => !firstCircleOnly || sp.isFirstCircle);
      if (!list.length) continue;

      const byCercle = new Map();
      for (const sp of list) {
        const gLabel = allowedTypes.length > 1
          ? `${SPELL_PACK_MAP[type].label} — ${sp.cercleLabel}`
          : sp.cercleLabel;
        if (!byCercle.has(gLabel)) byCercle.set(gLabel, []);
        byCercle.get(gLabel).push({
          uuid: sp.uuid,
          label: sp.displayLabel,
          selected: sp.uuid === selectedUuid
        });
      }

      for (const [label, options] of byCercle.entries()) {
        groups.push({ label, options });
      }
    }
    return groups;
  }

  /** Calcule les coûts Vécu et Sapience actuels. */
  #computeBudgets() {
    let vecuSpent = 0;
    const simIds = Array.from(this.wizardState.selectedSims.keys());
    simIds.forEach((simId, idx) => {
      vecuSpent += SIMULACRE_COSTS[idx] ?? 6;
      const sel = this.wizardState.selectedSims.get(simId);
      vecuSpent += sel.doubled.size + sel.options.size;
    });

    const era = this.currentEra;
    let sapienceSpent = 0;
    if (era) {
      for (const [intId, sel] of this.wizardState.selectedIntrigues.entries()) {
        if (sel.niveau > 0) {
          const intr = era.intrigues.find((i) => i.id === intId);
          if (intr) sapienceSpent += intr.cout;
          if (sel.staseEvitee) sapienceSpent += 1;
        }
      }
    }
    if (this.wizardState.creerRefuge) sapienceSpent += 1;
    if (this.wizardState.retrouverRefuge) sapienceSpent += 1;
    if (this.wizardState.creerFraternite) sapienceSpent += 1;

    return {
      vecuSpent,
      vecuRemaining: this.wizardState.vecu - vecuSpent,
      sapienceSpent,
      sapienceRemaining: this.wizardState.sapience - sapienceSpent
    };
  }

  /** Agrège tous les bonus sélectionnés (simulacres + intrigues + choix + sorts). */
  #collectSummary(spellIndex = null) {
    const era = this.currentEra;
    const skillTotals = new Map();
    const addSkill = (sk) => {
      const k = sk.spec ? `spec:${sk.group}:${_norm(sk.label)}` : `std:${sk.group}:${sk.skill}`;
      const existing = skillTotals.get(k);
      if (existing) existing.val += sk.val;
      else skillTotals.set(k, { ...sk });
    };

    const simNames = [];
    if (era) {
      for (const [simId, sel] of this.wizardState.selectedSims.entries()) {
        const sim = era.simulacres.find((s) => s.id === simId);
        if (!sim) continue;
        simNames.push(sim.nom);
        for (const sk of sim.base) {
          addSkill(sk);
          if (sel.doubled.has(sk.label)) addSkill(sk);
        }
        for (const sk of sim.options) {
          if (sel.options.has(sk.label)) addSkill(sk);
        }
      }
    } else if (this.wizardState.customSimulacre) {
      simNames.push(this.wizardState.customSimulacre);
    }

    const occultTotals = { magie: 0, kabbale: 0, alchimie: 0, choix: 0 };
    let kaBonus = 0;
    let detectedArcane = "";
    const intrigueLogs = [];
    const grantedNotes = [];
    const activeSlotKeys = new Set();

    if (era) {
      for (const [intId, sel] of this.wizardState.selectedIntrigues.entries()) {
        if (sel.niveau <= 0) continue;
        const intr = era.intrigues.find((i) => i.id === intId);
        if (!intr) continue;
        const gained = [];
        for (let i = 0; i < Math.min(sel.niveau, intr.niveaux.length); i++) {
          const lvl = intr.niveaux[i];
          const choiceMeta = _analyzeLevelChoices(intId, lvl.niveau, lvl.effet);
          const defaultChoice = choiceMeta.choiceKind === "skill_ou_skill" ? "skillA" : (choiceMeta.choiceKind ? "magie" : null);
          const userChoice = this.wizardState.levelChoices.get(choiceMeta.key) || defaultChoice;

          if (choiceMeta.choiceKind === "sort_ou_magie" && userChoice === "sort") {
            activeSlotKeys.add(`${choiceMeta.key}:choiceSpell`);
          }
          for (const sl of choiceMeta.fixedSlots) {
            activeSlotKeys.add(sl.slotKey);
          }

          gained.push(lvl.effet);
          const rew = _parseIntrigueRewards(lvl.effet, choiceMeta, userChoice);
          for (const sk of rew.skills) addSkill(sk);
          for (const oc of rew.occult) occultTotals[oc.science] += oc.val;
          kaBonus += rew.kaDelta;
          if (rew.arcane) detectedArcane = rew.arcane;
          for (const n of rew.notes) grantedNotes.push(n);
        }
        intrigueLogs.push({
          nom: intr.nom,
          niveau: sel.niveau,
          effets: gained.join(" ; ")
        });
      }
    }

    // Collecte des sorts choisis dans les emplacements actifs
    const selectedSpells = [];
    const allSpellMap = new Map();
    if (spellIndex) {
      for (const list of Object.values(spellIndex)) {
        for (const sp of list) allSpellMap.set(sp.uuid, sp);
      }
    }
    for (const slotKey of activeSlotKeys) {
      const uuid = this.wizardState.spellPicks.get(slotKey);
      if (uuid) {
        const meta = allSpellMap.get(uuid);
        selectedSpells.push({ uuid, name: meta?.name ?? uuid });
      }
    }

    return {
      simNames,
      skills: Array.from(skillTotals.values()).sort((a, b) => a.label.localeCompare(b.label, "fr")),
      occultTotals,
      kaBonus,
      detectedArcane,
      intrigueLogs,
      grantedNotes,
      selectedSpells,
      activeSlotKeys
    };
  }

  /** @override */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const era = this.currentEra;
    const isPreexistant = this.wizardState.mode === "preexistant";
    const spellIndex = await this.#getSpellIndex();
    const budgets = this.#computeBudgets();
    const summary = this.#collectSummary(spellIndex);

    context.actor = this.actor;
    context.state = this.wizardState;
    context.isPreexistant = isPreexistant;
    context.isCreation = !isPreexistant;
    context.culturePreview = (Number(this.wizardState.vecu) || 0) * 3;
    context.budgets = budgets;
    context.vecuOver = !isPreexistant && budgets.vecuRemaining < 0;
    context.sapienceOver = !isPreexistant && budgets.sapienceRemaining < 0;

    context.eraChoices = [
      ...INCARNATION_CATALOG.map((e) => ({ id: e.id, label: `${e.name} — ${e.epoque}`, selected: e.id === this.wizardState.eraId })),
      { id: "custom", label: "— Époque personnalisée / libre —", selected: this.wizardState.eraId === "custom" }
    ];

    context.era = era;
    if (era) {
      const selectedSimOrder = Array.from(this.wizardState.selectedSims.keys());
      context.simulacres = era.simulacres.map((sim) => {
        const orderIdx = selectedSimOrder.indexOf(sim.id);
        const isSelected = orderIdx !== -1;
        const sel = this.wizardState.selectedSims.get(sim.id);
        const nextCost = SIMULACRE_COSTS[selectedSimOrder.length] ?? 6;
        return {
          ...sim,
          isSelected,
          costDisplay: isSelected ? (SIMULACRE_COSTS[orderIdx] ?? 6) : nextCost,
          base: sim.base.map((sk) => ({
            ...sk,
            isDoubled: Boolean(sel?.doubled.has(sk.label))
          })),
          options: sim.options.map((sk) => ({
            ...sk,
            isChosen: Boolean(sel?.options.has(sk.label))
          }))
        };
      });

      context.intrigues = era.intrigues.map((intr) => {
        const sel = this.wizardState.selectedIntrigues.get(intr.id) ?? { niveau: 0, staseRoll: null, staseEvitee: false };
        const activeLvl = sel.niveau > 0 ? intr.niveaux[sel.niveau - 1] : null;
        const staseTriggered = activeLvl && sel.staseRoll !== null && sel.staseRoll <= activeLvl.staseMax;

        // Construire les choix interactifs & sélecteurs de sorts pour les niveaux actifs
        const activeDecisions = [];
        for (let i = 0; i < Math.min(sel.niveau, intr.niveaux.length); i++) {
          const lvl = intr.niveaux[i];
          const meta = _analyzeLevelChoices(intr.id, lvl.niveau, lvl.effet);
          if (!meta.choiceKind && meta.fixedSlots.length === 0) continue;

          const currentChoice = this.wizardState.levelChoices.get(meta.key) || (meta.choiceKind === "skill_ou_skill" ? "skillA" : "magie");
          const spellSelectors = [];

          if (meta.choiceKind === "sort_ou_magie" && currentChoice === "sort") {
            const slotKey = `${meta.key}:choiceSpell`;
            const pickedUuid = this.wizardState.spellPicks.get(slotKey) || "";
            const groups = this.#buildSpellGroups(spellIndex, meta.choiceSpellTypes, false, pickedUuid);
            spellSelectors.push({
              slotKey,
              label: meta.choiceSpellTypes.length === 1 ? "Sortilège choisi" : "Sort choisi",
              groups,
              hasOptions: groups.length > 0
            });
          }

          for (const sl of meta.fixedSlots) {
            const pickedUuid = this.wizardState.spellPicks.get(sl.slotKey) || "";
            const groups = this.#buildSpellGroups(spellIndex, sl.types, sl.firstCircleOnly, pickedUuid);
            spellSelectors.push({
              slotKey: sl.slotKey,
              label: sl.label,
              groups,
              hasOptions: groups.length > 0
            });
          }

          activeDecisions.push({
            key: meta.key,
            niveau: lvl.niveau,
            isSortOuMagie: meta.choiceKind === "sort_ou_magie",
            isMagieOuKabbale: meta.choiceKind === "magie_ou_kabbale",
            isSkillOuSkill: meta.choiceKind === "skill_ou_skill",
            choiceMagieVal: meta.choiceMagieVal,
            skillALabel: meta.skillA ? `${meta.skillA.label} +${meta.skillA.val}%` : "",
            skillBLabel: meta.skillB ? `${meta.skillB.label} +${meta.skillB.val}%` : "",
            pickedMagie: currentChoice === "magie",
            pickedSort: currentChoice === "sort",
            pickedKabbale: currentChoice === "kabbale",
            pickedSkillA: currentChoice === "skillA",
            pickedSkillB: currentChoice === "skillB",
            sortBtnLabel: meta.choiceSpellTypes.length === 1 ? "Choisir un sortilège" : "Choisir un sort",
            spellSelectors
          });
        }

        return {
          ...intr,
          niveauActuel: sel.niveau,
          staseRoll: sel.staseRoll,
          staseEvitee: sel.staseEvitee,
          staseTriggered,
          staseMax: activeLvl?.staseMax ?? 0,
          activeDecisions,
          niveaux: intr.niveaux.map((lvl) => ({
            ...lvl,
            isActive: lvl.niveau <= sel.niveau,
            isSelectedLevel: lvl.niveau === sel.niveau
          }))
        };
      });
    } else {
      context.simulacres = [];
      context.intrigues = [];
    }

    context.summary = summary;
    context.hasScienceChoice = summary.occultTotals.choix > 0;
    context.hasOccultPreview = (
      summary.occultTotals.magie !== 0 ||
      summary.occultTotals.kabbale !== 0 ||
      summary.occultTotals.alchimie !== 0 ||
      summary.occultTotals.choix !== 0
    );
    context.arcaneDisplay = this.wizardState.arcaneChoisi || summary.detectedArcane;

    return context;
  }

  /** @override */
  _onRender(context, options) {
    super._onRender(context, options);
    const root = this.element;
    if (!root) return;

    const bindInput = (selector, handler) => {
      const el = root.querySelector(selector);
      if (el) el.addEventListener("change", handler);
    };

    bindInput("select[name='eraId']", (e) => {
      this.wizardState.eraId = e.currentTarget.value;
      this.wizardState.selectedSims.clear();
      this.wizardState.selectedIntrigues.clear();
      this.wizardState.levelChoices.clear();
      this.wizardState.spellPicks.clear();
      this.wizardState.staseChoisie = "";
      this.wizardState.artefactChoisi = "";
      this.wizardState.akashaChoisi = "";
      this.render();
    });

    bindInput("input[name='vecu']", (e) => {
      this.wizardState.vecu = Math.max(0, Number(e.currentTarget.value) || 0);
      this.render();
    });

    bindInput("input[name='sapience']", (e) => {
      this.wizardState.sapience = Math.max(0, Number(e.currentTarget.value) || 0);
      this.render();
    });

    bindInput("input[name='effetMnemos']", (e) => {
      this.wizardState.effetMnemos = Math.max(0, Number(e.currentTarget.value) || 0);
    });

    bindInput("input[name='customName']", (e) => { this.wizardState.customName = e.currentTarget.value; });
    bindInput("input[name='customEpoque']", (e) => { this.wizardState.customEpoque = e.currentTarget.value; });
    bindInput("input[name='customSimulacre']", (e) => { this.wizardState.customSimulacre = e.currentTarget.value; });

    bindInput("input[name='creerRefuge']", (e) => { this.wizardState.creerRefuge = e.currentTarget.checked; this.render(); });
    bindInput("input[name='retrouverRefuge']", (e) => { this.wizardState.retrouverRefuge = e.currentTarget.checked; this.render(); });
    bindInput("input[name='creerFraternite']", (e) => { this.wizardState.creerFraternite = e.currentTarget.checked; this.render(); });

    bindInput("select[name='scienceLibre']", (e) => { this.wizardState.scienceLibre = e.currentTarget.value; });
    bindInput("select[name='cercleMagie']", (e) => { this.wizardState.cercleMagie = e.currentTarget.value; });
    bindInput("select[name='cercleKabbale']", (e) => { this.wizardState.cercleKabbale = e.currentTarget.value; });
    bindInput("select[name='cercleAlchimie']", (e) => { this.wizardState.cercleAlchimie = e.currentTarget.value; });

    bindInput("input[name='staseChoisie']", (e) => { this.wizardState.staseChoisie = e.currentTarget.value; });
    bindInput("input[name='artefactChoisi']", (e) => { this.wizardState.artefactChoisi = e.currentTarget.value; });
    bindInput("input[name='akashaChoisi']", (e) => { this.wizardState.akashaChoisi = e.currentTarget.value; });
    bindInput("input[name='arcaneChoisi']", (e) => { this.wizardState.arcaneChoisi = e.currentTarget.value; });

    bindInput("input[name='appliquerKa']", (e) => { this.wizardState.appliquerKa = e.currentTarget.checked; });
    bindInput("input[name='appliquerBonus']", (e) => { this.wizardState.appliquerBonus = e.currentTarget.checked; });
    bindInput("input[name='creerItemsEquipement']", (e) => { this.wizardState.creerItemsEquipement = e.currentTarget.checked; });

    // Sélecteurs de sorts depuis les Compendiums
    root.querySelectorAll("select.wizard-spell-select").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        const slotKey = e.currentTarget.dataset.slotKey;
        const uuid = e.currentTarget.value;
        if (!slotKey) return;
        if (uuid) this.wizardState.spellPicks.set(slotKey, uuid);
        else this.wizardState.spellPicks.delete(slotKey);
        this.render();
      });
    });
  }

  /* -------------------------------------------- */
  /* Actions                                      */
  /* -------------------------------------------- */

  static async #onSetMode(event, target) {
    const mode = target.dataset.mode;
    if (mode !== "creation" && mode !== "preexistant") return;
    this.wizardState.mode = mode;
    this.wizardState.appliquerKa = (mode === "creation");
    this.render();
  }

  static async #onRollVecu() {
    const roll = await new Roll("2d6").evaluate();
    this.wizardState.vecu = roll.total;
    ui.notifications.info(`Vécu tiré : ${roll.total} (Culture ${roll.total * 3}%)`);
    this.render();
  }

  static async #onRollSapience() {
    const roll = await new Roll("2d6").evaluate();
    this.wizardState.sapience = roll.total;
    ui.notifications.info(`Sapience tirée : ${roll.total}`);
    this.render();
  }

  static async #onToggleSimulacre(event, target) {
    const simId = target.dataset.simId;
    if (!simId) return;
    if (this.wizardState.selectedSims.has(simId)) {
      this.wizardState.selectedSims.delete(simId);
    } else {
      if (this.wizardState.mode === "creation" && this.wizardState.selectedSims.size >= 3) {
        return ui.notifications.warn("Maximum 3 simulacres par époque en mode Création standard.");
      }
      this.wizardState.selectedSims.set(simId, { doubled: new Set(), options: new Set() });
    }
    this.render();
  }

  static async #onToggleBaseDouble(event, target) {
    const { simId, label } = target.dataset;
    const sel = this.wizardState.selectedSims.get(simId);
    if (!sel || !label) return;
    if (sel.doubled.has(label)) sel.doubled.delete(label);
    else sel.doubled.add(label);
    this.render();
  }

  static async #onToggleOptionSkill(event, target) {
    const { simId, label } = target.dataset;
    const sel = this.wizardState.selectedSims.get(simId);
    if (!sel || !label) return;
    if (sel.options.has(label)) sel.options.delete(label);
    else sel.options.add(label);
    this.render();
  }

  static async #onSetIntrigueLevel(event, target) {
    const intId = target.dataset.intId;
    const niveau = Number(target.dataset.niveau) || 0;
    if (!intId) return;
    const prev = this.wizardState.selectedIntrigues.get(intId) ?? { niveau: 0, staseRoll: null, staseEvitee: false };
    if (prev.niveau === niveau) {
      this.wizardState.selectedIntrigues.delete(intId);
    } else {
      this.wizardState.selectedIntrigues.set(intId, { niveau, staseRoll: null, staseEvitee: false });
    }
    this.render();
  }

  static async #onSetLevelChoice(event, target) {
    const { decisionKey, choice } = target.dataset;
    if (!decisionKey || !choice) return;
    this.wizardState.levelChoices.set(decisionKey, choice);
    this.render();
  }

  static async #onRollStaseCheck(event, target) {
    const intId = target.dataset.intId;
    const sel = this.wizardState.selectedIntrigues.get(intId);
    const era = this.currentEra;
    const intr = era?.intrigues.find((i) => i.id === intId);
    if (!sel || !intr || sel.niveau <= 0) return;

    const lvl = intr.niveaux[sel.niveau - 1];
    const roll = await new Roll("1d6").evaluate();
    sel.staseRoll = roll.total;
    sel.staseEvitee = false;

    if (roll.total <= lvl.staseMax) {
      ui.notifications.warn(
        `${intr.nom} — Jet 1d6 = ${roll.total} (fourchette ${lvl.stase}) : Remise en stase ! Dépensez 1 pt de Sapience pour l'éviter ou convertissez la moitié restante en Effet Mnémos.`
      );
    } else {
      ui.notifications.info(`${intr.nom} — Jet 1d6 = ${roll.total} (fourchette ${lvl.stase}) : Remise en stase évitée !`);
    }
    this.render();
  }

  static async #onToggleEviterStase(event, target) {
    const intId = target.dataset.intId;
    const sel = this.wizardState.selectedIntrigues.get(intId);
    if (!sel) return;
    sel.staseEvitee = !sel.staseEvitee;
    this.render();
  }

  static async #onRollTableD6(event, target) {
    const tableKey = target.dataset.table;
    const era = this.currentEra;
    const rows = era?.[tableKey];
    if (!rows?.length) return;
    const roll = await new Roll("1d6").evaluate();
    const match = rows.find((r) => roll.total >= r.min && roll.total <= r.max) ?? rows[0];
    if (tableKey === "stases") this.wizardState.staseChoisie = match.label;
    if (tableKey === "artefacts") this.wizardState.artefactChoisi = match.label;
    if (tableKey === "akasha") this.wizardState.akashaChoisi = match.label;
    ui.notifications.info(`Tirage 1d6 = ${roll.total} → ${match.label}`);
    this.render();
  }

  static async #onCancelWizard() {
    await this.close();
  }

  static async #onApplyIncarnation() {
    const actor = this.actor;
    const era = this.currentEra;
    const spellIndex = await this.#getSpellIndex();
    const summary = this.#collectSummary(spellIndex);

    const incName = era ? era.name : (this.wizardState.customName || "Incarnation");
    const incEpoque = era ? era.epoque : this.wizardState.customEpoque;
    const simLabel = summary.simNames.join(", ") || this.wizardState.customSimulacre || "";

    // 1. Préparer le bloc récapitulatif HTML pour l'item incarnation
    const recapParts = [];
    recapParts.push(`<div class="incarnation-wizard-recap">`);
    recapParts.push(`<p><strong>Mode :</strong> ${this.wizardState.mode === "preexistant" ? "Nephilim préexistant (saisie libre)" : "Création standard (2d6)"}</p>`);
    if (simLabel) recapParts.push(`<p><strong>Simulacre(s) :</strong> ${simLabel}</p>`);
    if (summary.skills.length) {
      recapParts.push(`<p><strong>Compétences acquises :</strong> ${summary.skills.map((s) => `${s.label} +${s.val}%`).join(", ")}</p>`);
    }
    if (summary.selectedSpells.length) {
      recapParts.push(`<p><strong>Sorts acquis :</strong> ${summary.selectedSpells.map((s) => s.name).join(", ")}</p>`);
    }
    if (summary.intrigueLogs.length) {
      const lis = summary.intrigueLogs.map((l) => `<li><strong>${l.nom} (niv. ${l.niveau}) :</strong> ${l.effets}</li>`).join("");
      recapParts.push(`<p><strong>Intrigues occultes :</strong></p><ul>${lis}</ul>`);
    }
    if (this.wizardState.staseChoisie) recapParts.push(`<p><strong>Stase :</strong> ${this.wizardState.staseChoisie}</p>`);
    if (this.wizardState.artefactChoisi) recapParts.push(`<p><strong>Artefact / Tatouage :</strong> ${this.wizardState.artefactChoisi}</p>`);
    if (this.wizardState.akashaChoisi) recapParts.push(`<p><strong>Akasha :</strong> ${this.wizardState.akashaChoisi}</p>`);
    if (this.wizardState.creerRefuge) recapParts.push(`<p><strong>Refuge :</strong> Créé durant cette incarnation</p>`);
    if (this.wizardState.creerFraternite) recapParts.push(`<p><strong>Fraternité :</strong> Constituée durant cette incarnation</p>`);
    recapParts.push(`</div><hr/>`);

    const existingDesc = this.item?.system?.description ?? "";
    const cleanedDesc = existingDesc.replace(/<div class="incarnation-wizard-recap">[\s\S]*?<\/div><hr\/?>/i, "");
    const newDescription = recapParts.join("") + cleanedDesc;

    const itemPayload = {
      name: incName,
      "system.epoque": incEpoque,
      "system.simulacre": simLabel,
      "system.vecu": Number(this.wizardState.vecu) || 0,
      "system.sapience": Number(this.wizardState.sapience) || 0,
      "system.effetMnemos": Number(this.wizardState.effetMnemos) || 0,
      "system.description": newDescription
    };

    if (this.item) {
      await this.item.update(itemPayload);
    } else {
      const [created] = await actor.createEmbeddedDocuments("Item", [{
        name: incName,
        type: "incarnation",
        img: "icons/sundries/scrolls/scroll-bound-gold-tan.webp",
        system: {
          epoque: incEpoque,
          simulacre: simLabel,
          vecu: Number(this.wizardState.vecu) || 0,
          sapience: Number(this.wizardState.sapience) || 0,
          effetMnemos: Number(this.wizardState.effetMnemos) || 0,
          description: newDescription
        }
      }]);
      this.item = created;
    }

    // 2. Mise à jour de l'acteur Nephilim
    const actorUpdate = {};

    if (this.wizardState.appliquerKa) {
      const kaActuel = Number(actor.system.ka?.valeur) || 20;
      const kaFinal = Math.max(1, kaActuel - 2 + (this.wizardState.appliquerBonus ? summary.kaBonus : 0));
      actorUpdate["system.ka.valeur"] = kaFinal;
    } else if (this.wizardState.appliquerBonus && summary.kaBonus > 0) {
      const kaActuel = Number(actor.system.ka?.valeur) || 20;
      actorUpdate["system.ka.valeur"] = kaActuel + summary.kaBonus;
    }

    if (this.wizardState.appliquerBonus) {
      // Compétences standards & spécialités
      const specs = foundry.utils.deepClone(actor.system.specialites ?? []);
      for (const sk of summary.skills) {
        if (!sk.spec && sk.skill && actor.system.competences?.[sk.group]?.[sk.skill]) {
          const path = `system.competences.${sk.group}.${sk.skill}.nephilim`;
          const baseVal = path in actorUpdate
            ? actorUpdate[path]
            : (Number(actor.system.competences[sk.group][sk.skill].nephilim) || 0);
          actorUpdate[path] = baseVal + sk.val;
        } else {
          const existingSpec = specs.find((sp) => sp.groupe === sk.group && _norm(sp.nom) === _norm(sk.label));
          if (existingSpec) {
            existingSpec.nephilim = (Number(existingSpec.nephilim) || 0) + sk.val;
          } else {
            specs.push({
              id: foundry.utils.randomID(),
              groupe: sk.group || "tradition",
              nom: sk.label,
              nephilim: sk.val,
              simulacre: 0,
              cocherXp: false,
              marqueXp: "",
              favori: false
            });
          }
        }
      }
      actorUpdate["system.specialites"] = specs;

      // Sciences occultes
      const occ = { ...summary.occultTotals };
      if (occ.choix > 0) {
        occ[this.wizardState.scienceLibre] = (occ[this.wizardState.scienceLibre] || 0) + occ.choix;
      }
      if (occ.magie !== 0) {
        const c = this.wizardState.cercleMagie || "basse";
        const cur = Number(actor.system.sciencesOccultes?.magie?.[c]) || 0;
        actorUpdate[`system.sciencesOccultes.magie.${c}`] = Math.max(0, cur + occ.magie);
      }
      if (occ.kabbale !== 0) {
        const c = this.wizardState.cercleKabbale || "premier";
        const cur = Number(actor.system.sciencesOccultes?.kabbale?.[c]) || 0;
        actorUpdate[`system.sciencesOccultes.kabbale.${c}`] = Math.max(0, cur + occ.kabbale);
      }
      if (occ.alchimie !== 0) {
        const c = this.wizardState.cercleAlchimie || "oeuvreNoir";
        const cur = Number(actor.system.sciencesOccultes?.alchimie?.[c]) || 0;
        actorUpdate[`system.sciencesOccultes.alchimie.${c}`] = Math.max(0, cur + occ.alchimie);
      }

      // Arcane Majeur
      const finalArcane = this.wizardState.arcaneChoisi || summary.detectedArcane;
      if (finalArcane && finalArcane.toLowerCase() !== "au choix") {
        actorUpdate["system.identite.arcane"] = finalArcane;
      }

      // Stase
      if (this.wizardState.staseChoisie && !/m[êe]me stase/i.test(this.wizardState.staseChoisie)) {
        actorUpdate["system.stase.description"] = this.wizardState.staseChoisie;
      }
    }

    if (Object.keys(actorUpdate).length > 0) {
      await actor.update(actorUpdate);
    }

    // 3. Création des sorts sélectionnés depuis les compendiums
    const addedSpellNames = [];
    if (this.wizardState.appliquerBonus && summary.selectedSpells.length > 0) {
      const existingSpellKeys = new Set(
        actor.items
          .filter((i) => ["sortilege", "invocation", "formule"].includes(i.type))
          .map((i) => `${i.type}:${_norm(i.name)}`)
      );
      const spellDocsToCreate = [];

      for (const sp of summary.selectedSpells) {
        try {
          const doc = await fromUuid(sp.uuid);
          if (!doc) continue;
          const k = `${doc.type}:${_norm(doc.name)}`;
          if (existingSpellKeys.has(k)) continue;
          existingSpellKeys.add(k);
          const obj = doc.toObject();
          delete obj._id;
          spellDocsToCreate.push(obj);
          addedSpellNames.push(doc.name);
        } catch (err) {
          console.error(`Nephilim 2E | Impossible d'ajouter le sort ${sp.uuid} :`, err);
        }
      }

      if (spellDocsToCreate.length > 0) {
        await actor.createEmbeddedDocuments("Item", spellDocsToCreate);
      }
    }

    // 4. Création optionnelle des items Équipement (Refuge / Artefact)
    if (this.wizardState.appliquerBonus && this.wizardState.creerItemsEquipement) {
      const toCreate = [];
      if (this.wizardState.creerRefuge) {
        toCreate.push({
          name: `Refuge — ${incEpoque || incName}`,
          type: "equipement",
          img: "icons/environment/settlement/house-stone.webp",
          system: {
            categorie: "refuge",
            quantite: 1,
            potRichesse: 10,
            description: `<p>Refuge établi lors de l'incarnation <strong>${incName}</strong>.</p>`
          }
        });
      }
      if (this.wizardState.artefactChoisi) {
        toCreate.push({
          name: this.wizardState.artefactChoisi.slice(0, 60),
          type: "equipement",
          img: "icons/commodities/treasure/statuette-jade-dragon.webp",
          system: {
            categorie: "artefact",
            quantite: 1,
            potRichesse: 15,
            description: `<p><strong>Origine :</strong> ${incName}</p><p>${this.wizardState.artefactChoisi}</p>`
          }
        });
      }
      if (toCreate.length > 0) {
        await actor.createEmbeddedDocuments("Item", toCreate);
      }
    }

    // 5. Carte récapitulative dans le Chat
    await ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ actor }),
      content: `
        <div class="nephilim2e chat-card">
          <div class="card-header">
            <h3>Incarnation appliquée : ${incName}</h3>
          </div>
          <p class="card-detail">
            <strong>Vécu :</strong> ${this.wizardState.vecu} (Culture ${this.wizardState.vecu * 3}%) |
            <strong>Sapience :</strong> ${this.wizardState.sapience}
            ${this.wizardState.effetMnemos ? ` | <strong>Effet Mnémos :</strong> ${this.wizardState.effetMnemos}` : ""}
          </p>
          ${simLabel ? `<p class="card-detail"><strong>Simulacre(s) :</strong> ${simLabel}</p>` : ""}
          ${this.wizardState.appliquerBonus && summary.skills.length ? `<p class="card-detail"><strong>Compétences :</strong> ${summary.skills.map((s) => `${s.label} +${s.val}%`).join(", ")}</p>` : ""}
          ${addedSpellNames.length ? `<p class="card-detail"><strong>Sorts ajoutés :</strong> ${addedSpellNames.join(", ")}</p>` : ""}
          ${this.wizardState.appliquerKa ? `<p class="card-detail"><em>Ka ajusté (-2 pour l'incarnation${summary.kaBonus ? `, +${summary.kaBonus} intrigue` : ""}).</em></p>` : ""}
        </div>
      `
    });

    ui.notifications.info(`Incarnation « ${incName} » appliquée sur ${actor.name}.`);
    await this.close();
  }
}
