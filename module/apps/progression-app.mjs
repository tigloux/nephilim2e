import { evaluerD100 } from "../helpers/rolls.mjs";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

/**
 * Table des Fractions de Compétence par Étude (Livre de base 2E, p. 157).
 */
export const PALIERS_ETUDE = [
  { heures: 1,   fraction: 0.10, label: "1 h — 1/10 (10 %)" },
  { heures: 4,   fraction: 0.25, label: "4 h — 1/4 (25 %)" },
  { heures: 12,  fraction: 1 / 3, label: "12 h — 1/3 (33 %)" },
  { heures: 24,  fraction: 0.50, label: "24 h — 1/2 (50 %)" },
  { heures: 36,  fraction: 2 / 3, label: "36 h — 2/3 (67 %)" },
  { heures: 72,  fraction: 0.75, label: "72 h — 3/4 (75 %)" },
  { heures: 144, fraction: 1.00, label: "144 h — 10/10 (100 %)" }
];

export const MARQUES_XP_META = {
  "":         { symbole: "—", label: "Aucune",                   gainTexte: "" },
  coche:      { symbole: "✓", label: "Coche (Réussite)",         gainTexte: "+1 % Nephilim" },
  cercle:     { symbole: "○", label: "Cercle (Échec)",           gainTexte: "+2 % Nephilim" },
  croixNep:   { symbole: "✕", label: "Croix (Critique Nep)",     gainTexte: "+3 % Nephilim" },
  croixSim:   { symbole: "★", label: "Croix (Critique Sim)",     gainTexte: "Transfert Sim → Nep" }
};

/**
 * Construit la liste complète des cibles de progression d'un Nephilim
 * (Compétences fixes, Spécialités et Sciences Occultes).
 */
function _listerCiblesProgression(actor) {
  const sys = actor.system;
  const cfg = CONFIG.NEPHILIM2E;
  const cibles = [];

  for (const [gKey, gCfg] of Object.entries(cfg.groupesCompetences)) {
    const base = sys.bases?.[gKey] ?? 0;
    const grpLabel = game.i18n.localize(gCfg.label);
    for (const skKey of gCfg.competences) {
      const sk = sys.competences?.[gKey]?.[skKey];
      if (!sk) continue;
      const nom = game.i18n.localize(`NEPHILIM2E.Competences.${skKey}`);
      cibles.push({
        value: `comp:${gKey}:${skKey}`,
        groupe: grpLabel,
        nom,
        scoreNep: sk.nephilim,
        base,
        totalNep: base + sk.nephilim,
        physique: Boolean(gCfg.physique),
        occulte: false,
        updatePath: `system.competences.${gKey}.${skKey}.nephilim`
      });
    }
  }

  (sys.specialites ?? []).forEach((sp, idx) => {
    const gCfg = cfg.groupesCompetences[sp.groupe];
    const base = sys.bases?.[sp.groupe] ?? 0;
    const grpLabel = gCfg ? game.i18n.localize(gCfg.label) : sp.groupe;
    cibles.push({
      value: `spec:${idx}`,
      groupe: `${grpLabel} (Spécialité)`,
      nom: sp.nom || `Spécialité #${idx + 1}`,
      scoreNep: sp.nephilim,
      base,
      totalNep: base + sp.nephilim,
      physique: Boolean(gCfg?.physique),
      occulte: false,
      specIndex: idx
    });
  });

  const sciencesDefs = [
    { key: "magie",   cercle: "basse",       nom: "Magie — Basse Magie" },
    { key: "magie",   cercle: "haute",       nom: "Magie — Haute Magie" },
    { key: "magie",   cercle: "grandSecret", nom: "Magie — Grand Secret" },
    { key: "kabbale", cercle: "premier",     nom: "Kabbale — Sceaux (1er)" },
    { key: "kabbale", cercle: "deuxieme",    nom: "Kabbale — Pentacles (2e)" },
    { key: "kabbale", cercle: "troisieme",   nom: "Kabbale — Clés (3e)" },
    { key: "alchimie", cercle: "oeuvreNoir",  nom: "Alchimie — Œuvre au Noir" },
    { key: "alchimie", cercle: "oeuvreBlanc", nom: "Alchimie — Œuvre au Blanc" },
    { key: "alchimie", cercle: "oeuvreRouge", nom: "Alchimie — Œuvre au Rouge" }
  ];

  for (const sc of sciencesDefs) {
    const score = Number(sys.sciencesOccultes?.[sc.key]?.[sc.cercle]) || 0;
    cibles.push({
      value: `occ:${sc.key}:${sc.cercle}`,
      groupe: "Sciences Occultes",
      nom: sc.nom,
      scoreNep: score,
      base: 0,
      totalNep: score,
      physique: false,
      occulte: true,
      updatePath: `system.sciencesOccultes.${sc.key}.${sc.cercle}`
    });
  }

  return cibles;
}

