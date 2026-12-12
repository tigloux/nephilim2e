const { BooleanField, HTMLField, NumberField, StringField } = foundry.data.fields;

export class ArmureDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      protectionPhysique: new NumberField({ integer: true, nullable: false, initial: 1, min: 0 }),
      protectionFeu: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      protectionMagique: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      malus: new NumberField({ integer: true, nullable: false, initial: 0, max: 0 }),
      equipe: new BooleanField({ initial: true }),
      description: new HTMLField({ initial: "" })
    };
  }
}
