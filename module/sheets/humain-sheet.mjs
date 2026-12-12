import { lancerJetD100 } from "../helpers/rolls.mjs";
import { lancerAttaqueArme, lancerResistanceDouleur } from "../helpers/combat.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

export class HumainSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["nephilim2e", "sheet", "actor", "humain"],
    position: { width: 680, height: 640 },
    window: { resizable: true },
    form: { submitOnChange: true },
    actions: {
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

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const actor = this.document;
    context.actor = actor;
    context.system = actor.system;
    context.editable = this.isEditable;
    context.santeChoices = Object.fromEntries(
      Object.entries(CONFIG.NEPHILIM2E.niveauxSante).map(([k, v]) => [k, game.i18n.localize(v.label)])
    );
    context.armes = actor.items.filter((i) => i.type === "arme");
    context.armures = actor.items.filter((i) => i.type === "armure");
    context.enrichedNotes = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
      actor.system.notes, { secrets: actor.isOwner, relativeTo: actor }
    );
    return context;
  }

  static async #onAddCompetence() {
    const list = foundry.utils.deepClone(this.document.system.competences);
    list.push({ id: foundry.utils.randomID(), nom: "Compétence", valeur: 40 });
    await this.document.update({ "system.competences": list });
  }

  static async #onDeleteCompetence(event, target) {
    const index = Number(target.dataset.index);
    const list = foundry.utils.deepClone(this.document.system.competences);
    list.splice(index, 1);
    await this.document.update({ "system.competences": list });
  }

  static async #onRollCompetence(event, target) {
    const index = Number(target.dataset.index);
    const comp = this.document.system.competences[index];
    if (!comp) return;
    await lancerJetD100(this.document, {
      label: comp.nom,
      seuilBase: comp.valeur,
      modificateur: this.document.system.sante.malusGlobal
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
