const { HTMLField, NumberField, StringField } = foundry.data.fields;

export class IncarnationDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      epoque: new StringField({ initial: "" }),
      simulacre: new StringField({ initial: "" }),
      vecu: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      sapience: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      effetMnemos: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      description: new HTMLField({ initial: "" })
    };
  }

  prepareDerivedData() {
    this.culture = this.vecu * 3;
  }
}