/**
 * Applique un delta (positif ou négatif) sur une cible de progression (compétence, spécialité ou science occulte).
 */
export async function appliquerGainProgression(actor, targetValue, delta) {
  const d = Math.round(Number(delta) || 0);
  if (!actor || !targetValue || d === 0) return null;

  const [kind, a, b] = targetValue.split(":");

  if (kind === "comp") {
    const sk = actor.system.competences?.[a]?.[b];
    if (!sk) return null;
    const next = Math.max(0, (Number(sk.nephilim) || 0) + d);
    await actor.update({ [`system.competences.${a}.${b}.nephilim`]: next });
    const nom = game.i18n.localize(`NEPHILIM2E.Competences.${b}`);
    return `${nom} : ${sk.nephilim} → ${next} (+${d >= 0 ? d : d}%)`;
  }

  if (kind === "spec") {
    const idx = Number(a);
    const list = foundry.utils.deepClone(actor.system.specialites ?? []);
    if (!list[idx]) return null;
    const prev = Number(list[idx].nephilim) || 0;
    const next = Math.max(0, prev + d);
    list[idx].nephilim = next;
    await actor.update({ "system.specialites": list });
    return `${list[idx].nom} : ${prev} → ${next}`;
  }

  if (kind === "occ") {
    const prev = Number(actor.system.sciencesOccultes?.[a]?.[b]) || 0;
    const next = Math.max(0, prev + d);
    await actor.update({ [`system.sciencesOccultes.${a}.${b}`]: next });
    return `Science occulte : ${prev}% → ${next}%`;
  }

  return null;
}

/**
 * Assistant de Progression & Expérience Nephilim 2E (Foundry V14 ApplicationV2).
 * Couvre : Fin de scénario (Effet Prométhée), Apprentissage (Maître), Étude (Sources) et Agartha (Ka / Cercles).
 */
export class ProgressionApp extends HandlebarsApplicationMixin(ApplicationV2) {
  constructor(actor, options = {}) {
    super(options);
    this.actor = actor;
  }

  /** @override */
  static DEFAULT_OPTIONS = {
    classes: ["nephilim2e", "progression-app"],
    position: {
      width: 640,
      height: "auto"
    },
    window: {
      title: "Progression & Expérience (Nephilim 2E)",
      icon: "fa-solid fa-graduation-cap",
      resizable: true
    },
    actions: {
      appliquerFinScenario: ProgressionApp.#onAppliquerFinScenario,
      effacerMarques: ProgressionApp.#onEffacerMarques,
      retirerMarque: ProgressionApp.#onRetirerMarque,
      lancerApprentissage: ProgressionApp.#onLancerApprentissage,
      lancerEtude: ProgressionApp.#onLancerEtude,
      augmenterKa: ProgressionApp.#onAugmenterKa,
      debloquerCercle: ProgressionApp.#onDebloquerCercle
    }
  };

  /** @override */
  static PARTS = {
    tabs: {
      template: "templates/generic/tab-navigation.hbs"
    },
    experience: {
      template: "systems/nephilim2e/templates/apps/progression-experience.hbs",
      scrollable: [""]
    },
    apprentissage: {
      template: "systems/nephilim2e/templates/apps/progression-apprentissage.hbs",
      scrollable: [""]
    },
    etude: {
      template: "systems/nephilim2e/templates/apps/progression-etude.hbs",
      scrollable: [""]
    },
    agartha: {
      template: "systems/nephilim2e/templates/apps/progression-agartha.hbs",
      scrollable: [""]
    }
  };

