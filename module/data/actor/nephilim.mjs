import { NEPHILIM2E } from "../../config.mjs";

const {
  ArrayField,
  BooleanField,
  HTMLField,
  NumberField,
  SchemaField,
  StringField
} = foundry.data.fields;

const MARQUES_XP = ["", "coche", "cercle", "croixNep", "croixSim"];

function buildCompetencesSchema() {
  const groups = {};
  for (const [groupKey, groupData] of Object.entries(NEPHILIM2E.groupesCompetences)) {
    const skills = {};
    for (const skillKey of groupData.competences) {
      skills[skillKey] = new SchemaField({
        nephilim: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
        simulacre: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
        cocherXp: new BooleanField({ initial: false }),
        marqueXp: new StringField({ choices: MARQUES_XP, blank: true, initial: "" }),
        favori: new BooleanField({ initial: false })
      });
    }
    groups[groupKey] = new SchemaField(skills);
  }
  return new SchemaField(groups);
}

function buildPentacleElementsSchema() {
  const elements = {};
  for (const elemKey of Object.keys(NEPHILIM2E.kaElements)) {
    elements[elemKey] = new SchemaField({
      valeur: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      stase: new NumberField({ integer: true, nullable: false, initial: 20, min: 0, max: 100 }),
      cyclesBasaltiques: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
      blessuresMagiques: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 })
    });
  }
  return new SchemaField(elements);
}

function buildRessourcesSchema() {
  const res = {};
  const dieChoices = Object.keys(NEPHILIM2E.desRessources);
  for (const resKey of Object.keys(NEPHILIM2E.ressourcesCthulhu)) {
    res[resKey] = new SchemaField({
      de: new StringField({ choices: dieChoices, initial: "d8" }),
      max: new StringField({ choices: dieChoices, initial: "d8" })
    });
  }
  return new SchemaField(res);
}

/**
 * Modèle de données natif Foundry V14 pour un Acteur de type "nephilim".
 */
