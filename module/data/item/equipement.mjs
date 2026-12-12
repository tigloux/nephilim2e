const { HTMLField, NumberField, StringField } = foundry.data.fields;

export class EquipementDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      categorie: new StringField({ choices: ["equipement", "artefact", "focus", "grimoire", "substance", "refuge"], initial: "equipement" }),
      quantite: new NumberField({ integer: true, nullable: false, initial: 1, min: 0 }),
      potRichesse: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      description: new HTMLField({ initial: "" })
    };
  }
}