  /** @override */
  static TABS = {
    progression: {
      tabs: [
        { id: "experience",    icon: "fa-solid fa-award",          label: "Fin de scénario" },
        { id: "apprentissage", icon: "fa-solid fa-chalkboard-user", label: "Apprentissage" },
        { id: "etude",         icon: "fa-solid fa-book-open",      label: "Étude" },
        { id: "agartha",       icon: "fa-solid fa-sun",            label: "Agartha & Ka" }
      ],
      initial: "experience"
    }
  };

  /** @override */
  get title() {
    return `Progression & Expérience — ${this.actor?.name ?? "Nephilim"}`;
  }

  /** @override */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const actor = this.actor;
    const sys = actor.system;
    const cfg = CONFIG.NEPHILIM2E;

    // 1. Collecte des compétences & spécialités marquées en XP
    const marquees = [];
    for (const [gKey, gCfg] of Object.entries(cfg.groupesCompetences)) {
      const base = sys.bases?.[gKey] ?? 0;
      for (const skKey of gCfg.competences) {
        const sk = sys.competences?.[gKey]?.[skKey];
        if (!sk) continue;
        const marque = sk.marqueXp || (sk.cocherXp ? "coche" : "");
        if (!marque) continue;
        const meta = MARQUES_XP_META[marque] ?? MARQUES_XP_META.coche;
        const gain = this.#calculerPreviewGain(marque, sk.nephilim, sk.simulacre);
        marquees.push({
          kind: "comp",
          group: gKey,
          skill: skKey,
          label: game.i18n.localize(`NEPHILIM2E.Competences.${skKey}`),
          groupeLabel: game.i18n.localize(gCfg.label),
          marque,
          symbole: meta.symbole,
          marqueLabel: meta.label,
          nephilimActuel: sk.nephilim,
          simulacreActuel: sk.simulacre,
          base,
          gainResume: gain.resume
        });
      }
    }

    (sys.specialites ?? []).forEach((sp, idx) => {
      const marque = sp.marqueXp || (sp.cocherXp ? "coche" : "");
      if (!marque) return;
      const meta = MARQUES_XP_META[marque] ?? MARQUES_XP_META.coche;
      const base = sys.bases?.[sp.groupe] ?? 0;
      const gain = this.#calculerPreviewGain(marque, sp.nephilim, sp.simulacre);
      marquees.push({
        kind: "spec",
        index: idx,
        label: sp.nom || `Spécialité #${idx + 1}`,
        groupeLabel: game.i18n.localize(cfg.groupesCompetences[sp.groupe]?.label ?? sp.groupe),
        marque,
        symbole: meta.symbole,
        marqueLabel: meta.label,
        nephilimActuel: sp.nephilim,
        simulacreActuel: sp.simulacre,
        base,
        gainResume: gain.resume
      });
    });

    // 2. Liste des cibles pour Apprentissage & Étude
    const cibles = _listerCiblesProgression(actor);

    // 3. Score S'informer pour l'Étude
    const baseSavoir = sys.bases?.savoir ?? 0;
    const sInf = sys.competences?.savoir?.sInformer;
    const scoreSInformer = Math.max(baseSavoir + (sInf?.nephilim ?? 0), baseSavoir + (sInf?.simulacre ?? 0));
    const potSInformer = Math.round(scoreSInformer / 5);

