import { NEPHILIM2E } from "./module/config.mjs";
import { NephilimActor } from "./module/documents/actor.mjs";
import { NephilimItem } from "./module/documents/item.mjs";

import { NephilimDataModel } from "./module/data/actor/nephilim.mjs";
import { HumainDataModel } from "./module/data/actor/humain.mjs";
import { CreatureDataModel } from "./module/data/actor/creature.mjs";

import { ArmeDataModel } from "./module/data/item/arme.mjs";
import { ArmureDataModel } from "./module/data/item/armure.mjs";
import { SortilegeDataModel } from "./module/data/item/sortilege.mjs";
import { InvocationDataModel } from "./module/data/item/invocation.mjs";
import { FormuleDataModel } from "./module/data/item/formule.mjs";
import { IncarnationDataModel } from "./module/data/item/incarnation.mjs";
import { EquipementDataModel } from "./module/data/item/equipement.mjs";

import { NephilimSheet } from "./module/sheets/nephilim-sheet.mjs";
import { HumainSheet } from "./module/sheets/humain-sheet.mjs";
import { CreatureSheet } from "./module/sheets/creature-sheet.mjs";
import { NephilimItemSheet } from "./module/sheets/item-sheet.mjs";

import { EphemeridesApp } from "./module/apps/ephemerides-app.mjs";
import { ProgressionApp, appliquerGainProgression } from "./module/apps/progression-app.mjs";
import { IncarnationWizardApp } from "./module/apps/incarnation-wizard-app.mjs";

import { lancerJetPotentiel, ouvrirTableUniverselle, testerKhaiba, testerNarcose, testerOmbre } from "./module/helpers/rolls.mjs";
import {
  lancerApparitionKabbale,
  lancerContratKabbale,
  lancerSecondeOperationMagie,
  lancerTransmutationAlchimie,
  tirerMaladresseAlchimie,
  tirerMaladresseMagie
} from "./module/helpers/occulte.mjs";
import {
  appliquerBlessure,
  resoudreDommages
} from "./module/helpers/combat.mjs";
import {
  importerCompendiums,
  ouvrirImportateurCompendiums
} from "./module/helpers/compendiums.mjs";
import { registerImagePopoutZoom } from "./module/helpers/image-zoom.mjs";
import { registerSimpleCalendarSync, synchroniserDepuisSCR } from "./module/helpers/simple-calendar-sync.mjs";

/* -------------------------------------------- */
/*  Initialisation du système (Foundry V14)     */
/* -------------------------------------------- */

