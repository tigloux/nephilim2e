const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ItemSheetV2 } = foundry.applications.sheets;

export class NephilimItemSheet extends HandlebarsApplicationMixin(ItemSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["nephilim2e", "sheet", "item"],
    position: { width: 540, height: 540 },
    window: { resizable: true },
    form: { submitOnChange: true }
  };

  static PARTS = {
    body: {
      template: "systems/nephilim2e/templates/item/item-sheet.hbs",
      scrollable: [""]
    }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const item = this.document;
    const cfg = CONFIG.NEPHILIM2E;
    context.item = item;
    context.system = item.system;
    context.editable = this.isEditable;
    context.elementChoices = Object.fromEntries(
      Object.entries(cfg.kaElements).map(([k, v]) => [k, game.i18n.localize(v.label)])
    );
    context.cerclesMagie = Object.fromEntries(
      Object.entries(cfg.cerclesMagie).map(([k, v]) => [k, game.i18n.localize(v.label)])
    );
    context.cerclesKabbale = Object.fromEntries(
      Object.entries(cfg.cerclesKabbale).map(([k, v]) => [k, game.i18n.localize(v.label)])
    );
    context.cerclesAlchimie = Object.fromEntries(
      Object.entries(cfg.cerclesAlchimie).map(([k, v]) => [k, game.i18n.localize(v.label)])
    );
    context.typeArmeChoices = {
      corpsACorps: "Corps à corps",
      feu: "Arme à feu",
      jet: "Arme de jet / Trait",
      magique: "Arme magique"
    };
    context.competencesCombatChoices = Object.fromEntries(
      cfg.groupesCompetences.confrontation.competences.map((k) => [
        k,
        game.i18n.localize(`NEPHILIM2E.Competences.${k}`)
      ])
    );
    context.enrichedDescription = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
      item.system.description ?? "", { secrets: item.isOwner, relativeTo: item }
    );
    return context;
  }
}