    // 4. Cercles occultes déblocables (cercle inférieur >= 90 % et cercle supérieur == 0 %)
    const cerclesDeblocables = [];
    const sc = sys.sciencesOccultes;
    if ((sc.magie.basse >= 90) && sc.magie.haute === 0) {
      cerclesDeblocables.push({ science: "magie", cercle: "haute", label: "Haute Magie (2e cercle)", prerequis: `Basse Magie ${sc.magie.basse}%` });
    }
    if ((sc.magie.haute >= 90) && sc.magie.grandSecret === 0) {
      cerclesDeblocables.push({ science: "magie", cercle: "grandSecret", label: "Grand Secret (3e cercle)", prerequis: `Haute Magie ${sc.magie.haute}%` });
    }
    if ((sc.kabbale.premier >= 90) && sc.kabbale.deuxieme === 0) {
      cerclesDeblocables.push({ science: "kabbale", cercle: "deuxieme", label: "Kabbale — Pentacles (2e cercle)", prerequis: `Sceaux ${sc.kabbale.premier}%` });
    }
    if ((sc.kabbale.deuxieme >= 90) && sc.kabbale.troisieme === 0) {
      cerclesDeblocables.push({ science: "kabbale", cercle: "troisieme", label: "Kabbale — Clés (3e cercle)", prerequis: `Pentacles ${sc.kabbale.deuxieme}%` });
    }
    if ((sc.alchimie.oeuvreNoir >= 90) && sc.alchimie.oeuvreBlanc === 0) {
      cerclesDeblocables.push({ science: "alchimie", cercle: "oeuvreBlanc", label: "Alchimie — Œuvre au Blanc (2e cercle)", prerequis: `Œuvre au Noir ${sc.alchimie.oeuvreNoir}%` });
    }
    if ((sc.alchimie.oeuvreBlanc >= 90) && sc.alchimie.oeuvreRouge === 0) {
      cerclesDeblocables.push({ science: "alchimie", cercle: "oeuvreRouge", label: "Alchimie — Œuvre au Rouge (3e cercle)", prerequis: `Œuvre au Blanc ${sc.alchimie.oeuvreBlanc}%` });
    }

    // 5. Total des points de Métamorphose (objectif Agartha = 5 × 20 = 100)
    const totalMeta = Object.values(sys.metamorphoses ?? {}).reduce((s, m) => s + (Number(m.score) || 0), 0);