Hooks.once("init", () => {
  console.log("Nephilim 2E | Initialisation du système Foundry V14");

  game.nephilim2e = {
    NephilimActor,
    NephilimItem,
    EphemeridesApp,
    ProgressionApp,
    IncarnationWizardApp,
    config: NEPHILIM2E,
    ouvrirEphemerides: () => EphemeridesApp.getInstance().render({ force: true }),
    synchroniserSCR: (options = {}) => synchroniserDepuisSCR(options),
    ouvrirProgression: (actor = null) => {
      const target = actor ?? canvas.tokens?.controlled?.[0]?.actor ?? game.user.character;
      if (!target || target.type !== "nephilim") {
        return ui.notifications.warn("Sélectionnez un acteur Nephilim pour ouvrir l'assistant de Progression.");
      }
      return new ProgressionApp(target).render({ force: true });
    },
    ouvrirAssistantIncarnation: (actor = null, item = null) => {
      const target = actor ?? canvas.tokens?.controlled?.[0]?.actor ?? game.user.character;
      if (!target || target.type !== "nephilim") {
        return ui.notifications.warn("Sélectionnez un acteur Nephilim pour ouvrir l'Assistant d'Incarnation.");
      }
      return new IncarnationWizardApp(target, item).render({ force: true });
    },
    tableUniverselle: (actor = null, options = {}) => ouvrirTableUniverselle(actor, options),
    jetPotentiel: (actor = null, options = {}) => lancerJetPotentiel(actor, options),
    maladresseMagie: (actor = null, options = {}) => tirerMaladresseMagie(actor, options),
    maladresseAlchimie: (actor = null, options = {}) => tirerMaladresseAlchimie(actor, options),
    resoudreDommages: (attacker = null, options = {}) => resoudreDommages(attacker, options),
    testerOmbre: (actor) => testerOmbre(actor),
    testerKhaiba: (actor) => testerKhaiba(actor),
    testerNarcose: (actor) => testerNarcose(actor),
    importerCompendiums: (options = {}) => importerCompendiums(options),
    ouvrirImportateurCompendiums: () => ouvrirImportateurCompendiums()
  };
  CONFIG.NEPHILIM2E = NEPHILIM2E;

  CONFIG.Combat.initiative = {
    formula: "@initiative",
    decimals: 0
  };

  CONFIG.Actor.documentClass = NephilimActor;
  CONFIG.Item.documentClass = NephilimItem;

  Object.assign(CONFIG.Actor.dataModels, {
    nephilim: NephilimDataModel,
    humain: HumainDataModel,
    creature: CreatureDataModel
  });

  Object.assign(CONFIG.Item.dataModels, {
    arme: ArmeDataModel,
    armure: ArmureDataModel,
    sortilege: SortilegeDataModel,
    invocation: InvocationDataModel,
    formule: FormuleDataModel,
    incarnation: IncarnationDataModel,
    equipement: EquipementDataModel
  });

  const { Actors, Items } = foundry.documents.collections;
  Actors.registerSheet("nephilim2e", NephilimSheet, {
    types: ["nephilim"],
    makeDefault: true,
    label: "Fiche Nephilim 2E"
  });
  Actors.registerSheet("nephilim2e", HumainSheet, {
    types: ["humain"],
    makeDefault: true,
    label: "Fiche Humain / PNJ"
  });
  Actors.registerSheet("nephilim2e", CreatureSheet, {
    types: ["creature"],
    makeDefault: true,
    label: "Fiche Créature / Entité"
  });
  Items.registerSheet("nephilim2e", NephilimItemSheet, {
    makeDefault: true,
    label: "Fiche Objet Nephilim 2E"
  });

  _registerSystemSettings();
  registerImagePopoutZoom();
  registerSimpleCalendarSync();
});

/* -------------------------------------------- */
/*  Onglet dédié "Nephilim" dans SceneControls  */
/* -------------------------------------------- */

Hooks.on("getSceneControlButtons", (controls) => {
  controls.nephilim ??= {
    name: "nephilim",
    title: "Nephilim 2E & Modules",
    icon: "fa-solid fa-sun",
    order: 20,
    visible: true,
    onChange: () => {},
    onToolChange: () => {},
    tools: {}
  };

  if (game.user.isGM) {
    controls.nephilim.tools.ephemerides = {
      name: "ephemerides",
      title: "Éphémérides & Conjonctions (MJ)",
      icon: "fa-solid fa-moon",
      order: 1,
      button: true,
      visible: true,
      onChange: () => EphemeridesApp.getInstance().render({ force: true })
    };
    controls.nephilim.tools.compendiums = {
      name: "compendiums",
      title: "Importer les Compendiums Nephilim 2E (MJ)",
      icon: "fa-solid fa-book-atlas",
      order: 2,
      button: true,
      visible: true,
      onChange: () => ouvrirImportateurCompendiums()
    };
  }
});

/* -------------------------------------------- */
/*  Actions interactives dans le Chat (V14)     */
/* -------------------------------------------- */

function _bindChatButton(html, action, handler) {
  html.querySelectorAll(`button[data-action='${action}']`).forEach((btn) => {
    btn.addEventListener("click", async (event) => {
      const button = event.currentTarget;
      button.disabled = true;
      try {
        const actor = button.dataset.actorUuid ? await fromUuid(button.dataset.actorUuid) : null;
        if (button.dataset.actorUuid && (!actor || !actor.isOwner)) {
          button.disabled = false;
          return ui.notifications.warn("Vous n'avez pas la permission de modifier cet acteur.");
        }
        const resultLabel = await handler(button, actor);
        if (resultLabel) {
          button.innerHTML = `<i class="fa-solid fa-check"></i> ${resultLabel}`;
        } else {
          button.disabled = false;
        }
      } catch (err) {
        button.disabled = false;
        console.error(`Nephilim 2E | Erreur action chat '${action}' :`, err);
      }
    });
  });
}