export class NephilimDataModel extends foundry.abstract.TypeDataModel {
  /** @override */
  static defineSchema() {
    const elementChoices = Object.keys(NEPHILIM2E.kaElements);
    return {
      identite: new SchemaField({
        nomNephilim: new StringField({ initial: "" }),
        metamorphe: new StringField({ initial: "" }),
        humeur: new StringField({ initial: "" }),
        epoqueActuelle: new StringField({ initial: "Époque Contemporaine" }),
        arcane: new StringField({ initial: "" }),
        fraternite: new StringField({ initial: "" })
      }),

      ka: new SchemaField({
        valeur: new NumberField({ integer: true, nullable: false, initial: 20, min: 0 }),
        khaiba: new NumberField({ integer: true, nullable: false, initial: 0, min: 0, max: 100 }),
        narcose: new NumberField({ integer: true, nullable: false, initial: 0, min: 0, max: 100 })
      }),

      pentacle: new SchemaField({
        calculAuto: new BooleanField({ initial: true }),
        dominant: new StringField({ choices: elementChoices, initial: "feu" }),
        neutreFavorable: new StringField({ choices: elementChoices, initial: "air" }),
        opposeMineur: new StringField({ choices: elementChoices, initial: "lune" }),
        elements: buildPentacleElementsSchema()
      }),

      /** Dés de Ressources Cthulhu Hack (Torches, Bagou, Richesse, Respect) */
      ressources: buildRessourcesSchema(),

      /** Cercles de Sciences Occultes (Magie, Kabbale, Alchimie) */
      sciencesOccultes: new SchemaField({
        magie: new SchemaField({
          basse: new NumberField({ integer: true, nullable: false, initial: 20, min: 0 }),
          haute: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
          grandSecret: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 })
        }),
        kabbale: new SchemaField({
          premier: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
          deuxieme: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
          troisieme: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 })
        }),
        alchimie: new SchemaField({
          oeuvreNoir: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
          oeuvreBlanc: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
          oeuvreRouge: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 })
        })
      }),

      metamorphoses: new SchemaField({
        tete: new SchemaField({ description: new StringField({ initial: "" }), score: new NumberField({ integer: true, nullable: false, initial: 0, min: 0, max: 20 }), visible: new BooleanField({ initial: false }) }),
        mains: new SchemaField({ description: new StringField({ initial: "" }), score: new NumberField({ integer: true, nullable: false, initial: 0, min: 0, max: 20 }), visible: new BooleanField({ initial: false }) }),
        peau: new SchemaField({ description: new StringField({ initial: "" }), score: new NumberField({ integer: true, nullable: false, initial: 0, min: 0, max: 20 }), visible: new BooleanField({ initial: false }) }),
        odeur: new SchemaField({ description: new StringField({ initial: "" }), score: new NumberField({ integer: true, nullable: false, initial: 0, min: 0, max: 20 }), visible: new BooleanField({ initial: false }) }),
        voix: new SchemaField({ description: new StringField({ initial: "" }), score: new NumberField({ integer: true, nullable: false, initial: 0, min: 0, max: 20 }), visible: new BooleanField({ initial: false }) })
      }),

      simulacre: new SchemaField({
        nom: new StringField({ initial: "" }),
        sexe: new StringField({ initial: "" }),
        age: new NumberField({ integer: true, nullable: true, initial: 30, min: 0 }),
        profession: new StringField({ initial: "" }),
        niveauSocial: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
        education: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
        proches: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
        kaSoleil: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }),
        caracteristiques: new SchemaField({
          for: new SchemaField({ base: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }) }),
          con: new SchemaField({ base: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }) }),
          dex: new SchemaField({ base: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }) }),
          int: new SchemaField({ base: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }) }),
          cha: new SchemaField({ base: new NumberField({ integer: true, nullable: false, initial: 10, min: 0 }) })
        })
      }),

      competences: buildCompetencesSchema(),

      specialites: new ArrayField(new SchemaField({
        id: new StringField({ required: true, initial: () => foundry.utils.randomID() }),
        groupe: new StringField({
          choices: Object.keys(NEPHILIM2E.groupesCompetences),
          initial: "langues"
        }),
        nom: new StringField({ initial: "" }),
        nephilim: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
        simulacre: new NumberField({ integer: true, nullable: false, initial: 0, min: 0 }),
        cocherXp: new BooleanField({ initial: false }),
        marqueXp: new StringField({ choices: MARQUES_XP, blank: true, initial: "" }),
        favori: new BooleanField({ initial: false })
      })),

      sante: new SchemaField({
        niveau: new NumberField({ integer: true, nullable: false, initial: 0, min: 0, max: 6 }),
        soigne: new BooleanField({ initial: false }),
        condition: new StringField({
          choices: ["normale", "mauvaise", "exceptionnelle"],
          initial: "normale"
        }),
        notes: new StringField({ initial: "" })
      }),

      stase: new SchemaField({
        description: new StringField({ initial: "" }),
        localisation: new StringField({ initial: "" })
      }),

      notes: new HTMLField({ initial: "" })
    };
  }

  /** @override */
  prepareDerivedData() {
    // 1. Vision-Ka = Ka × 3 %
    this.ka.visionKa = this.ka.valeur * 3;

    // 2. Pentacle : calcul des rangs (Dominant / Neutres / Opposés) et valeurs dérivées du Ka
    const calc = NEPHILIM2E.calculerPentacle(
      this.ka.valeur,
      this.pentacle.dominant,
      this.pentacle.neutreFavorable,
      this.pentacle.opposeMineur
    );
    this.pentacle.neutreFavorable = calc.neutreFavorable;
    this.pentacle.neutreDefavorable = calc.neutreDefavorable;
    this.pentacle.opposeMineur = calc.opposeMineur;
    this.pentacle.opposeMajeur = calc.opposeMajeur;

    for (const [elemKey, elData] of Object.entries(this.pentacle.elements)) {
      const info = calc.rangs[elemKey];
      elData.rang = info.rang;
      elData.rangLabel = info.label;
      if (this.pentacle.calculAuto) {
        elData.valeur = calc.valeurs[elemKey];
      }
    }

    // 3. Méta-caractéristiques : Base Simulacre + Bonus du Ka-élément associé (table p. 98)
    for (const [caracKey, caracCfg] of Object.entries(NEPHILIM2E.caracteristiques)) {
      const kaVal = this.pentacle.elements[caracCfg.element]?.valeur ?? 0;
      const bonusKa = NEPHILIM2E.calculerBonusMeta(kaVal);
      const carac = this.simulacre.caracteristiques[caracKey];
      carac.bonusKa = bonusKa;
      carac.total = carac.base + bonusKa;
    }

    // 4. Attributs dérivés du Simulacre
    this.simulacre.opportunite = this.simulacre.niveauSocial * 3;
    this.simulacre.cultureModerne = this.simulacre.education * 3;

    // 5. Bases des groupes de compétences (calculées sur les Méta-caractéristiques)
    const c = this.simulacre.caracteristiques;
    this.bases = {
      confrontation: c.for.total + c.dex.total,
      savoir: c.int.total * 2,
      adaptation: c.con.total + c.int.total,
      societe: c.int.total + c.cha.total,
      arts: c.int.total + c.cha.total,
      techniques: c.int.total + c.dex.total,
      discretion: c.dex.total * 2,
      tradition: 0,
      langues: 0
    };

    // 6. Initiative (Passe d'armes = DEX décroissante)
    this.initiative = c.dex.total;

    // 7. Total de la Stase
    this.stase.total = Object.values(this.pentacle.elements).reduce(
      (sum, el) => sum + (Number(el.stase) || 0),
      0
    );

    // 8. Malus de santé actifs
    const etatSante = NEPHILIM2E.niveauxSante[this.sante.niveau] ?? NEPHILIM2E.niveauxSante[0];
    this.sante.label = etatSante.label;
    this.sante.malusGlobal = this.sante.soigne ? 0 : etatSante.malusBrut;
    this.sante.malusPhysique = this.sante.soigne ? etatSante.malusSoigne : etatSante.malusBrut;
    this.sante.inconscient = !this.sante.soigne && etatSante.inconscient;
  }
}
