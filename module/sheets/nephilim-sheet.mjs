import {
  lancerDeRessource,
  lancerJetCaracteristique,
  lancerJetD100,
  lancerJetPotentiel,
  lancerSauvegarde,
  ouvrirTableUniverselle,
  testerKhaiba,
  testerNarcose
} from "../helpers/rolls.mjs";
import {
  lancerFormuleAlchimie,
  lancerInvocation,
  lancerSortilege
} from "../helpers/occulte.mjs";
import {
  lancerAttaqueArme,
  lancerResistanceDouleur
} from "../helpers/combat.mjs";
import { MARQUES_XP_META, ProgressionApp } from "../apps/progression-app.mjs";
import { IncarnationWizardApp } from "../apps/incarnation-wizard-app.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

const CYCLE_MARQUES_XP = ["", "coche", "cercle", "croixNep", "croixSim"];

const KAIM_META = {
  feu: { kaim: "Pyrim", icon: "fa-solid fa-fire", ringPos: "top" },
  air: { kaim: "Eolim", icon: "fa-solid fa-wind", ringPos: "top-right" },
  eau: { kaim: "Hydrim", icon: "fa-solid fa-droplet", ringPos: "bottom-right" },
  lune: { kaim: "Onirim", icon: "fa-solid fa-moon", ringPos: "bottom-left" },
  terre: { kaim: "Faerim", icon: "fa-solid fa-leaf", ringPos: "top-left" }
};

const SANTE_PILLS_META = {
  0: { shortLabel: "Indemne", malusHint: "+0", severity: "healthy" },
  1: { shortLabel: "Choqué", malusHint: "-0", severity: "mild" },
  2: { shortLabel: "Lég. Blessé", malusHint: "-10%", severity: "warn" },
  3: { shortLabel: "Blessé", malusHint: "-20%", severity: "injured" },
  4: { shortLabel: "Gravement", malusHint: "-40%", severity: "severe" },
  5: { shortLabel: "Incapacité", malusHint: "-60%", severity: "critical" },
  6: { shortLabel: "Mortel", malusHint: "HS", severity: "critical" }
};

const CERCLES_MAGIE_ORDER = [
  { key: "basse", label: "1er Cercle — Basse Magie", shortLabel: "Basse Magie" },
  { key: "haute", label: "2e Cercle — Haute Magie", shortLabel: "Haute Magie" },
  { key: "grandSecret", label: "3e Cercle — Grand Secret", shortLabel: "Grand Secret" }
];

const CERCLES_KABBALE_ORDER = [
  { key: "premier", label: "1er Cercle — Sceaux", shortLabel: "Sceaux" },
  { key: "deuxieme", label: "2e Cercle — Pentacles", shortLabel: "Pentacles" },
  { key: "troisieme", label: "3e Cercle — Clés", shortLabel: "Clés" }
];

const CERCLES_ALCHIMIE_ORDER = [
  { key: "oeuvreNoir", label: "1er Cercle — Œuvre au Noir", shortLabel: "Œuvre au Noir" },
  { key: "oeuvreBlanc", label: "2e Cercle — Œuvre au Blanc", shortLabel: "Œuvre au Blanc" },
  { key: "oeuvreRouge", label: "3e Cercle — Grand Œuvre (Œuvre au Rouge)", shortLabel: "Grand Œuvre" }
];

/**
 * Fiche de personnage Nephilim 2E basée sur ApplicationV2 (Foundry V14).
 * Esthétique Grimoire Sombre & Or avec onglet principal Synthèse.
 */