Hooks.on("renderChatMessageHTML", (message, html) => {
  _bindChatButton(html, "degraderRessource", async (btn, actor) => {
    const { resKey, nextDie } = btn.dataset;
    await actor.update({ [`system.ressources.${resKey}.de`]: nextDie });
    return `Dégradé à ${nextDie}`;
  });

  _bindChatButton(html, "cocherXp", async (btn, actor) => {
    const { xpKind, xpGroup, xpSkill, xpIndex, xpMarque, xpPath } = btn.dataset;
    const marque = xpMarque || "coche";

    if (xpKind === "spec") {
      const idx = Number(xpIndex);
      const list = foundry.utils.deepClone(actor.system.specialites ?? []);
      if (!list[idx]) return null;
      list[idx].marqueXp = marque;
      list[idx].cocherXp = true;
      await actor.update({ "system.specialites": list });
      return `Marquée (${marque})`;
    }
    if (xpKind === "comp" && xpGroup && xpSkill) {
      await actor.update({
        [`system.competences.${xpGroup}.${xpSkill}.marqueXp`]: marque,
        [`system.competences.${xpGroup}.${xpSkill}.cocherXp`]: true
      });
      return `Marquée (${marque})`;
    }
    if (xpPath) {
      await actor.update({ [xpPath]: true });
      return "XP cochée";
    }
    return null;
  });

  _bindChatButton(html, "appliquerGainCompetence", async (btn, actor) => {
    const { targetValue, delta } = btn.dataset;
    const msg = await appliquerGainProgression(actor, targetValue, Number(delta));
    return msg || "Gain appliqué";
  });

  _bindChatButton(html, "testerOmbre", async (btn, actor) => {
    await testerOmbre(actor);
    return "Test d'Ombre effectué";
  });

  _bindChatButton(html, "secondeOpMagie", async (btn, actor) => {
    await lancerSecondeOperationMagie(actor, {
      nom: btn.dataset.nom,
      cercle: btn.dataset.cercle,
      element: btn.dataset.element,
      mult: Number(btn.dataset.mult),
      staseBonus: Number(btn.dataset.staseBonus) || 0
    });
    return `Jet Ka ×${btn.dataset.mult} effectué`;
  });

  _bindChatButton(html, "depenserStase", async (btn, actor) => {
    const elem = btn.dataset.element;
    const pts = Number(btn.dataset.points) || 0;
    const actuel = Number(actor.system.pentacle?.elements?.[elem]?.stase) || 0;
    const nouveau = Math.max(0, actuel - pts);
    await actor.update({ [`system.pentacle.elements.${elem}.stase`]: nouveau });
    return `Stase mise à jour (${nouveau})`;
  });

  _bindChatButton(html, "sacrifierKa", async (btn, actor) => {
    const elem = btn.dataset.element;
    const cout = Number(btn.dataset.cout) || 1;
    const actuel = Number(actor.system.pentacle?.elements?.[elem]?.valeur) || 0;
    const nouveau = Math.max(0, actuel - cout);
    const updateData = {
      "system.pentacle.calculAuto": false,
      [`system.pentacle.elements.${elem}.valeur`]: nouveau
    };
    if (actor.system.pentacle.dominant === elem) {
      updateData["system.ka.valeur"] = Math.max(0, (Number(actor.system.ka.valeur) || 0) - cout);
    }
    await actor.update(updateData);
    return `Ka sacrifié (${actuel} → ${nouveau})`;
  });

  _bindChatButton(html, "maladresseMagie", async (btn, actor) => {
    await tirerMaladresseMagie(actor, { cercle: btn.dataset.cercle, nom: btn.dataset.nom });
    return "Maladresse tirée";
  });

  _bindChatButton(html, "ajouterKhaiba", async (btn, actor) => {
    const delta = Number(btn.dataset.delta) || 1;
    const actuel = Number(actor.system.ka?.khaiba) || 0;
    const nouveau = Math.min(100, actuel + delta);
    await actor.update({ "system.ka.khaiba": nouveau });
    return `Khaïba : ${nouveau}%`;
  });

  _bindChatButton(html, "apparitionKabbale", async (btn, actor) => {
    const item = actor.items.get(btn.dataset.itemId);
    if (!item) return null;
    await lancerApparitionKabbale(actor, item, Number(btn.dataset.mod) || 0);
    return "Apparition testée";
  });

  _bindChatButton(html, "contratKabbale", async (btn, actor) => {
    await lancerContratKabbale(actor, {
      nom: btn.dataset.nom,
      contrat: Number(btn.dataset.contrat),
      rupture: btn.dataset.rupture
    });
    return "Contrat testé";
  });

  _bindChatButton(html, "transmutationAlchimie", async (btn, actor) => {
    await lancerTransmutationAlchimie(actor, {
      itemId: btn.dataset.itemId,
      nom: btn.dataset.nom,
      element: btn.dataset.element,
      kaAthanor: Number(btn.dataset.kaAthanor),
      mult: Number(btn.dataset.mult),
      dosesRequises: Number(btn.dataset.dosesRequises) || 1
    });
    return `Transmutation ×${btn.dataset.mult} effectuée`;
  });

  _bindChatButton(html, "consommerDoses", async (btn, actor) => {
    const item = actor.items.get(btn.dataset.itemId);
    if (!item) return null;
    const doses = Number(btn.dataset.doses) || 1;
    const reste = Math.max(0, (Number(item.system.dosesDisponibles) || 0) - doses);
    await item.update({ "system.dosesDisponibles": reste });
    return `Doses restantes : ${reste}`;
  });

  _bindChatButton(html, "majMultAlchimie", async (btn, actor) => {
    const item = actor.items.get(btn.dataset.itemId);
    if (!item) return null;
    const nextMult = Math.max(0, Number(btn.dataset.nextMult) || 0);
    await item.update({ "system.multiplicateurJour": nextMult });
    return `Multiplicateur du jour : ×${nextMult}`;
  });

  _bindChatButton(html, "maladresseAlchimie", async (btn, actor) => {
    await tirerMaladresseAlchimie(actor, { nom: btn.dataset.nom });
    return "Incident tiré";
  });

  _bindChatButton(html, "consommerMunitions", async (btn, actor) => {
    const item = actor.items.get(btn.dataset.itemId);
    if (!item) return null;
    const count = Number(btn.dataset.count) || 1;
    const reste = Math.max(0, (Number(item.system.munitions) || 0) - count);
    await item.update({ "system.munitions": reste });
    return `Munitions restantes : ${reste}`;
  });

  _bindChatButton(html, "resoudreDommages", async (btn, actor) => {
    const res = await resoudreDommages(actor, {
      armeNom: btn.dataset.armeNom,
      typeArme: btn.dataset.typeArme,
      domBase: Number(btn.dataset.domBase) || 0,
      potGravite: Number(btn.dataset.potGravite) || 0
    });
    return res ? "Dommages calculés" : null;
  });

  _bindChatButton(html, "appliquerBlessure", async (btn) => {
    const niveaux = Number(btn.dataset.niveaux) || 0;
    let targetActor = btn.dataset.targetUuid ? await fromUuid(btn.dataset.targetUuid) : null;
    if (!targetActor) {
      targetActor = canvas.tokens?.controlled?.[0]?.actor ?? Array.from(game.user.targets ?? [])[0]?.actor ?? null;
    }
    if (!targetActor) {
      ui.notifications.warn("Sélectionnez ou ciblez un token sur la scène pour appliquer la blessure.");
      return null;
    }
    if (!targetActor.isOwner) {
      ui.notifications.warn("Vous n'avez pas la permission de modifier cet acteur.");
      return null;
    }
    const etatLabel = await appliquerBlessure(targetActor, niveaux);
    return etatLabel ? `${targetActor.name} → ${etatLabel}` : null;
  });
});

