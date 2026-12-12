const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

const ORDRE_JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
const CHAMPS_D6 = ["feu", "air", "eau", "terre", "lune", "orichalque"];

/**
 * Calcule le type de conjonction et la formule de dé officielle (Nephilim 2E, p. 175-177)
 * pour un couple (moisZodiacal, jourPlanetaire) et un champ dominant effectif.
 */
export function determinerRegleConjonction(moisKey, jourKey, champEffectif = null) {
  const mois = CONFIG.NEPHILIM2E.moisZodiacaux[moisKey] ?? CONFIG.NEPHILIM2E.moisZodiacaux.belier;
  const jour = CONFIG.NEPHILIM2E.joursPlanetaires[jourKey] ?? CONFIG.NEPHILIM2E.joursPlanetaires.lundi;

  // Mois de Saturne (Capricorne / Verseau) : Orichalque tous les jours (-1d6), -1d10 les samedis
  if (mois.element === "orichalque") {
    const estSamedi = jourKey === "samedi";
    return {
      type: "orichalque",
      label: estSamedi ? "Samedi sous Saturne (Orichalque majeur)" : "Mois de Saturne (Orichalque)",
      formule: estSamedi ? "1d10" : "1d6",
      champDefaut: "orichalque",
      estMalusGlobal: true,
      aleatoireChamp: false
    };
  }

  // Samedi hors mois de Saturne : Orichalque (-1d4 sur tous les éléments)
  if (jourKey === "samedi") {
    return {
      type: "orichalque",
      label: "Samedi (Jour d'Orichalque)",
      formule: "1d4",
      champDefaut: "orichalque",
      estMalusGlobal: true,
      aleatoireChamp: false
    };
  }

  // Dimanche ou Mois du Lion (Soleil) : champ majoritaire aléatoire (1d6)
  const estSolaire = jourKey === "dimanche" || mois.element === "soleil";
  const champ = champEffectif && champEffectif !== "soleil"
    ? champEffectif
    : (jour.element !== "soleil" ? jour.element : "feu");

  if (champ === "orichalque") {
    return {
      type: "orichalque",
      label: "Perturbation solaire — Orichalque",
      formule: "1d4",
      champDefaut: "orichalque",
      estMalusGlobal: true,
      aleatoireChamp: estSolaire
    };
  }

  // Mois du Lion (Soleil en ascendance) : bonus aléatoire 1d6
  if (mois.element === "soleil") {
    return {
      type: "solaire",
      label: "Mois du Soleil (Conjonction aléatoire)",
      formule: "1d6",
      champDefaut: champ,
      estMalusGlobal: false,
      aleatoireChamp: true
    };
  }

  // Comparaison classique entre l'élément du jour (ou tiré le dimanche) et la planète ascendante du mois
  const moisElemCfg = CONFIG.NEPHILIM2E.kaElements[mois.element];
  if (!moisElemCfg) {
    return {
      type: "neutre",
      label: "Conjonction neutre",
      formule: "1d6",
      champDefaut: champ,
      estMalusGlobal: false,
      aleatoireChamp: estSolaire
    };
  }

  if (champ === mois.element) {
    return {
      type: "grande",
      label: estSolaire ? "Grande Conjonction (Dimanche)" : "Grande Conjonction",
      formule: "1d10",
      champDefaut: champ,
      estMalusGlobal: false,
      aleatoireChamp: estSolaire
    };
  }
  if (moisElemCfg.opposes.includes(champ)) {
    return {
      type: "opposee",
      label: estSolaire ? "Conjonction opposée (Dimanche)" : "Conjonction opposée",
      formule: "1d4",
      champDefaut: champ,
      estMalusGlobal: false,
      aleatoireChamp: estSolaire
    };
  }
  return {
    type: "neutre",
    label: estSolaire ? "Conjonction neutre (Dimanche)" : "Conjonction neutre",
    formule: "1d6",
    champDefaut: champ,
    estMalusGlobal: false,
    aleatoireChamp: estSolaire
  };
}

/**
 * Panneau MJ des Éphémérides & Conjonctions astrologiques (Foundry V14 ApplicationV2).
 */
export class EphemeridesApp extends HandlebarsApplicationMixin(ApplicationV2) {
  static #instance = null;

