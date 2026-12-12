const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

export class CreatureSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["nephilim2e", "sheet", "actor", "creature"],
    position: { width: 620, height: 540 },
    window: { resizable: true },
    form: { submitOnChange: true }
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
    context.elementChoices = Object.fromEntries(
      Object.entries(CONFIG.NEPHILIM2E.kaElements).map(([k, v]) => [k, game.i18n.localize(v.label)])
    );
    context.enrichedPouvoirs = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
      actor.system.pouvoirs, { secrets: actor.isOwner, relativeTo: actor }
    );
    return context;
  }
}