/* -------------------------------------------- */
/*  Paramètres du monde                         */
/* -------------------------------------------- */

function _registerSystemSettings() {
  const { StringField, NumberField, BooleanField } = foundry.data.fields;
  const onAstroChange = () => {
    EphemeridesApp.rafraichirFichesOuvertes();
    EphemeridesApp.rafraichirSiOuvert();
  };

  game.settings.register("nephilim2e", "activerConjonctions", {
    name: "NEPHILIM2E.Settings.ActiverConjonctions.Name",
    hint: "NEPHILIM2E.Settings.ActiverConjonctions.Hint",
    scope: "world",
    config: true,
    type: new BooleanField({ initial: true }),
    default: true,
    onChange: onAstroChange
  });

  game.settings.register("nephilim2e", "syncSimpleCalendar", {
    name: "NEPHILIM2E.Settings.SyncSimpleCalendar.Name",
    hint: "NEPHILIM2E.Settings.SyncSimpleCalendar.Hint",
    scope: "world",
    config: true,
    type: new BooleanField({ initial: false }),
    default: false,
    onChange: () => EphemeridesApp.rafraichirSiOuvert()
  });

  game.settings.register("nephilim2e", "scrAnnoncerAuto", {
    name: "NEPHILIM2E.Settings.ScrAnnoncerAuto.Name",
    hint: "NEPHILIM2E.Settings.ScrAnnoncerAuto.Hint",
    scope: "world",
    config: true,
    type: new BooleanField({ initial: false }),
    default: false
  });

  game.settings.register("nephilim2e", "scrDerniereDate", {
    name: "Dernière date SCR traitée",
    scope: "world",
    config: false,
    type: new StringField({ initial: "" }),
    default: ""
  });

  game.settings.register("nephilim2e", "jourPlanetaire", {
    name: "NEPHILIM2E.Settings.JourPlanetaire.Name",
    hint: "NEPHILIM2E.Settings.JourPlanetaire.Hint",
    scope: "world",
    config: true,
    type: new StringField({
      choices: Object.fromEntries(
        Object.entries(NEPHILIM2E.joursPlanetaires).map(([k, v]) => [k, v.label])
      ),
      initial: "lundi"
    }),
    default: "lundi",
    onChange: onAstroChange
  });

  game.settings.register("nephilim2e", "moisZodiacal", {
    name: "NEPHILIM2E.Settings.MoisZodiacal.Name",
    hint: "NEPHILIM2E.Settings.MoisZodiacal.Hint",
    scope: "world",
    config: true,
    type: new StringField({
      choices: Object.fromEntries(
        Object.entries(NEPHILIM2E.moisZodiacaux).map(([k, v]) => [k, v.label])
      ),
      initial: "belier"
    }),
    default: "belier",
    onChange: onAstroChange
  });

  game.settings.register("nephilim2e", "champDominantJour", {
    name: "Champ magique dominant du jour",
    hint: "Champ actif pour la journée (géré automatiquement par le Panneau MJ Éphémérides).",
    scope: "world",
    config: false,
    type: new StringField({
      choices: ["feu", "air", "eau", "lune", "terre", "orichalque", "aucun"],
      initial: "lune"
    }),
    default: "lune",
    onChange: onAstroChange
  });

  game.settings.register("nephilim2e", "modificateurAstrologique", {
    name: "NEPHILIM2E.Settings.ModificateurAstrologique.Name",
    hint: "NEPHILIM2E.Settings.ModificateurAstrologique.Hint",
    scope: "world",
    config: true,
    type: new NumberField({ integer: true, nullable: false, initial: 0, min: -10, max: 10 }),
    default: 0,
    onChange: onAstroChange
  });

  game.settings.register("nephilim2e", "activerCyclesBasaltiques", {
    name: "NEPHILIM2E.Settings.ActiverCyclesBasaltiques.Name",
    hint: "NEPHILIM2E.Settings.ActiverCyclesBasaltiques.Hint",
    scope: "world",
    config: true,
    type: new BooleanField({ initial: true }),
    default: true,
    onChange: onAstroChange
  });
}
