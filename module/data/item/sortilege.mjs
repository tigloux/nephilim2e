import { NEPHILIM2E } from "../../config.mjs";
const { BooleanField, HTMLField, NumberField, StringField } = foundry.data.fields;

export class SortilegeDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      cercle: new StringField({ choices: Object.keys(NEPHILIM2E.cerclesMagie), initial: "basse" }),
      element: new StringField({ choices: Object.keys(NEPHILIM2E.kaElements), initial: "feu" }),
      seuil: new NumberField({ integer: true, nullable: false, initial: 20, min: 0, max: 100 }),
      portee: new StringField({ initial: "Toucher" }),
      duree: new StringField({ initial: "Instantanée" }),
      focus: new StringField({ initial: "" }),
      favori: new BooleanField({ initial: false }),
      description: new HTMLField({ initial: "" })
    };
  }

  prepareDerivedData() {
    const cfg = NEPHILIM2E.cerclesMagie[this.cercle] ?? NEPHILIM2E.cerclesMagie.basse;
    this.multiplicateurKa = cfg.multiplicateur;
    this.tempsLancer = Math.max(1, Math.floor(this.seuil / 10));
    this.uniteTemps = cfg.uniteTemps;
  }
}
