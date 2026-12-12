import { NEPHILIM2E } from "../../config.mjs";

const {
  BooleanField,
  HTMLField,
  NumberField,
  SchemaField,
  StringField
} = foundry.data.fields;

export class CreatureDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      ka: new SchemaField({
        valeur: new NumberField({ integer: true, nullable: false, initial: 14, min: 0 }),
        max: new NumberField({ integer: true, nullable: false, initial: 14, min: 0 })
      }),
      element: new StringField({
        choices: Object.keys(NEPHILIM2E.kaElements),
        initial: "air"
      }),
      monde: new StringField({ initial: "Sohar" }),
      sephirah: new StringField({ initial: "Malkut" }),
      visible: new BooleanField({ initial: false }),
      autonomie: new StringField({ initial: "limitée" }),
      protectionPhysique: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      protectionMagique: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      rupture: new StringField({ initial: "" }),
      pouvoirs: new HTMLField({ initial: "" })
    };
  }

  prepareDerivedData() {
    this.initiative = this.ka.valeur;
  }
}