export class NephilimSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  #favoritesOnly = false;
  #collapsedGroups = new Set();
  #expandedItems = new Set();
  #resourceMode = "normal"; // "avantage" | "normal" | "desavantage"
  #globalMod = 0;
  #showPentacleConfig = false;

  /** @override */
  static DEFAULT_OPTIONS = {
    classes: ["nephilim2e", "sheet", "actor", "nephilim", "grimoire-theme"],
    position: {
      width: 1020,
      height: 800
    },
    window: {
      resizable: true
    },
    form: {
      submitOnChange: true
    },
    actions: {
      rollVisionKa: NephilimSheet.#onRollVisionKa,
      rollEnochien: NephilimSheet.#onRollEnochien,
      rollKhaiba: NephilimSheet.#onRollKhaiba,
      rollNarcose: NephilimSheet.#onRollNarcose,
      rollKaElement: NephilimSheet.#onRollKaElement,
      rollRessource: NephilimSheet.#onRollRessource,
      setResourceMode: NephilimSheet.#onSetResourceMode,
      setSante: NephilimSheet.#onSetSante,
      togglePentacleConfig: NephilimSheet.#onTogglePentacleConfig,
      adjustGlobalMod: NephilimSheet.#onAdjustGlobalMod,
      rollSauvegarde: NephilimSheet.#onRollSauvegarde,
      rollCaracteristique: NephilimSheet.#onRollCaracteristique,
      rollSubstatPotentiel: NephilimSheet.#onRollSubstatPotentiel,
      rollResistanceDouleur: NephilimSheet.#onRollResistanceDouleur,
      openTableUniverselle: NephilimSheet.#onOpenTableUniverselle,
      openJetPotentiel: NephilimSheet.#onOpenJetPotentiel,
      openProgression: NephilimSheet.#onOpenProgression,
      openIncarnationWizard: NephilimSheet.#onOpenIncarnationWizard,
      rollCompetence: NephilimSheet.#onRollCompetence,
      rollSpecialite: NephilimSheet.#onRollSpecialite,
      quickRollCompetence: NephilimSheet.#onQuickRollCompetence,
      quickRollSpecialite: NephilimSheet.#onQuickRollSpecialite,
      cycleXpMarque: NephilimSheet.#onCycleXpMarque,
      toggleFavori: NephilimSheet.#onToggleFavori,
      toggleItemFavori: NephilimSheet.#onToggleItemFavori,
      toggleFavoritesOnly: NephilimSheet.#onToggleFavoritesOnly,
      toggleGroup: NephilimSheet.#onToggleGroup,
      expandAllGroups: NephilimSheet.#onExpandAllGroups,
      collapseAllGroups: NephilimSheet.#onCollapseAllGroups,
      rollScience: NephilimSheet.#onRollScience,
      castSortilege: NephilimSheet.#onCastSortilege,
      castInvocation: NephilimSheet.#onCastInvocation,
      castFormule: NephilimSheet.#onCastFormule,
      resetAlchimieJour: NephilimSheet.#onResetAlchimieJour,
      attackArme: NephilimSheet.#onAttackArme,
      toggleEquipItem: NephilimSheet.#onToggleEquipItem,
      toggleItemDescription: NephilimSheet.#onToggleItemDescription,
      addSpecialite: NephilimSheet.#onAddSpecialite,
      deleteSpecialite: NephilimSheet.#onDeleteSpecialite,
      createItem: NephilimSheet.#onCreateItem,
      editItem: NephilimSheet.#onEditItem,
      deleteItem: NephilimSheet.#onDeleteItem
    }
  };

  /** @override */
  static PARTS = {
    header: {
      template: "systems/nephilim2e/templates/actor/nephilim-header.hbs"
    },
    tabs: {
      template: "templates/generic/tab-navigation.hbs"
    },
    pentacle: {
      template: "systems/nephilim2e/templates/actor/nephilim-pentacle.hbs",
      scrollable: [""]
    },
    simulacre: {
      template: "systems/nephilim2e/templates/actor/nephilim-simulacre.hbs",
      scrollable: [""]
    },
    competences: {
      template: "systems/nephilim2e/templates/actor/nephilim-competences.hbs",
      scrollable: [""]
    },
    occulte: {
      template: "systems/nephilim2e/templates/actor/nephilim-occulte.hbs",
      scrollable: [""]
    },
    equipement: {
      template: "systems/nephilim2e/templates/actor/nephilim-equipement.hbs",
      scrollable: [""]
    },
    notes: {
      template: "systems/nephilim2e/templates/actor/nephilim-notes.hbs",
      scrollable: [""]
    },
    footer: {
      template: "systems/nephilim2e/templates/actor/nephilim-footer.hbs"
    }
  };

  /** @override */
  static TABS = {
    sheet: {
      tabs: [
        { id: "pentacle", icon: "fa-solid fa-star", label: "NEPHILIM2E.Tabs.Pentacle" },
        { id: "simulacre", icon: "fa-solid fa-user", label: "NEPHILIM2E.Tabs.Simulacre" },
        { id: "competences", icon: "fa-solid fa-list-check", label: "NEPHILIM2E.Tabs.Competences" },
        { id: "occulte", icon: "fa-solid fa-wand-sparkles", label: "NEPHILIM2E.Tabs.Occulte" },
        { id: "equipement", icon: "fa-solid fa-backpack", label: "NEPHILIM2E.Tabs.Equipement" },
        { id: "notes", icon: "fa-solid fa-book-open", label: "NEPHILIM2E.Tabs.Notes" }
      ],
      initial: "pentacle"
    }
  };

  /**
   * Ouvre automatiquement l'Assistant d'Incarnation lorsqu'une Incarnation est glissée-déposée sur la fiche.
   * @override
   */
  async _onDropItem(event, item) {
    const isSameActor = this.document.uuid === item.parent?.uuid;
    const created = await super._onDropItem(event, item);

    if (!isSameActor && item.type === "incarnation") {
      const targetItem = Array.isArray(created) ? created[0] : created;
      if (targetItem) {
        new IncarnationWizardApp(this.document, targetItem).render({ force: true });
      }
    }
    return created;
  }

  /**
   * Prépare un objet d'affichage pour un item (avec état déplié, favori et description enrichie à la demande).
   */
  async #prepareItemEntry(item, cfg) {
    const isExpanded = this.#expandedItems.has(item.id);
    const rawDesc = item.system?.description ?? "";
    let enrichedDescription = "";
    if (isExpanded && rawDesc) {
      enrichedDescription = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
        rawDesc,
        { secrets: this.document.isOwner, relativeTo: item }
      );
    }

    const elKey = item.system?.element;
    const elCfg = elKey ? cfg.kaElements?.[elKey] : null;
    const elementLabel = elCfg ? game.i18n.localize(elCfg.label) : (elKey ?? "");

    const mondeKey = item.system?.monde;
    const mondeLabel = mondeKey ? (cfg.mondesKabbale?.[mondeKey] ?? mondeKey) : "";

    let cercleShort = "";
    if (item.type === "sortilege") {
      cercleShort = CERCLES_MAGIE_ORDER.find((c) => c.key === item.system?.cercle)?.shortLabel ?? "Basse Magie";
    } else if (item.type === "invocation") {
      cercleShort = CERCLES_KABBALE_ORDER.find((c) => c.key === item.system?.cercle)?.shortLabel ?? "Sceaux";
    } else if (item.type === "formule") {
      cercleShort = CERCLES_ALCHIMIE_ORDER.find((c) => c.key === item.system?.cercle)?.shortLabel ?? "Œuvre au Noir";
    }

    return {
      id: item.id,
      name: item.name,
      img: item.img,
      type: item.type,
      system: item.system,
      favori: Boolean(item.system?.favori),
      cercleShort,
      elementLabel,
      mondeLabel,
      isExpanded,
      hasDescription: Boolean(rawDesc && rawDesc.trim()),
      enrichedDescription
    };
  }

  /**
   * Classe une liste d'entrées occultes par cercle (triées par seuil croissant puis nom).
   */
  #groupByCercle(entries, cerclesOrder, fallbackKey) {
    const sortFn = (a, b) => {
      const sa = Number(a.system?.seuil) || 0;
      const sb = Number(b.system?.seuil) || 0;
      if (sa !== sb) return sa - sb;
      return a.name.localeCompare(b.name, "fr");
    };

    const buckets = new Map(
      cerclesOrder.map((c) => [c.key, { key: c.key, label: c.label, items: [] }])
    );

    for (const entry of entries) {
      const key = buckets.has(entry.system?.cercle) ? entry.system.cercle : fallbackKey;
      buckets.get(key).items.push(entry);
    }

    const result = [];
    for (const group of buckets.values()) {
      if (group.items.length > 0) {
        group.items.sort(sortFn);
        result.push(group);
      }
    }
    return result;
  }

  /** @override */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const actor = this.document;
    const system = actor.system;
    const cfg = CONFIG.NEPHILIM2E;

    context.actor = actor;
    context.system = system;
    context.config = cfg;
    context.editable = this.isEditable;
    context.activerConjonctions = game.settings.get("nephilim2e", "activerConjonctions");
    const jourKey = game.settings.get("nephilim2e", "jourPlanetaire");
    context.jourPlanetaireLabel = cfg.joursPlanetaires[jourKey]?.label ?? jourKey;
    context.activerCyclesBasaltiques = game.settings.get("nephilim2e", "activerCyclesBasaltiques");

    // 1. Pentacle & identité Kaïm
    const domKey = system.pentacle.dominant || "feu";
    const domCfg = cfg.kaElements[domKey] ?? cfg.kaElements.feu;
    const domKaim = KAIM_META[domKey]?.kaim ?? "Pyrim";
    const domElemLabel = game.i18n.localize(domCfg.label);
    context.dominantKaimHeader = `${domKaim} (Ka-${domElemLabel} dominant)`;
    context.showPentacleConfig = this.#showPentacleConfig;

    context.neutresChoices = Object.fromEntries(
      domCfg.neutres.map((k) => [k, game.i18n.localize(cfg.kaElements[k].label)])
    );
    context.opposesChoices = Object.fromEntries(
      domCfg.opposes.map((k) => [k, game.i18n.localize(cfg.kaElements[k].label)])
    );

    context.pentacleElements = Object.entries(cfg.kaElements).map(([key, elCfg]) => {
      const data = system.pentacle.elements[key];
      const modAstro = actor.getModificateurAstrologique(key);
      const kMeta = KAIM_META[key] ?? { kaim: "", icon: "fa-solid fa-star", ringPos: elCfg.position };
      const bonusCarac = Math.floor((Number(data.valeur) || 0) / 5);
      return {
        key,
        label: game.i18n.localize(elCfg.label),
        labelUpper: game.i18n.localize(elCfg.label).toUpperCase(),
        kaim: kMeta.kaim,
        icon: kMeta.icon,
        planete: elCfg.planete,
        symbole: elCfg.symbole,
        couleur: elCfg.couleur,
        position: kMeta.ringPos,
        isDominant: domKey === key,
        rang: data.rang,
        rangLabel: data.rangLabel,
        bonusCarac,
        valeur: data.valeur,
        stase: data.stase,
        cyclesBasaltiques: data.cyclesBasaltiques,
        blessuresMagiques: data.blessuresMagiques,
        modAstro,
        modAstroText: modAstro > 0 ? `+${modAstro}` : (modAstro < 0 ? `${modAstro}` : "0"),
        modAstroPct: modAstro > 0 ? `+${modAstro * 5}%` : (modAstro < 0 ? `${modAstro * 5}%` : "0%")
      };
    });

    // Résumé Éphémérides pour la barre de pied de page
    const domAstro = actor.getModificateurAstrologique(domKey);
    const domAstroStr = domAstro > 0 ? ` (+${domAstro} ${domElemLabel})` : (domAstro < 0 ? ` (${domAstro} ${domElemLabel})` : "");
    context.ephemeridesFooter = `${context.jourPlanetaireLabel}${domAstroStr}`;
    context.globalMod = this.#globalMod;
    context.globalModText = this.#globalMod >= 0 ? `+${this.#globalMod}%` : `${this.#globalMod}%`;
    context.combatActive = Boolean(game.combat?.started);

    // 2. Caractéristiques + Méta-caractéristiques
    context.caracteristiques = Object.entries(cfg.caracteristiques).map(([key, cCfg]) => {
      const data = system.simulacre.caracteristiques[key];
      return {
        key,
        abbr: cCfg.abbr,
        label: game.i18n.localize(cCfg.label),
        jetNom: cCfg.jetNom,
        element: cCfg.element,
        base: data.base,
        bonusKa: data.bonusKa,
        total: data.total
      };
    });

    // 3. Dés de Ressources Cthulhu Hack
    context.desChoices = Object.fromEntries(
      Object.entries(cfg.desRessources).map(([k, v]) => [k, v.label])
    );
    context.ressources = Object.entries(cfg.ressourcesCthulhu).map(([key, rCfg]) => ({
      key,
      label: game.i18n.localize(rCfg.label),
      icon: rCfg.icon,
      de: system.ressources[key].de,
      max: system.ressources[key].max
    }));
    context.resourceMode = this.#resourceMode;

    // 4. Santé (select + pilules cliquables dans le header)
    context.santeChoices = Object.fromEntries(
      Object.entries(cfg.niveauxSante).map(([k, v]) => [k, game.i18n.localize(v.label)])
    );
    context.santePills = Object.entries(cfg.niveauxSante).map(([key, sCfg]) => {
      const numKey = Number(key);
      const meta = SANTE_PILLS_META[numKey] ?? SANTE_PILLS_META[key] ?? { shortLabel: game.i18n.localize(sCfg.label), malusHint: "", severity: "warn" };
      return {
        key,
        label: game.i18n.localize(sCfg.label),
        shortLabel: meta.shortLabel,
        malusHint: meta.malusHint,
        severity: meta.severity,
        isActive: Number(system.sante.niveau) === numKey
      };
    });

    // 5. Groupes de compétences + spécialités + synthèse Favoris
    let totalFavoris = 0;
    let totalMarquesXp = 0;
    const favorisCompetences = [];

    const allGroups = Object.entries(cfg.groupesCompetences).map(([groupKey, gCfg]) => {
      const base = system.bases[groupKey] ?? 0;
      const groupLabel = game.i18n.localize(gCfg.label);

      const allSkills = gCfg.competences.map((skillKey) => {
        const sData = system.competences[groupKey][skillKey];
        const favori = Boolean(sData.favori);
        const marque = sData.marqueXp || (sData.cocherXp ? "coche" : "");
        const xpMeta = MARQUES_XP_META[marque] ?? MARQUES_XP_META[""];
        const skillLabel = game.i18n.localize(`NEPHILIM2E.Competences.${skillKey}`);
        const totalNep = base + sData.nephilim;
        const totalSim = base + sData.simulacre;

        if (favori) {
          totalFavoris++;
          favorisCompetences.push({
            isSpec: false,
            group: groupKey,
            groupLabel,
            skill: skillKey,
            label: skillLabel,
            totalNep,
            totalSim
          });
        }
        if (marque) totalMarquesXp++;
        return {
          key: skillKey,
          label: skillLabel,
          nephilim: sData.nephilim,
          simulacre: sData.simulacre,
          totalNep,
          totalSim,
          marqueXp: marque,
          xpSymbole: xpMeta.symbole,
          xpTooltip: marque ? `${xpMeta.label} (${xpMeta.gainTexte}) — Cliquer pour changer` : "Aucune marque XP — Cliquer pour marquer",
          favori
        };
      });

      const allSpecialites = system.specialites
        .map((sp, index) => {
          const marque = sp.marqueXp || (sp.cocherXp ? "coche" : "");
          const xpMeta = MARQUES_XP_META[marque] ?? MARQUES_XP_META[""];
          return {
            ...sp,
            index,
            favori: Boolean(sp.favori),
            marqueXp: marque,
            xpSymbole: xpMeta.symbole,
            xpTooltip: marque ? `${xpMeta.label} (${xpMeta.gainTexte}) — Cliquer pour changer` : "Aucune marque XP — Cliquer pour marquer",
            totalNep: base + sp.nephilim,
            totalSim: base + sp.simulacre
          };
        })
        .filter((sp) => sp.groupe === groupKey);

      for (const sp of allSpecialites) {
        if (sp.favori) {
          totalFavoris++;
          favorisCompetences.push({
            isSpec: true,
            group: groupKey,
            groupLabel,
            index: sp.index,
            label: sp.nom || "Spécialité",
            totalNep: sp.totalNep,
            totalSim: sp.totalSim
          });
        }
        if (sp.marqueXp) totalMarquesXp++;
      }

      const skills = this.#favoritesOnly ? allSkills.filter((sk) => sk.favori) : allSkills;
      const specialites = this.#favoritesOnly ? allSpecialites.filter((sp) => sp.favori) : allSpecialites;

      return {
        key: groupKey,
        label: groupLabel,
        labelUpper: groupLabel.toUpperCase(),
        formuleBase: gCfg.formuleBase,
        base,
        physique: gCfg.physique,
        isCollapsed: this.#collapsedGroups.has(groupKey),
        allSkills,
        skills,
        specialites,
        hasEntries: (skills.length + specialites.length) > 0
      };
    });

    context.favoritesOnly = this.#favoritesOnly;
    context.totalFavoris = totalFavoris;
    context.totalMarquesXp = totalMarquesXp;
    context.favorisCompetences = favorisCompetences;
    context.groupesCompetences = this.#favoritesOnly
      ? allGroups.filter((g) => g.hasEntries)
      : allGroups;

    // Compétences & spécialités favorites uniquement, classées par catégorie
    context.favorisCompetencesParGroupe = allGroups
      .map((grp) => {
        const items = [
          ...grp.allSkills
            .filter((sk) => sk.favori)
            .map((sk) => ({
              isSpec: false,
              group: grp.key,
              skill: sk.key,
              label: sk.label,
              totalNep: sk.totalNep,
              totalSim: sk.totalSim
            })),
          ...system.specialites
            .map((sp, index) => ({
              isSpec: true,
              group: grp.key,
              index,
              favori: Boolean(sp.favori),
              label: sp.nom || "Spécialité",
              totalNep: grp.base + sp.nephilim,
              totalSim: grp.base + sp.simulacre
            }))
            .filter((sp) => sp.groupe ? sp.groupe === grp.key : system.specialites[sp.index]?.groupe === grp.key)
            .filter((sp) => sp.favori)
        ];
        return {
          key: grp.key,
          labelUpper: grp.labelUpper,
          base: grp.base,
          items
        };
      })
      .filter((g) => g.items.length > 0);

    // Résumé Sciences Occultes & Énochien pour le panneau de synthèse
    const bestCircle = (obj, fallbackKey) => {
      let bestKey = fallbackKey;
      let bestVal = Number(obj?.[fallbackKey]) || 0;
      for (const [k, v] of Object.entries(obj ?? {})) {
        const num = Number(v) || 0;
        if (num > bestVal) {
          bestVal = num;
          bestKey = k;
        }
      }
      return { cercle: bestKey, score: bestVal };
    };
    const bestMagie = bestCircle(system.sciencesOccultes?.magie, "basse");
    const bestKabbale = bestCircle(system.sciencesOccultes?.kabbale, "premier");
    const bestAlchimie = bestCircle(system.sciencesOccultes?.alchimie, "oeuvreNoir");
    context.occultSynthesis = {
      magie: { ...bestMagie, label: `Magie (${domElemLabel})` },
      kabbale: { ...bestKabbale, label: "Kabbale" },
      alchimie: { ...bestAlchimie, label: "Alchimie" },
      enochien: { score: (Number(system.ka?.valeur) || 0) * 2 }
    };

    // 6. Items classés par type (avec état déplié + favori + description enrichie)
    const mapItems = (type) =>
      Promise.all(
        actor.items
          .filter((i) => i.type === type)
          .map((item) => this.#prepareItemEntry(item, cfg))
      );

    const [sortileges, invocations, formules, armes, armures, incarnations, equipements] =
      await Promise.all([
        mapItems("sortilege"),
        mapItems("invocation"),
        mapItems("formule"),
        mapItems("arme"),
        mapItems("armure"),
        mapItems("incarnation"),
        mapItems("equipement")
      ]);

    context.itemsByType = {
      sortilege: sortileges,
      invocation: invocations,
      formule: formules,
      arme: armes,
      armure: armures,
      incarnation: incarnations,
      equipement: equipements
    };

    // 6b. Sciences occultes classées par cercle
    context.occulteParCercle = {
      magie: this.#groupByCercle(sortileges, CERCLES_MAGIE_ORDER, "basse"),
      kabbale: this.#groupByCercle(invocations, CERCLES_KABBALE_ORDER, "premier"),
      alchimie: this.#groupByCercle(formules, CERCLES_ALCHIMIE_ORDER, "oeuvreNoir")
    };

    // 6c. Sorts / Invocations / Formules FAVORIS uniquement, classés par catégorie
    context.favorisOcculteParCategorie = [
      {
        key: "magie",
        label: "MAGIE — SORTILÈGES",
        items: sortileges.filter((i) => i.favori).map((i) => ({ ...i, castAction: "castSortilege" }))
      },
      {
        key: "kabbale",
        label: "KABBALE — INVOCATIONS",
        items: invocations.filter((i) => i.favori).map((i) => ({ ...i, castAction: "castInvocation" }))
      },
      {
        key: "alchimie",
        label: "ALCHIMIE — FORMULES",
        items: formules.filter((i) => i.favori).map((i) => ({ ...i, castAction: "castFormule" }))
      }
    ].filter((c) => c.items.length > 0);

    // 6d. Armes équipées pour accès direct sur l'onglet Synthèse
    context.armesEquipees = armes.filter((a) => Boolean(a.system?.equipe));

    // 7. Enrichissement HTML des notes et de la biographie du Simulacre
    context.enrichedNotes = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
      system.notes,
      { secrets: actor.isOwner, relativeTo: actor }
    );
    context.enrichedSimulacreBio = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
      system.simulacre?.biographie ?? "",
      { secrets: actor.isOwner, relativeTo: actor }
    );

    return context;
  }

  /**
   * Fusionne les champs édités des spécialités (nom, nephilim, simulacre) dans le tableau existant
   * AVANT la validation/nettoyage du DataModel dans _prepareSubmitData.
   * @override
   */
  _processFormData(event, form, formData) {
    const submitData = super._processFormData(event, form, formData);
    const submittedSpecs = submitData?.system?.specialites;
    if (submittedSpecs && typeof submittedSpecs === "object") {
      const currentSpecs = foundry.utils.deepClone(this.document.system.specialites ?? []);
      for (const [idxKey, patch] of Object.entries(submittedSpecs)) {
        const idx = Number(idxKey);
        if (!Number.isInteger(idx) || !currentSpecs[idx] || !patch || typeof patch !== "object") continue;
        foundry.utils.mergeObject(currentSpecs[idx], patch, { inplace: true });
      }
      submitData.system.specialites = currentSpecs;
    }
    return submitData;
  }

  /** @override */
  async _preparePartContext(partId, context, options) {
    context = await super._preparePartContext(partId, context, options);
    if (partId in (context.tabs ?? {})) {
      context.tab = context.tabs[partId];
    }
    return context;
  }

  async #demanderSourceCompetence({ label, totalNep, totalSim, malusSante }) {
    const malusHtml = malusSante
      ? `<p class="dialog-hint">Malus de santé appliqué : <strong>${malusSante}%</strong></p>`
      : "";

    const content = `
      <form class="neph-dialog-form">
        <p>Avec quelle compétence souhaitez-vous effectuer le jet de <strong>${label}</strong> ?</p>
        ${malusHtml}
        <div class="neph-dialog-row">
          <label>Modificateur de situation (%)</label>
          <input type="number" name="mod" value="${this.#globalMod}" />
        </div>
      </form>
    `;

    return foundry.applications.api.DialogV2.wait({
      window: { title: `Jet de compétence — ${label}` },
      content,
      buttons: [
        {
          action: "nep",
          label: `Nephilim (${totalNep}%)`,
          icon: "fa-solid fa-star",
          default: totalNep >= totalSim,
          callback: (event, button) => ({
            source: "nep",
            mod: Number(button.form?.elements?.mod?.value) || 0
          })
        },
        {
          action: "sim",
          label: `Simulacre (${totalSim}%)`,
          icon: "fa-solid fa-user",
          default: totalSim > totalNep,
          callback: (event, button) => ({
            source: "sim",
            mod: Number(button.form?.elements?.mod?.value) || 0
          })
        }
      ],
      rejectClose: false
    });
  }

  /* -------------------------------------------- */
  /* Actions (ApplicationV2)                      */
  /* -------------------------------------------- */

  static async #onRollVisionKa() {
    await lancerJetD100(this.document, {
      label: "Vision-Ka",
      seuilBase: this.document.system.ka.visionKa,
      modificateur: this.#globalMod,
      detail: `Ka (${this.document.system.ka.valeur}) × 3${this.#globalMod ? ` | Mod global ${this.#globalMod > 0 ? "+" : ""}${this.#globalMod}%` : ""}`
    });
  }

  static async #onRollEnochien() {
    const kaVal = Number(this.document.system.ka.valeur) || 0;
    await lancerJetD100(this.document, {
      label: "Énochien (Communication)",
      seuilBase: kaVal * 2,
      modificateur: this.#globalMod,
      detail: `Ka (${kaVal}) × 2${this.#globalMod ? ` | Mod global ${this.#globalMod > 0 ? "+" : ""}${this.#globalMod}%` : ""}`
    });
  }

  static async #onRollKhaiba() {
    await testerKhaiba(this.document);
  }

  static async #onRollNarcose() {
    await testerNarcose(this.document);
  }

  static async #onRollKaElement(event, target) {
    const elemKey = target.dataset.element;
    const elCfg = CONFIG.NEPHILIM2E.kaElements[elemKey];
    const elData = this.document.system.pentacle.elements[elemKey];
    if (!elCfg || !elData) return;

    const modAstro = this.document.getModificateurAstrologique(elemKey);
    const labelElem = game.i18n.localize(elCfg.label);

    const mult = await foundry.applications.api.DialogV2.wait({
      window: { title: `Jet de Ka-${labelElem}` },
      content: `<p>Ka-${labelElem} : <strong>${elData.valeur}</strong> (${elData.rangLabel}) | Conjonction : <strong>${modAstro >= 0 ? "+" : ""}${modAstro}</strong></p>`,
      buttons: [
        { action: "3", label: "× 3 (Basse Magie / Résistance)", default: true },
        { action: "2", label: "× 2 (Haute Magie)" },
        { action: "1", label: "× 1 (Grand Secret)" },
        { action: "tu", label: "Table Universelle", icon: "fa-solid fa-scale-balanced" }
      ],
      rejectClose: false
    });
    if (!mult) return;

    const kaEffectif = Math.max(0, elData.valeur + modAstro);
    if (mult === "tu") {
      return ouvrirTableUniverselle(this.document, {
        actifDefaut: kaEffectif,
        labelActif: `Ka-${labelElem} (${kaEffectif})`
      });
    }

    const m = Number(mult);
    await lancerJetD100(this.document, {
      label: `Ka-${labelElem} (×${m})`,
      seuilBase: kaEffectif * m,
      modificateur: this.#globalMod,
      detail: `(${elData.valeur} ${modAstro >= 0 ? "+" : ""}${modAstro} astro) × ${m}`
    });
  }

  static async #onRollRessource(event, target) {
    const modeForce = target.dataset.useMode ? this.#resourceMode : null;
    await lancerDeRessource(this.document, target.dataset.resKey, modeForce);
  }

  static async #onSetResourceMode(event, target) {
    const mode = target.dataset.mode;
    if (!["avantage", "normal", "desavantage"].includes(mode)) return;
    this.#resourceMode = mode;
    await this.render({ parts: ["pentacle"] });
  }

  static async #onSetSante(event, target) {
    const niveau = Number(target.dataset.sante);
    if (!Number.isInteger(niveau) || !(niveau in CONFIG.NEPHILIM2E.niveauxSante)) return;
    await this.document.update({ "system.sante.niveau": niveau });
  }

  static async #onTogglePentacleConfig() {
    this.#showPentacleConfig = !this.#showPentacleConfig;
    await this.render({ parts: ["pentacle"] });
  }

  static async #onAdjustGlobalMod(event, target) {
    const delta = target.dataset.delta;
    if (delta === "reset") this.#globalMod = 0;
    else this.#globalMod = Math.max(-50, Math.min(50, this.#globalMod + (Number(delta) || 0)));
    await this.render({ parts: ["footer"] });
  }

  static async #onRollSauvegarde(event, target) {
    await lancerSauvegarde(this.document, target.dataset.carac);
  }

  static async #onRollCaracteristique(event, target) {
    await lancerJetCaracteristique(this.document, target.dataset.carac, this.#globalMod);
  }

  static async #onRollSubstatPotentiel(event, target) {
    const field = target.dataset.field;
    const label = target.dataset.label || field;
    const pot = Number(this.document.system.simulacre?.[field]) || 0;
    await lancerJetPotentiel(this.document, { label, potentiel: pot, modDefaut: this.#globalMod });
  }

  static async #onRollResistanceDouleur() {
    await lancerResistanceDouleur(this.document);
  }

  static async #onOpenTableUniverselle() {
    await ouvrirTableUniverselle(this.document, {
      actifDefaut: this.document.system.ka.valeur,
      labelActif: `Ka (${this.document.system.ka.valeur})`
    });
  }

  static async #onOpenJetPotentiel() {
    await lancerJetPotentiel(this.document, { label: "Potentiel", potentiel: 10, modDefaut: this.#globalMod });
  }

  static async #onOpenProgression() {
    new ProgressionApp(this.document).render({ force: true });
  }

  static async #onOpenIncarnationWizard(event, target) {
    const item = target.dataset.itemId ? this.document.items.get(target.dataset.itemId) : null;
    new IncarnationWizardApp(this.document, item).render({ force: true });
  }

  static async #onQuickRollCompetence(event, target) {
    const { group, skill, source } = target.dataset;
    const gCfg = CONFIG.NEPHILIM2E.groupesCompetences[group];
    const sData = this.document.system.competences[group]?.[skill];
    if (!gCfg || !sData) return;

    const base = this.document.system.bases[group] ?? 0;
    const isSim = source === "sim";
    const score = isSim ? sData.simulacre : sData.nephilim;
    const originLabel = isSim ? "Simulacre" : "Nephilim";
    const malusSante = gCfg.physique
      ? this.document.system.sante.malusPhysique
      : this.document.system.sante.malusGlobal;
    const skillLabel = game.i18n.localize(`NEPHILIM2E.Competences.${skill}`);

    const details = [`Base ${base} + ${originLabel} ${score}`];
    if (malusSante) details.push(`Santé ${malusSante}%`);
    if (this.#globalMod) details.push(`Mod global ${this.#globalMod > 0 ? "+" : ""}${this.#globalMod}%`);

    await lancerJetD100(this.document, {
      label: `${skillLabel} (${originLabel})`,
      seuilBase: base + score,
      modificateur: malusSante + this.#globalMod,
      detail: details.join(" | "),
      origineSimulacre: isSim,
      xpTarget: (base + score > 0) ? { kind: "comp", group, skill, label: skillLabel } : null
    });
  }

  static async #onQuickRollSpecialite(event, target) {
    const index = Number(target.dataset.index);
    const sp = this.document.system.specialites[index];
    if (!sp) return;

    const gCfg = CONFIG.NEPHILIM2E.groupesCompetences[sp.groupe];
    const base = this.document.system.bases[sp.groupe] ?? 0;
    const isSim = target.dataset.source === "sim";
    const score = isSim ? sp.simulacre : sp.nephilim;
    const originLabel = isSim ? "Simulacre" : "Nephilim";
    const malusSante = gCfg?.physique
      ? this.document.system.sante.malusPhysique
      : this.document.system.sante.malusGlobal;
    const spLabel = sp.nom || "Spécialité";

    const details = [`Base ${base} + ${originLabel} ${score}`];
    if (malusSante) details.push(`Santé ${malusSante}%`);
    if (this.#globalMod) details.push(`Mod global ${this.#globalMod > 0 ? "+" : ""}${this.#globalMod}%`);

    await lancerJetD100(this.document, {
      label: `${spLabel} (${originLabel})`,
      seuilBase: base + score,
      modificateur: malusSante + this.#globalMod,
      detail: details.join(" | "),
      origineSimulacre: isSim,
      xpTarget: (base + score > 0) ? { kind: "spec", index, label: spLabel } : null
    });
  }

  static async #onRollCompetence(event, target) {
    const { group, skill } = target.dataset;
    const gCfg = CONFIG.NEPHILIM2E.groupesCompetences[group];
    const sData = this.document.system.competences[group]?.[skill];
    if (!gCfg || !sData) return;

    const base = this.document.system.bases[group] ?? 0;
    const totalNep = base + sData.nephilim;
    const totalSim = base + sData.simulacre;
    const malusSante = gCfg.physique
      ? this.document.system.sante.malusPhysique
      : this.document.system.sante.malusGlobal;
    const skillLabel = game.i18n.localize(`NEPHILIM2E.Competences.${skill}`);

    const choix = await this.#demanderSourceCompetence({
      label: skillLabel,
      totalNep,
      totalSim,
      malusSante
    });
    if (!choix) return;

    const isSim = choix.source === "sim";
    const score = isSim ? sData.simulacre : sData.nephilim;
    const originLabel = isSim ? "Simulacre" : "Nephilim";
    const modSit = choix.mod || 0;

    const details = [`Base ${base} + ${originLabel} ${score}`];
    if (malusSante) details.push(`Santé ${malusSante}%`);
    if (modSit) details.push(`Situation ${modSit > 0 ? "+" : ""}${modSit}%`);

    await lancerJetD100(this.document, {
      label: `${skillLabel} (${originLabel})`,
      seuilBase: base + score,
      modificateur: malusSante + modSit,
      detail: details.join(" | "),
      origineSimulacre: isSim,
      xpTarget: (base + score > 0)
        ? { kind: "comp", group, skill, label: skillLabel }
        : null
    });
  }

  static async #onRollSpecialite(event, target) {
    const index = Number(target.dataset.index);
    const sp = this.document.system.specialites[index];
    if (!sp) return;

    const gCfg = CONFIG.NEPHILIM2E.groupesCompetences[sp.groupe];
    const base = this.document.system.bases[sp.groupe] ?? 0;
    const totalNep = base + sp.nephilim;
    const totalSim = base + sp.simulacre;
    const malusSante = gCfg?.physique
      ? this.document.system.sante.malusPhysique
      : this.document.system.sante.malusGlobal;
    const spLabel = sp.nom || "Spécialité";

    const choix = await this.#demanderSourceCompetence({
      label: spLabel,
      totalNep,
      totalSim,
      malusSante
    });
    if (!choix) return;

    const isSim = choix.source === "sim";
    const score = isSim ? sp.simulacre : sp.nephilim;
    const originLabel = isSim ? "Simulacre" : "Nephilim";
    const modSit = choix.mod || 0;

    const details = [`Base ${base} + ${originLabel} ${score}`];
    if (malusSante) details.push(`Santé ${malusSante}%`);
    if (modSit) details.push(`Situation ${modSit > 0 ? "+" : ""}${modSit}%`);

    await lancerJetD100(this.document, {
      label: `${spLabel} (${originLabel})`,
      seuilBase: base + score,
      modificateur: malusSante + modSit,
      detail: details.join(" | "),
      origineSimulacre: isSim,
      xpTarget: (base + score > 0)
        ? { kind: "spec", index, label: spLabel }
        : null
    });
  }

  static async #onCycleXpMarque(event, target) {
    const { group, skill, index } = target.dataset;

    if (index !== undefined) {
      const idx = Number(index);
      const list = foundry.utils.deepClone(this.document.system.specialites ?? []);
      if (!list[idx]) return;
      const current = list[idx].marqueXp || (list[idx].cocherXp ? "coche" : "");
      const next = CYCLE_MARQUES_XP[(CYCLE_MARQUES_XP.indexOf(current) + 1) % CYCLE_MARQUES_XP.length];
      list[idx].marqueXp = next;
      list[idx].cocherXp = Boolean(next);
      await this.document.update({ "system.specialites": list });
      return;
    }

    if (group && skill) {
      const sk = this.document.system.competences[group]?.[skill];
      if (!sk) return;
      const current = sk.marqueXp || (sk.cocherXp ? "coche" : "");
      const next = CYCLE_MARQUES_XP[(CYCLE_MARQUES_XP.indexOf(current) + 1) % CYCLE_MARQUES_XP.length];
      await this.document.update({
        [`system.competences.${group}.${skill}.marqueXp`]: next,
        [`system.competences.${group}.${skill}.cocherXp`]: Boolean(next)
      });
    }
  }

  static async #onToggleFavori(event, target) {
    const { group, skill, index } = target.dataset;
    if (index !== undefined) {
      const idx = Number(index);
      const list = foundry.utils.deepClone(this.document.system.specialites);
      if (!list[idx]) return;
      list[idx].favori = !list[idx].favori;
      await this.document.update({ "system.specialites": list });
      return;
    }
    if (group && skill) {
      const current = Boolean(this.document.system.competences[group]?.[skill]?.favori);
      await this.document.update({
        [`system.competences.${group}.${skill}.favori`]: !current
      });
    }
  }

  static async #onToggleItemFavori(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (!item) return;
    await item.update({ "system.favori": !item.system?.favori });
  }

  static async #onToggleFavoritesOnly() {
    this.#favoritesOnly = !this.#favoritesOnly;
    await this.render({ parts: ["competences"] });
  }

  static async #onToggleGroup(event, target) {
    const groupKey = target.dataset.group;
    if (!groupKey) return;
    if (this.#collapsedGroups.has(groupKey)) this.#collapsedGroups.delete(groupKey);
    else this.#collapsedGroups.add(groupKey);
    await this.render({ parts: ["competences"] });
  }

  static async #onExpandAllGroups() {
    this.#collapsedGroups.clear();
    await this.render({ parts: ["competences"] });
  }

  static async #onCollapseAllGroups() {
    for (const groupKey of Object.keys(CONFIG.NEPHILIM2E.groupesCompetences)) {
      this.#collapsedGroups.add(groupKey);
    }
    await this.render({ parts: ["competences"] });
  }

  static async #onRollScience(event, target) {
    const { science, cercle, label } = target.dataset;
    const score = this.document.system.sciencesOccultes?.[science]?.[cercle] ?? 0;
    await lancerJetD100(this.document, {
      label,
      seuilBase: score,
      modificateur: this.document.system.sante.malusGlobal + this.#globalMod,
      detail: `Cercle occulte (${score}%)`
    });
  }

  static async #onCastSortilege(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await lancerSortilege(this.document, item);
  }

  static async #onCastInvocation(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await lancerInvocation(this.document, item);
  }

  static async #onCastFormule(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await lancerFormuleAlchimie(this.document, item);
  }

  static async #onResetAlchimieJour() {
    const formules = this.document.items.filter((i) => i.type === "formule");
    if (!formules.length) return;
    const updates = formules.map((item) => {
      const cfg = CONFIG.NEPHILIM2E.cerclesAlchimie[item.system.cercle] ?? CONFIG.NEPHILIM2E.cerclesAlchimie.oeuvreNoir;
      return { _id: item.id, "system.multiplicateurJour": cfg.multiplicateur };
    });
    await this.document.updateEmbeddedDocuments("Item", updates);
    ui.notifications.info("Multiplicateurs journaliers d'Alchimie réinitialisés.");
  }

  static async #onAttackArme(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await lancerAttaqueArme(this.document, item);
  }

  static async #onToggleEquipItem(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await item.update({ "system.equipe": !item.system.equipe });
  }

  static async #onToggleItemDescription(event, target) {
    const itemId = target.dataset.itemId;
    if (!itemId) return;
    if (this.#expandedItems.has(itemId)) this.#expandedItems.delete(itemId);
    else this.#expandedItems.add(itemId);
    const part = target.dataset.part || (this.tabGroups?.sheet === "equipement" ? "equipement" : "occulte");
    await this.render({ parts: [part] });
  }

  static async #onAddSpecialite(event, target) {
    const groupe = target.dataset.group || "langues";
    const list = foundry.utils.deepClone(this.document.system.specialites);
    list.push({
      id: foundry.utils.randomID(),
      groupe,
      nom: "Nouvelle spécialité",
      nephilim: 0,
      simulacre: 0,
      cocherXp: false,
      marqueXp: "",
      favori: this.#favoritesOnly
    });
    this.#collapsedGroups.delete(groupe);
    await this.document.update({ "system.specialites": list });
  }

  static async #onDeleteSpecialite(event, target) {
    const index = Number(target.dataset.index);
    const list = foundry.utils.deepClone(this.document.system.specialites);
    list.splice(index, 1);
    await this.document.update({ "system.specialites": list });
  }

  static async #onCreateItem(event, target) {
    const type = target.dataset.type;
    if (type === "incarnation") {
      new IncarnationWizardApp(this.document, null).render({ force: true });
      return;
    }
    const name = `Nouveau ${game.i18n.localize(`TYPES.Item.${type}`)}`;
    const [created] = await this.document.createEmbeddedDocuments("Item", [{ name, type }]);
    created?.sheet?.render({ force: true });
  }

  static async #onEditItem(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    item?.sheet?.render({ force: true });
  }

  static async #onDeleteItem(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) {
      this.#expandedItems.delete(item.id);
      await item.delete();
    }
  }
}
