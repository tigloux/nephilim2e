import { lancerJetD100, lancerJetPotentiel, ouvrirTableUniverselle } from "../helpers/rolls.mjs";
import { lancerAttaqueArme, lancerResistanceDouleur } from "../helpers/combat.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

const SANTE_PILLS_META = {
  0: { shortLabel: "Indemne", malusHint: "+0", severity: "healthy" },
  1: { shortLabel: "Choqué", malusHint: "-0", severity: "mild" },
  2: { shortLabel: "Lég. Blessé", malusHint: "-10%", severity: "warn" },
  3: { shortLabel: "Blessé", malusHint: "-20%", severity: "injured" },
  4: { shortLabel: "Gravement", malusHint: "-40%", severity: "severe" },
  5: { shortLabel: "Incapacité", malusHint: "-60%", severity: "critical" },
  6: { shortLabel: "Mortel", malusHint: "HS", severity: "critical" }
};

/**
 * Fiche Humain / PNJ Nephilim 2E (Foundry V14 — Thème Grimoire Ardoise & Argent).
 */
export class HumainSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["nephilim2e", "sheet", "actor", "humain", "grimoire-theme", "pnj-theme"],
    position: { width: 780, height: 700 },
    window: { resizable: true },
    form: { submitOnChange: true },
    actions: {
      setSante: HumainSheet.#onSetSante,
      rollCaracteristique: HumainSheet.#onRollCaracteristique,
      rollKaSoleil: HumainSheet.#onRollKaSoleil,
      openTableUniverselle: HumainSheet.#onOpenTableUniverselle,
      addCompetence: HumainSheet.#onAddCompetence,
      deleteCompetence: HumainSheet.#onDeleteCompetence,
      rollCompetence: HumainSheet.#onRollCompetence,
      rollResistanceDouleur: HumainSheet.#onRollResistanceDouleur,
      attackArme: HumainSheet.#onAttackArme,
      toggleEquipItem: HumainSheet.#onToggleEquipItem,
      createItem: HumainSheet.#onCreateItem,
      editItem: HumainSheet.#onEditItem,
      deleteItem: HumainSheet.#onDeleteItem
    }
  };

  static PARTS = {
    body: {
      template: "systems/nephilim2e/templates/actor/humain-sheet.hbs",
      scrollable: [""]
    }
  };

  /**
   * Préserve les champs non soumis (ex. id) des compétences ArrayField lors de submitOnChange.
   * @override
   */
  _processFormData(event, form, formData) {
    const submitData = super._processFormData(event, form, formData);
    const submittedComps = submitData?.system?.competences;
    if (submittedComps && typeof submittedComps === "object") {
      const currentComps = foundry.utils.deepClone(this.document.system.competences ?? []);
      for (const [idxKey, patch] of Object.entries(submittedComps)) {
        const idx = Number(idxKey);
        if (!Number.isInteger(idx) || !currentComps[idx] || !patch || typeof patch !== "object") continue;
        foundry.utils.mergeObject(currentComps[idx], patch, { inplace: true });
      }
      submitData.system.competences = currentComps;
    }
    return submitData;
  }

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const actor = this.document;
    const system = actor.system;
    const cfg = CONFIG.NEPHILIM2E;

    context.actor = actor;
    context.system = system;
    context.editable = this.isEditable;

    context.caracteristiques = Object.entries(cfg.caracteristiques).map(([key, cCfg]) => ({
      key,
      abbr: cCfg.abbr,
      label: game.i18n.localize(cCfg.label),
      jetNom: cCfg.jetNom,
      valeur: Number(system.caracteristiques?.[key]) || 0
    }));

    context.santePills = Object.entries(cfg.niveauxSante).map(([key, sCfg]) => {
      const numKey = Number(key);
      const meta = SANTE_PILLS_META[numKey] ?? { shortLabel: game.i18n.localize(sCfg.label), malusHint: "", severity: "warn" };
      return {
        key,
        label: game.i18n.localize(sCfg.label),
        shortLabel: meta.shortLabel,
        malusHint: meta.malusHint,
        severity: meta.severity,
        isActive: Number(system.sante?.niveau) === numKey
      };
    });

    context.armes = actor.items.filter((i) => i.type === "arme");
    context.armures = actor.items.filter((i) => i.type === "armure");
    context.enrichedNotes = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
      system.notes ?? "",
      { secrets: actor.isOwner, relativeTo: actor }
    );
    return context;
  }

  static async #onSetSante(event, target) {
    const niveau = Number(target.dataset.sante);
    if (!Number.isInteger(niveau) || !(niveau in CONFIG.NEPHILIM2E.niveauxSante)) return;
    await this.document.update({ "system.sante.niveau": niveau });
  }

  static async #onRollCaracteristique(event, target) {
    const key = target.dataset.carac;
    const cCfg = CONFIG.NEPHILIM2E.caracteristiques[key];
    const val = Number(this.document.system.caracteristiques?.[key]) || 0;
    if (!cCfg) return;
    const label = game.i18n.localize(cCfg.label);
    await lancerJetD100(this.document, {
      label: `${cCfg.jetNom} — ${label} (×2)`,
      seuilBase: val * 2,
      modificateur: this.document.system.sante?.malusGlobal || 0,
      detail: `${label} ${val} × 2`
    });
  }

  static async #onRollKaSoleil() {
    const val = Number(this.document.system.caracteristiques?.kaSoleil) || 0;
    await lancerJetPotentiel(this.document, { label: "Ka-Soleil", potentiel: val });
  }

  static async #onOpenTableUniverselle() {
    await ouvrirTableUniverselle(this.document, {
      actifDefaut: Number(this.document.system.caracteristiques?.kaSoleil) || 10,
      labelActif: `Ka-Soleil (${this.document.system.caracteristiques?.kaSoleil ?? 10})`
    });
  }

  static async #onAddCompetence() {
    const list = foundry.utils.deepClone(this.document.system.competences ?? []);
    list.push({ id: foundry.utils.randomID(), nom: "Compétence", valeur: 40 });
    await this.document.update({ "system.competences": list });
  }

  static async #onDeleteCompetence(event, target) {
    const index = Number(target.dataset.index);
    const list = foundry.utils.deepClone(this.document.system.competences ?? []);
    list.splice(index, 1);
    await this.document.update({ "system.competences": list });
  }

  static async #onRollCompetence(event, target) {
    const index = Number(target.dataset.index);
    const comp = this.document.system.competences?.[index];
    if (!comp) return;
    await lancerJetD100(this.document, {
      label: comp.nom,
      seuilBase: comp.valeur,
      modificateur: this.document.system.sante?.malusGlobal || 0
    });
  }

  static async #onRollResistanceDouleur() {
    await lancerResistanceDouleur(this.document);
  }

  static async #onAttackArme(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await lancerAttaqueArme(this.document, item);
  }

  static async #onToggleEquipItem(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await item.update({ "system.equipe": !item.system.equipe });
  }

  static async #onCreateItem(event, target) {
    const type = target.dataset.type;
    const [created] = await this.document.createEmbeddedDocuments("Item", [{ name: `Nouveau ${type}`, type }]);
    created?.sheet?.render({ force: true });
  }

  static async #onEditItem(event, target) {
    this.document.items.get(target.dataset.itemId)?.sheet?.render({ force: true });
  }

  static async #onDeleteItem(event, target) {
    await this.document.items.get(target.dataset.itemId)?.delete();
  }
}
