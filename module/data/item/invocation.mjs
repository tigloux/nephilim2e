import { NEPHILIM2E } from "../../config.mjs";
const { BooleanField, HTMLField, NumberField, StringField } = foundry.data.fields;

export class InvocationDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      cercle: new StringField({ choices: Object.keys(NEPHILIM2E.cerclesKabbale), initial: "premier" }),
      element: new StringField({ choices: Object.keys(NEPHILIM2E.kaElements), initial: "air" }),
      monde: new StringField({ initial: "Sohar" }),
      sephirah: new StringField({ initial: "Malkut" }),
      seuil: new NumberField({ integer: true, nullable: false, initial: 20, min: 0, max: 100 }),
      contrat: new NumberField({ integer: true, nullable: false, initial: 12, min: 0 }),
      rupture: new StringField({ initial: "" }),
      portee: new StringField({ initial: "" }),
      duree: new StringField({ initial: "" }),
      autonomie: new StringField({ initial: "limitée" }),
      visible: new BooleanField({ initial: false }),
      favori: new BooleanField({ initial: false }),
      description: new HTMLField({ initial: "" })
    };
  }
}
