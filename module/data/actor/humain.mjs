import { NEPHILIM2E } from "../../config.mjs";

const {
  ArrayField,
  BooleanField,
  HTMLField,
  NumberField,
  SchemaField,
  StringField
} = foundry.data.fields;

export class HumainDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      identite: new SchemaField({
        profession: new StringField({ initial: "" }),
        affiliation: new StringField({ initial: "" }),
        sexe: new StringField({ initial: "" }),
        age: new NumberField({ integer: true, nullable: true, initial: 35, min: 0 })
      }),

      caracteristiques: new SchemaField({
        for: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
        con: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
        dex: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
        int: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
        cha: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
        kaSoleil: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
        niveauSocial: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
        education: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 })
      }),

      competences: new ArrayField(new SchemaField({
        id: new StringField({ required: true, initial: () => foundry.utils.randomID() }),
        nom: new StringField({ initial: "" }),
        valeur: new NumberField({ integer: true, nullable: false, initial: 30, min: 0 })
      })),

      sante: new SchemaField({
        niveau: new NumberField({ integer: true, nullable: false, initial: 0, min: 0, max: 6 }),
        soigne: new BooleanField({ initial: false }),
        notes: new StringField({ initial: "" })
      }),

      notes: new HTMLField({ initial: "" })
    };
  }

  prepareDerivedData() {
    this.initiative = this.caracteristiques.dex;
    const etatSante = NEPHILIM2E.niveauxSante[this.sante.niveau] ?? NEPHILIM2E.niveauxSante[0];
    this.sante.label = etatSante.label;
    this.sante.malusGlobal = this.sante.soigne ? 0 : etatSante.malusBrut;
    this.sante.malusPhysique = this.sante.soigne ? etatSante.malusSoigne : etatSante.malusBrut;
  }
}