  static getInstance() {
    if (!this.#instance) this.#instance = new this();
    return this.#instance;
  }

  /** @override */
  static DEFAULT_OPTIONS = {
    id: "nephilim2e-ephemerides",
    classes: ["nephilim2e", "ephemerides-app"],
    tag: "form",
    position: {
      width: 520,
      height: "auto"
    },
    window: {
      title: "Éphémérides & Conjonctions (MJ)",
      icon: "fa-solid fa-moon",
      resizable: true
    },
    form: {
      handler: EphemeridesApp.#onSubmitForm,
      submitOnChange: true,
      closeOnSubmit: false
    },
    actions: {
      jourSuivant: EphemeridesApp.#onJourSuivant,
      tirerConjonction: EphemeridesApp.#onTirerConjonction,
      testerPlexusNexus: EphemeridesApp.#onTesterPlexusNexus,
      annoncerChat: EphemeridesApp.#onAnnoncerChat
    }
  };

  /** @override */
  static PARTS = {
    body: {
      template: "systems/nephilim2e/templates/apps/ephemerides.hbs"
    }
  };

  /** @override */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const cfg = CONFIG.NEPHILIM2E;

    const activerConjonctions = game.settings.get("nephilim2e", "activerConjonctions");
    const moisZodiacal = game.settings.get("nephilim2e", "moisZodiacal");
    const jourPlanetaire = game.settings.get("nephilim2e", "jourPlanetaire");
    const champDominantJour = game.settings.get("nephilim2e", "champDominantJour");
    const modificateurAstrologique = Number(game.settings.get("nephilim2e", "modificateurAstrologique")) || 0;

    const regle = determinerRegleConjonction(moisZodiacal, jourPlanetaire, champDominantJour);

    // Aperçu des modificateurs sur les 5 Ka-éléments
    const apercuElements = Object.entries(cfg.kaElements).map(([key, elCfg]) => {
      let mod = 0;
      if (activerConjonctions && modificateurAstrologique !== 0) {
        if (champDominantJour === "orichalque") {
          mod = -Math.abs(modificateurAstrologique);
        } else if (champDominantJour === key) {
          mod = Math.abs(modificateurAstrologique);
        } else if (cfg.kaElements[champDominantJour]?.opposes?.includes(key)) {
          mod = -Math.abs(modificateurAstrologique);
        }
      }
      return {
        key,
        label: game.i18n.localize(elCfg.label),
        couleur: elCfg.couleur,
        mod,
        modText: mod > 0 ? `+${mod}` : (mod < 0 ? `${mod}` : "0"),
        css: mod > 0 ? "pos" : (mod < 0 ? "neg" : "")
      };
    });

    const champChoices = {
      feu: "Feu (Mars)",
      air: "Air (Jupiter)",
      eau: "Eau (Mercure)",
      lune: "Lune (Lune)",
      terre: "Terre (Vénus)",
      orichalque: "Orichalque (Saturne — Malus global)",
      aucun: "Aucun (0)"
    };

    const peutPlexusNexus = activerConjonctions
      && champDominantJour !== "orichalque"
      && champDominantJour !== "aucun"
      && Math.abs(modificateurAstrologique) >= 6;

    const alerteKhaiba = activerConjonctions
      && champDominantJour !== "orichalque"
      && Math.abs(modificateurAstrologique) >= 10;

    return Object.assign(context, {
      isGM: game.user.isGM,
      activerConjonctions,
      moisZodiacal,
      jourPlanetaire,
      champDominantJour,
      modificateurAstrologique: Math.abs(modificateurAstrologique),
      moisChoices: Object.fromEntries(Object.entries(cfg.moisZodiacaux).map(([k, v]) => [k, v.label])),
      jourChoices: Object.fromEntries(Object.entries(cfg.joursPlanetaires).map(([k, v]) => [k, v.label])),
      champChoices,
      regle,
      apercuElements,
      peutPlexusNexus,
      alerteKhaiba
    });
  }

  /**
   * Rafraîchit toutes les fiches Nephilim ouvertes pour refléter instantanément les nouvelles conjonctions.
   */
  static rafraichirFichesOuvertes() {
    for (const app of foundry.applications.instances.values()) {
      if (app?.document?.type === "nephilim") {
        app.render({ force: false });
      }
    }
  }

  /** @override */
  static async #onSubmitForm(event, form, formData) {
    if (!game.user.isGM) return;
    const data = foundry.utils.expandObject(formData.object);

    const prevJour = game.settings.get("nephilim2e", "jourPlanetaire");
    const prevMois = game.settings.get("nephilim2e", "moisZodiacal");