    return Object.assign(context, {
      actor,
      system: sys,
      marquees,
      cibles,
      paliersEtude: PALIERS_ETUDE,
      scoreSInformer,
      potSInformer,
      cerclesDeblocables,
      totalMeta
    });
  }

  /** @override */
  async _preparePartContext(partId, context, options) {
    context = await super._preparePartContext(partId, context, options);
    if (partId in (context.tabs ?? {})) {
      context.tab = context.tabs[partId];
    }
    return context;
  }

  #calculerPreviewGain(marque, nepActuel, simActuel) {
    const nep = Number(nepActuel) || 0;
    const sim = Number(simActuel) || 0;
    if (marque === "coche")    return { nep: nep + 1, sim, resume: `Nep ${nep} → ${nep + 1} (+1 %)` };
    if (marque === "cercle")   return { nep: nep + 2, sim, resume: `Nep ${nep} → ${nep + 2} (+2 %)` };
    if (marque === "croixNep") return { nep: nep + 3, sim, resume: `Nep ${nep} → ${nep + 3} (+3 %)` };
    if (marque === "croixSim") return { nep: nep + sim, sim: 0, resume: `Sim (${sim}) → 0 | Nep ${nep} → ${nep + sim} (+${sim} %)` };
    return { nep, sim, resume: "Aucun changement" };
  }

  /* -------------------------------------------- */
  /*  Actions                                     */
  /* -------------------------------------------- */

  static async #onRetirerMarque(event, target) {
    const { kind, group, skill, index } = target.dataset;
    if (kind === "comp") {
      await this.actor.update({
        [`system.competences.${group}.${skill}.cocherXp`]: false,
        [`system.competences.${group}.${skill}.marqueXp`]: ""
      });
    } else if (kind === "spec") {
      const list = foundry.utils.deepClone(this.actor.system.specialites ?? []);
      const idx = Number(index);
      if (list[idx]) {
        list[idx].cocherXp = false;
        list[idx].marqueXp = "";
        await this.actor.update({ "system.specialites": list });
      }
    }
    this.render();
  }

  static async #onEffacerMarques() {
    const updates = {};
    const sys = this.actor.system;
    for (const [gKey, gCfg] of Object.entries(CONFIG.NEPHILIM2E.groupesCompetences)) {
      for (const skKey of gCfg.competences) {
        const sk = sys.competences?.[gKey]?.[skKey];
        if (sk?.cocherXp || sk?.marqueXp) {
          updates[`system.competences.${gKey}.${skKey}.cocherXp`] = false;
          updates[`system.competences.${gKey}.${skKey}.marqueXp`] = "";
        }
      }
    }
    const specs = foundry.utils.deepClone(sys.specialites ?? []);
    let specChanged = false;
    for (const sp of specs) {
      if (sp.cocherXp || sp.marqueXp) {
        sp.cocherXp = false;
        sp.marqueXp = "";
        specChanged = true;
      }
    }
    if (specChanged) updates["system.specialites"] = specs;
    if (Object.keys(updates).length) await this.actor.update(updates);
    ui.notifications.info("Toutes les marques d'expérience ont été effacées.");
    this.render();
  }

  static async #onAppliquerFinScenario() {
    const updates = {};
    const sys = this.actor.system;
    const lignesChat = [];

    for (const [gKey, gCfg] of Object.entries(CONFIG.NEPHILIM2E.groupesCompetences)) {
      for (const skKey of gCfg.competences) {
        const sk = sys.competences?.[gKey]?.[skKey];
        if (!sk) continue;
        const marque = sk.marqueXp || (sk.cocherXp ? "coche" : "");
        if (!marque) continue;
        const res = this.#calculerPreviewGain(marque, sk.nephilim, sk.simulacre);
        updates[`system.competences.${gKey}.${skKey}.nephilim`] = res.nep;
        updates[`system.competences.${gKey}.${skKey}.simulacre`] = res.sim;
        updates[`system.competences.${gKey}.${skKey}.cocherXp`] = false;
        updates[`system.competences.${gKey}.${skKey}.marqueXp`] = "";
        const nom = game.i18n.localize(`NEPHILIM2E.Competences.${skKey}`);
        lignesChat.push(`<li><strong>${nom}</strong> : ${res.resume}</li>`);
      }
    }

    const specs = foundry.utils.deepClone(sys.specialites ?? []);
    let specChanged = false;
    for (const sp of specs) {
      const marque = sp.marqueXp || (sp.cocherXp ? "coche" : "");
      if (!marque) continue;
      const res = this.#calculerPreviewGain(marque, sp.nephilim, sp.simulacre);
      sp.nephilim = res.nep;
      sp.simulacre = res.sim;
      sp.cocherXp = false;
      sp.marqueXp = "";
      specChanged = true;
      lignesChat.push(`<li><strong>${sp.nom || "Spécialité"}</strong> : ${res.resume}</li>`);
    }
    if (specChanged) updates["system.specialites"] = specs;

    if (!lignesChat.length) {
      return ui.notifications.warn("Aucune compétence n'est marquée pour l'expérience.");
    }

    await this.actor.update(updates);

    await ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content: `
        <div class="nephilim2e chat-card">
          <header class="card-header">
            <h3><i class="fa-solid fa-award"></i> Progression de fin de scénario</h3>
            <span class="seuil-badge">${lignesChat.length} comp.</span>
          </header>
          <ul class="progression-chat-list">${lignesChat.join("")}</ul>
        </div>
      `
    });
    this.render();
  }

  /**
   * Progression par l'Apprentissage auprès d'un Maître (Livre de base 2E, p. 156).
   */
  static async #onLancerApprentissage(event, target) {
    const form = target.closest(".progression-tab-pane");
    const targetValue = form?.querySelector("select[name='appCible']")?.value;
    const scoreMaitre = Math.max(1, Number(form?.querySelector("input[name='scoreMaitre']")?.value) || 50);

    const cibles = _listerCiblesProgression(this.actor);
    const cible = cibles.find((c) => c.value === targetValue);
    if (!cible) return;

    const scoreEleve = cible.scoreNep;
    if (scoreMaitre <= scoreEleve) {
      return ui.notifications.warn(`La compétence du Maître (${scoreMaitre}%) doit être strictement supérieure à celle de l'élève (${scoreEleve}%).`);
    }

    const heures = Math.max(1, scoreEleve);
    const rollMaitre = await new Roll("1d100").evaluate();
    const resMaitre = evaluerD100(rollMaitre.total, scoreMaitre);

    const rollEleve = await new Roll("1d100").evaluate();
    const resEleve = evaluerD100(rollEleve.total, Math.max(1, scoreEleve));

    const succes = resMaitre.reussite && !resEleve.reussite;
    let gain = 0;
    let boutonHtml = "";
    let blocResultat = "";

    if (succes) {
      const rollGain = await new Roll("1d10").evaluate();
      gain = rollGain.total;
      blocResultat = `<p class="neph-alert success"><i class="fa-solid fa-graduation-cap"></i> Enseignement réussi ! L'élève gagne <strong>+${gain} %</strong> (1d10) en ${cible.nom}.</p>`;
      boutonHtml = `
        <div class="card-actions">
          <button type="button" class="neph-chat-btn primary" data-action="appliquerGainCompetence"
                  data-actor-uuid="${this.actor.uuid}" data-target-value="${cible.value}" data-delta="${gain}">
            <i class="fa-solid fa-plus"></i> Appliquer +${gain} % à ${cible.nom} (${scoreEleve} → ${scoreEleve + gain})
          </button>
        </div>
      `;
    } else {
      const raison = !resMaitre.reussite
        ? "Le Maître n'a pas réussi à transmettre son savoir."
        : "L'élève a réussi son propre jet et n'a rien appris de nouveau.";
      blocResultat = `<p class="neph-alert warn">${raison}</p>`;
    }

    await ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content: `
        <div class="nephilim2e chat-card">
          <header class="card-header">
            <h3><i class="fa-solid fa-chalkboard-user"></i> Apprentissage : ${cible.nom}</h3>
            <span class="seuil-badge">${heures} h</span>
          </header>
          <p class="card-detail">
            Maître (${scoreMaitre}%) : <strong>${rollMaitre.total}</strong> (${resMaitre.label})<br />
            Élève (${scoreEleve}% — doit échouer) : <strong>${rollEleve.total}</strong> (${resEleve.label})
          </p>
          ${blocResultat}
          ${boutonHtml}
        </div>
      `
    });
  }

  /**
   * Progression par l'Étude de sources documentaires (Livre de base 2E, p. 156-157).
   */
  static async #onLancerEtude(event, target) {
    const form = target.closest(".progression-tab-pane");
    const targetValue = form?.querySelector("select[name='etudeCible']")?.value;
    const potSource = Math.max(1, Number(form?.querySelector("input[name='potSource']")?.value) || 10);
    const pctSource = Math.min(20, Math.max(1, Number(form?.querySelector("input[name='pctSource']")?.value) || 5));
    const palierIdx = Math.min(PALIERS_ETUDE.length - 1, Math.max(0, Number(form?.querySelector("select[name='palierEtude']")?.value) || 1));
    const multSupport = Number(form?.querySelector("select[name='multSupport']")?.value) || 1;

    const cibles = _listerCiblesProgression(this.actor);
    const cible = cibles.find((c) => c.value === targetValue);
    if (!cible) return;

    if (cible.occulte && cible.scoreNep <= 0) {
      return ui.notifications.warn("On ne peut pas apprendre une Science Occulte que l'on ne possède pas (0 %) par l'étude.");
    }

    const multEffectif = cible.occulte ? multSupport * 2 : multSupport;
    const heuresReelles = Math.max(0.5, PALIERS_ETUDE[palierIdx].heures * multEffectif);

    // POT S'informer (Passif) vs POT Richesse Source (Actif)
    const sys = this.actor.system;
    const baseSavoir = sys.bases?.savoir ?? 0;
    const sInf = sys.competences?.savoir?.sInformer;
    const scoreSInformer = Math.max(baseSavoir + (sInf?.nephilim ?? 0), baseSavoir + (sInf?.simulacre ?? 0));
    const potSInformer = Math.round(scoreSInformer / 5);

    const seuilTU = CONFIG.NEPHILIM2E.calculerSeuilTU(potSource, potSInformer);
    const roll = await new Roll("1d100").evaluate();
    const res = evaluerD100(roll.total, seuilTU);

    let delta = 0;
    let alerteHtml = "";
    let fractionTexte = PALIERS_ETUDE[palierIdx].label;

    if (!res.reussite && res.critique) {
      delta = -1;
      fractionTexte = "Informations erronées (-1 %)";
      alerteHtml = `<p class="neph-alert danger"><i class="fa-solid fa-skull"></i> Échec critique ! Le Nephilim a assimilé des informations fausses : la compétence baisse de <strong>-1 %</strong>.</p>`;
    } else {
      let idxFinal = palierIdx;
      if (res.reussite && res.critique) idxFinal = Math.min(PALIERS_ETUDE.length - 1, palierIdx + 2);
      else if (!res.reussite) idxFinal = palierIdx - 2;

      if (idxFinal < 0) {
        delta = 0;
        fractionTexte = "0 % (trop peu de temps / échec)";
        alerteHtml = `<p class="neph-alert warn">L'étude n'a pas permis d'assimiler suffisamment d'informations.</p>`;
      } else {
        const palierFinal = PALIERS_ETUDE[idxFinal];
        fractionTexte = `${Math.round(palierFinal.fraction * 100)} % de la source`;
        delta = Math.round(palierFinal.fraction * pctSource);

        // Plafond à 50 % (base comprise) pour les compétences physiques (p. 156)
        if (cible.physique && (cible.totalNep + delta > 50)) {
          const maxGain = Math.max(0, 50 - cible.totalNep);
          if (maxGain < delta) {
            delta = maxGain;
            alerteHtml = `<p class="neph-alert info"><i class="fa-solid fa-circle-info"></i> Plafond d'étude atteint (50 % base comprise pour une compétence physique).</p>`;
          }
        }
      }
    }

    let boutonHtml = "";
    if (delta !== 0) {
      const signe = delta > 0 ? `+${delta}` : `${delta}`;
      const nextVal = Math.max(0, cible.scoreNep + delta);
      boutonHtml = `
        <div class="card-actions">
          <button type="button" class="neph-chat-btn ${delta > 0 ? "primary" : "danger"}" data-action="appliquerGainCompetence"
                  data-actor-uuid="${this.actor.uuid}" data-target-value="${cible.value}" data-delta="${delta}">
            <i class="fa-solid fa-book"></i> Appliquer ${signe} % à ${cible.nom} (${cible.scoreNep} → ${nextVal})
          </button>
        </div>
      `;
    }

    await roll.toMessage({
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content: `
        <div class="nephilim2e chat-card">
          <header class="card-header">
            <h3><i class="fa-solid fa-book-open"></i> Étude : ${cible.nom}</h3>
            <span class="seuil-badge">T.U. : ${seuilTU}%</span>
          </header>
          <p class="card-detail">
            POT Source (${potSource}) vs POT S'informer (${potSInformer}) | Durée : <strong>${heuresReelles} h</strong>${cible.occulte ? " (×2 occulte)" : ""}<br />
            Source : ${pctSource}% → Fraction obtenue : <strong>${fractionTexte}</strong>
          </p>
          <div class="card-result ${res.cssClass}">
            <span class="roll-total">${roll.total}</span>
            <div class="roll-outcome-wrap">
              <span class="roll-outcome">${res.label}</span>
              <span class="roll-margin">Gain : ${delta > 0 ? `+${delta}` : delta}%</span>
            </div>
          </div>
          ${alerteHtml}
          ${boutonHtml}
        </div>
      `
    });
  }

  /**
   * Augmente le Ka global de +1 (Épreuve / Révélation d'Intégrité, p. 300).
   */
  static async #onAugmenterKa() {
    const prev = Number(this.actor.system.ka?.valeur) || 0;
    const next = prev + 1;
    await this.actor.update({ "system.ka.valeur": next });
    ui.notifications.info(`Ka augmenté (${prev} → ${next}). Pensez à répartir +1 point dans vos Métamorphoses !`);
    this.render();
  }

  /**
   * Débloque le cercle occulte supérieur à 10 + 1d6 % lorsque le cercle inférieur atteint 90 % (p. 222 / 301).
   */
  static async #onDebloquerCercle(event, target) {
    const { science, cercle, label } = target.dataset;
    const roll = await new Roll("10 + 1d6").evaluate();
    await this.actor.update({ [`system.sciencesOccultes.${science}.${cercle}`]: roll.total });

    await roll.toMessage({
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content: `
        <div class="nephilim2e chat-card">
          <header class="card-header">
            <h3><i class="fa-solid fa-sun"></i> Élévation : ${label}</h3>
            <span class="seuil-badge">10 + 1d6 %</span>
          </header>
          <div class="card-result crit-success">
            <span class="roll-total">${roll.total}%</span>
            <span class="roll-outcome">Nouveau cercle ouvert !</span>
          </div>
        </div>
      `
    });
    this.render();
  }
}
