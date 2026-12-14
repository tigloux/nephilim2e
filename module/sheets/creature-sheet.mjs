import { lancerJetD100, ouvrirTableUniverselle } from "../helpers/rolls.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

/**
 * Fiche Créature / Entité Nephilim 2E (Foundry V14 — Thème Grimoire Obsidienne & Améthyste).
 */
export class CreatureSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["nephilim2e", "sheet", "actor", "creature", "grimoire-theme", "creature-theme"],
    position: { width: 680, height: 600 },
    window: { resizable: true },
    form: { submitOnChange: true },
    actions: {
      rollKaCreature: CreatureSheet.#onRollKaCreature,
      openTableUniverselle: CreatureSheet.#onOpenTableUniverselle
    }
  };

  static PARTS = {
    body: {
      template: "systems/nephilim2e/templates/actor/creature-sheet.hbs",
      scrollable: [""]
    }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const actor = this.document;
    context.actor = actor;
    context.system = actor.system;
    context.editable = this.isEditable;
    context.kaSeuil3 = (Number(actor.system.ka?.valeur) || 0) * 3;
    context.elementChoices = Object.fromEntries(
      Object.entries(CONFIG.NEPHILIM2E.kaElements).map(([k, v]) => [k, game.i18n.localize(v.label)])
    );
    context.enrichedPouvoirs = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
      actor.system.pouvoirs ?? "",
      { secrets: actor.isOwner, relativeTo: actor }
    );
    return context;
  }

  static async #onRollKaCreature() {
    const ka = Number(this.document.system.ka?.valeur) || 0;
    await lancerJetD100(this.document, {
      label: `Ka / Contrat (${this.document.name})`,
      seuilBase: ka * 3,
      detail: `Ka (${ka}) × 3`
    });
  }

  static async #onOpenTableUniverselle() {
    const ka = Number(this.document.system.ka?.valeur) || 10;
    await ouvrirTableUniverselle(this.document, {
      actifDefaut: ka,
      labelActif: `Ka ${this.document.name} (${ka})`
    });
  }
}