    await game.settings.set("nephilim2e", "activerConjonctions", Boolean(data.activerConjonctions));
    await game.settings.set("nephilim2e", "moisZodiacal", data.moisZodiacal);
    await game.settings.set("nephilim2e", "jourPlanetaire", data.jourPlanetaire);

    // Si le MJ change de jour ou de mois, on synchronise automatiquement le champ dominant par défaut
    let champ = data.champDominantJour;
    if (data.jourPlanetaire !== prevJour || data.moisZodiacal !== prevMois) {
      const regle = determinerRegleConjonction(data.moisZodiacal, data.jourPlanetaire);
      champ = regle.champDefaut;
    }
    await game.settings.set("nephilim2e", "champDominantJour", champ);

    const val = Math.min(10, Math.max(0, Math.floor(Number(data.modificateurAstrologique) || 0)));
    await game.settings.set("nephilim2e", "modificateurAstrologique", val);

    EphemeridesApp.rafraichirFichesOuvertes();
    this.render();
  }

  /**
   * Passe au jour suivant de la semaine et met à jour le champ dominant par défaut.
   */
  static async #onJourSuivant() {
    if (!game.user.isGM) return;
    const jourActuel = game.settings.get("nephilim2e", "jourPlanetaire");
    const moisActuel = game.settings.get("nephilim2e", "moisZodiacal");
    const idx = ORDRE_JOURS.indexOf(jourActuel);
    const suivant = ORDRE_JOURS[(idx + 1) % ORDRE_JOURS.length];
    const regle = determinerRegleConjonction(moisActuel, suivant);

    await game.settings.set("nephilim2e", "jourPlanetaire", suivant);
    await game.settings.set("nephilim2e", "champDominantJour", regle.champDefaut);
    EphemeridesApp.rafraichirFichesOuvertes();
    this.render();
  }

  /**
   * Tire aléatoirement la conjonction du jour selon les règles Nephilim 2E (p. 176).
   */
  static async #onTirerConjonction() {
    if (!game.user.isGM) return;
    const moisKey = game.settings.get("nephilim2e", "moisZodiacal");
    const jourKey = game.settings.get("nephilim2e", "jourPlanetaire");

    let regle = determinerRegleConjonction(moisKey, jourKey);
    let champ = regle.champDefaut;
    let detailTirage = "";

    // Dimanche ou Mois du Lion : 1d6 détermine d'abord le champ majoritaire
    if (regle.aleatoireChamp) {
      const d6 = await new Roll("1d6").evaluate();
      champ = CHAMPS_D6[d6.total - 1] ?? "feu";
      regle = determinerRegleConjonction(moisKey, jourKey, champ);
      const nomChamp = champ === "orichalque"
        ? "Orichalque"
        : game.i18n.localize(CONFIG.NEPHILIM2E.kaElements[champ].label);
      detailTirage = `Perturbation solaire (1d6 = ${d6.total}) → Champ <strong>${nomChamp}</strong>. `;
    }

    const roll = await new Roll(regle.formule).evaluate();
    const force = roll.total;

    await game.settings.set("nephilim2e", "activerConjonctions", true);
    await game.settings.set("nephilim2e", "champDominantJour", champ);
    await game.settings.set("nephilim2e", "modificateurAstrologique", force);

    EphemeridesApp.rafraichirFichesOuvertes();
    this.render();

    const nomChamp = champ === "orichalque"
      ? "Orichalque (Malus global)"
      : game.i18n.localize(CONFIG.NEPHILIM2E.kaElements[champ]?.label ?? champ);
    const signe = champ === "orichalque" ? "-" : "+";

    await roll.toMessage({
      whisper: ChatMessage.getWhisperRecipients("GM"),
      content: `
        <div class="nephilim2e chat-card">
          <header class="card-header">
            <h3><i class="fa-solid fa-moon"></i> Conjonction du jour (MJ)</h3>
            <span class="seuil-badge">${regle.formule}</span>
          </header>
          <p class="card-detail">${detailTirage}${regle.label} — Champ : <strong>${nomChamp}</strong></p>
          <div class="card-result ${champ === "orichalque" ? "failure" : "success"}">
            <span class="roll-total">${signe}${force}</span>
            <span class="roll-outcome">${force >= 6 && champ !== "orichalque" ? "Plexus / Nexus possible !" : "Conjonction appliquée"}</span>
          </div>
        </div>
      `
    });
  }

  /**
   * Teste l'apparition d'un Plexus ou d'un Nexus (règle p. 177 : bonus du jour >= 6).
   */
  static async #onTesterPlexusNexus() {
    if (!game.user.isGM) return;
    const bonus = Math.abs(Number(game.settings.get("nephilim2e", "modificateurAstrologique")) || 0);
    const champ = game.settings.get("nephilim2e", "champDominantJour");

    if (bonus < 6 || champ === "orichalque" || champ === "aucun") {
      return ui.notifications.warn("Un Plexus ou Nexus ne peut apparaître que lorsque le bonus élémentaire du jour est d'au moins +6.");
    }

    const roll = await new Roll("1d100").evaluate();
    const total = roll.total;
    const unites = total % 10;
    const bonusUnite = bonus % 10;
    const nomChamp = game.i18n.localize(CONFIG.NEPHILIM2E.kaElements[champ]?.label ?? champ);

    let titre = "Aucune conjonction hors norme";
    let desc = "Les champs magiques restent dans leur flux habituel.";
    let cssClass = "failure";

    if (total === bonus) {
      titre = "NEXUS MAJEUR (> 10 ans) !";
      desc = `Les 5 champs magiques se croisent durablement ! Tous les jets de Ka-éléments sont automatiquement réussis, et la Stase se recharge à 5 pts/heure.`;
      cssClass = "crit-success";
    } else if (total < bonus) {
      titre = "NEXUS détecté !";
      desc = `Croisement des 5 champs magiques (durée proportionnelle à la proximité avec ${bonus}). Tous les jets de Ka-éléments sont automatiquement réussis, recharge Stase 5 pts/heure.`;
      cssClass = "crit-success";
    } else if (unites === bonusUnite) {
      titre = `PLEXUS de ${nomChamp} détecté !`;
      desc = `Croisement de deux rayons de ${nomChamp} (dans un rayon de Ka km). Les jets de Ka-${nomChamp} y sont automatiquement réussis, recharge Stase 1 pt/heure.`;
      cssClass = "success";
    }

    await roll.toMessage({
      whisper: ChatMessage.getWhisperRecipients("GM"),
      content: `
        <div class="nephilim2e chat-card">
          <header class="card-header">
            <h3><i class="fa-solid fa-sparkles"></i> Détection Plexus / Nexus</h3>
            <span class="seuil-badge">Bonus +${bonus} (${nomChamp})</span>
          </header>
          <div class="card-result ${cssClass}">
            <span class="roll-total">${total}</span>
            <span class="roll-outcome">${titre}</span>
          </div>
          <p class="card-detail">${desc}</p>
        </div>
      `
    });
  }

  /**
   * Publie les Éphémérides actuelles dans le chat pour tous les joueurs.
   */
  static async #onAnnoncerChat() {
    const cfg = CONFIG.NEPHILIM2E;
    const moisKey = game.settings.get("nephilim2e", "moisZodiacal");
    const jourKey = game.settings.get("nephilim2e", "jourPlanetaire");
    const champ = game.settings.get("nephilim2e", "champDominantJour");
    const force = Math.abs(Number(game.settings.get("nephilim2e", "modificateurAstrologique")) || 0);

    const moisLabel = cfg.moisZodiacaux[moisKey]?.label ?? moisKey;
    const jourLabel = cfg.joursPlanetaires[jourKey]?.label ?? jourKey;

    const pills = Object.entries(cfg.kaElements).map(([key, elCfg]) => {
      let mod = 0;
      if (force > 0) {
        if (champ === "orichalque") mod = -force;
        else if (champ === key) mod = force;
        else if (cfg.kaElements[champ]?.opposes?.includes(key)) mod = -force;
      }
      const cls = mod > 0 ? "pos" : (mod < 0 ? "neg" : "");
      const txt = mod > 0 ? `+${mod}` : `${mod}`;
      return `<span class="astro-pill ${cls}">${game.i18n.localize(elCfg.label)} ${txt}</span>`;
    }).join(" ");

    await ChatMessage.create({
      content: `
        <div class="nephilim2e chat-card">
          <header class="card-header">
            <h3><i class="fa-solid fa-moon"></i> Éphémérides du Jour</h3>
            <span class="seuil-badge">${jourLabel.split(" ")[0]}</span>
          </header>
          <p class="card-detail">Mois : <strong>${moisLabel}</strong> | Jour : <strong>${jourLabel}</strong></p>
          <div class="astro-banner-pills">${pills}</div>
        </div>
      `
    });
  }
}
