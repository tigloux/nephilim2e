const { BooleanField, HTMLField, NumberField, StringField } = foundry.data.fields;

export class ArmeDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      competence: new StringField({ initial: "melee" }),
      typeArme: new StringField({ choices: ["corpsACorps", "feu", "jet", "magique"], initial: "corpsACorps" }),
      armeNaturelle: new BooleanField({ initial: false }),
      dommagesBase: new NumberField({ integer: true, nullable: false, initial: 1, min: 0 }),
      potGravite: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
      parade: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      porteeMoyenne: new StringField({ initial: "" }),
      porteeLongue: new StringField({ initial: "" }),
      cadence: new StringField({ initial: "1" }),
      munitions: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      munitionsMax: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      equipe: new BooleanField({ initial: true }),
      description: new HTMLField({ initial: "" })
    };
  }
}
