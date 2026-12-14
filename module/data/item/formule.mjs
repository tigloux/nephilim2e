import { NEPHILIM2E } from "../../config.mjs";
const { BooleanField, HTMLField, NumberField, StringField } = foundry.data.fields;

export class FormuleDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      cercle: new StringField({ choices: Object.keys(NEPHILIM2E.cerclesAlchimie), initial: "oeuvreNoir" }),
      element: new StringField({ choices: Object.keys(NEPHILIM2E.kaElements), initial: "terre" }),
      substance: new StringField({ initial: "" }),
      dosesDisponibles: new NumberField({ integer: true, nullable: false, initial: 1, min: 0 }),
      seuil: new NumberField({ integer: true, nullable: false, initial: 20, min: 0, max: 100 }),
      support: new StringField({ initial: "Cible" }),
      cibles: new StringField({ initial: "" }),
      portee: new StringField({ initial: "" }),
      duree: new StringField({ initial: "" }),
      multiplicateurJour: new NumberField({ integer: true, nullable: false, initial: 3, min: 0, max: 3 }),
      favori: new BooleanField({ initial: false }),
      description: new HTMLField({ initial: "" })
    };
  }
}
