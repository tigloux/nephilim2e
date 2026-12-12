/**
 * Catalogue structuré des 21 Époques d'Incarnation (Nephilim 2E — Livre de base + Supplément Le Compagnon)
 * Utilisé par l'Assistant d'Incarnation (IncarnationWizardApp).
 */

export const INCARNATION_CATALOG = [
  {
    "id": "era_01",
    "name": "Les Peuples Néolithiques (L'Aube de l'Histoire)",
    "epoque": "L'Aube de l'Histoire (Néolithique)",
    "simulacres": [
      {
        "id": "sim_0_0",
        "nom": "Chasseur",
        "base": [
          {
            "label": "Jet",
            "val": 20,
            "group": "confrontation",
            "skill": "jet"
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Orientation",
            "val": 20,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Survie",
            "val": 20,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Sciences naturelles",
            "val": 10,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          }
        ],
        "options": [
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Pister",
            "val": 10,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Religion (animiste)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Artisanat",
            "val": 10,
            "group": "techniques",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_0_1",
        "nom": "Chaman",
        "base": [
          {
            "label": "Danse",
            "val": 10,
            "group": "arts",
            "skill": "danse"
          },
          {
            "label": "Peinture",
            "val": 10,
            "group": "arts",
            "skill": "peinture"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Histoire invisible",
            "val": 5,
            "group": "tradition",
            "skill": "histoireInvisible"
          },
          {
            "label": "Religion (chamanisme)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Instruments (percussions)",
            "val": 10,
            "group": "arts",
            "spec": true
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Artisanat (os)",
            "val": 20,
            "group": "techniques",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_0_2",
        "nom": "Artisan",
        "base": [
          {
            "label": "Sculpture",
            "val": 20,
            "group": "arts",
            "skill": "sculpture"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Histoire invisible",
            "val": 10,
            "group": "tradition",
            "skill": "histoireInvisible"
          },
          {
            "label": "Bricolage",
            "val": 20,
            "group": "techniques",
            "skill": "bricolage"
          },
          {
            "label": "Artisanat (bois/métal/pierre/cuir)",
            "val": 30,
            "group": "techniques",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Religion (chamanisme)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          }
        ]
      },
      {
        "id": "sim_0_3",
        "nom": "Chef de clan",
        "base": [
          {
            "label": "Jet",
            "val": 10,
            "group": "confrontation",
            "skill": "jet"
          },
          {
            "label": "Mêlée",
            "val": 20,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          }
        ],
        "options": [
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Pister",
            "val": 10,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ]
      },
      {
        "id": "sim_0_4",
        "nom": "Bâtisseur de monolithes",
        "base": [
          {
            "label": "Sculpture",
            "val": 10,
            "group": "arts",
            "skill": "sculpture"
          },
          {
            "label": "Orientation",
            "val": 20,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Astrologie",
            "val": 20,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Artisanat (pierre)",
            "val": 30,
            "group": "techniques",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          }
        ]
      },
      {
        "id": "sim_0_5",
        "nom": "Prêtresse de la Lune",
        "base": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Danse",
            "val": 10,
            "group": "arts",
            "skill": "danse"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Empathie",
            "val": 20,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Astrologie",
            "val": 20,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Religions (solaire/lunaire)",
            "val": 20,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Instruments (percussions)",
            "val": 10,
            "group": "arts",
            "spec": true
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_0_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sortilège ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sortilège ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_0_1",
        "nom": "Initiation d'une tribu humaine",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Rituels +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % et un sortilège"
          }
        ]
      },
      {
        "id": "int_0_2",
        "nom": "Lutte contre les Glaives Prométhéens",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Mystères +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Selenim +5 % et un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % et un sortilège"
          }
        ]
      },
      {
        "id": "int_0_3",
        "nom": "Recherche de la Couronne Boréale",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Histoire invisible +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Akasha +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie +10 % et accès à un Akasha"
          }
        ]
      },
      {
        "id": "int_0_4",
        "nom": "Séjour en Hyperborée*",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Histoire invisible +20 % et un sortilège"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % et un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Accès à un Akasha"
          }
        ]
      },
      {
        "id": "int_0_5",
        "nom": "Participation aux Guerres Élémentaires",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un sortilège"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 6,
            "stase": "1–6",
            "staseMax": 6,
            "effet": "+1 en Ka-élément dominant"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Tambour de chaman"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Statuette de déesse-mère en os"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Menhir gravé"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Peigne en bois de renne ciselé"
      }
    ],
    "akasha": [
      {
        "min": 1,
        "max": 2,
        "label": "Terres de chasse du clan"
      },
      {
        "min": 3,
        "max": 5,
        "label": "Caverne du titan"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Grotte oasis magique (source réduisant le Khaïba d'1d6 pts)"
      }
    ],
    "artefacts": []
  },
  {
    "id": "era_02",
    "name": "Les Tuatha De Danann (Irlande Mythique)",
    "epoque": "5000 av. J.-C. — Irlande mythique",
    "simulacres": [
      {
        "id": "sim_1_0",
        "nom": "Artisan",
        "base": [
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Négoce",
            "val": 20,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Artisanat (métal)",
            "val": 30,
            "group": "techniques",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Bricolage",
            "val": 20,
            "group": "techniques",
            "skill": "bricolage"
          },
          {
            "label": "Esquive",
            "val": 20,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Baratin",
            "val": 20,
            "group": "societe",
            "skill": "baratin"
          }
        ]
      },
      {
        "id": "sim_1_1",
        "nom": "Druide",
        "base": [
          {
            "label": "Lire/Écrire Alphabet oghamique",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Chant",
            "val": 20,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Religion (druidisme)",
            "val": 20,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Littérature",
            "val": 10,
            "group": "arts",
            "skill": "litterature"
          },
          {
            "label": "Musique (harpe)",
            "val": 10,
            "group": "arts",
            "skill": "musique"
          },
          {
            "label": "Gaélique",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Sciences naturelles",
            "val": 20,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Rituels",
            "val": 10,
            "group": "tradition",
            "skill": "rituels"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          }
        ]
      },
      {
        "id": "sim_1_2",
        "nom": "Barde",
        "base": [
          {
            "label": "Chant",
            "val": 30,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Musique",
            "val": 20,
            "group": "arts",
            "skill": "musique"
          },
          {
            "label": "Instruments (harpe)",
            "val": 20,
            "group": "arts",
            "spec": true
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Religion (druidique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          }
        ]
      },
      {
        "id": "sim_1_3",
        "nom": "Magicienne",
        "base": [
          {
            "label": "Mêlée",
            "val": 20,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Jet",
            "val": 20,
            "group": "confrontation",
            "skill": "jet"
          },
          {
            "label": "Esquive",
            "val": 20,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Empathie",
            "val": 20,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Magie",
            "val": 20,
            "group": "tradition",
            "skill": "magie"
          }
        ],
        "options": [
          {
            "label": "Tir",
            "val": 20,
            "group": "confrontation",
            "skill": "tir"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Survie",
            "val": 20,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Orientation",
            "val": 20,
            "group": "adaptation",
            "skill": "orientation"
          }
        ]
      },
      {
        "id": "sim_1_4",
        "nom": "Héros",
        "base": [
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Mêlée",
            "val": 20,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Jet",
            "val": 20,
            "group": "confrontation",
            "skill": "jet"
          },
          {
            "label": "Tir",
            "val": 10,
            "group": "confrontation",
            "skill": "tir"
          },
          {
            "label": "Esquive",
            "val": 20,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          }
        ],
        "options": [
          {
            "label": "Politique",
            "val": 20,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Pister",
            "val": 20,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Équitation",
            "val": 20,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Nager",
            "val": 20,
            "group": "confrontation",
            "skill": "nager"
          }
        ]
      },
      {
        "id": "sim_1_5",
        "nom": "Conducteur de char",
        "base": [
          {
            "label": "Jet",
            "val": 20,
            "group": "confrontation",
            "skill": "jet"
          },
          {
            "label": "Tir",
            "val": 20,
            "group": "confrontation",
            "skill": "tir"
          },
          {
            "label": "Équitation",
            "val": 30,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Bricolage",
            "val": 10,
            "group": "techniques",
            "skill": "bricolage"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          }
        ],
        "options": [
          {
            "label": "Esquive",
            "val": 20,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Survie",
            "val": 20,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Pister",
            "val": 20,
            "group": "adaptation",
            "skill": "pister"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_1_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_1_1",
        "nom": "Enseignement aux humains",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % et un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Focus (2 sortilèges)"
          }
        ]
      },
      {
        "id": "int_1_2",
        "nom": "Quête des fils de Turenn",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Akasha +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–6",
            "staseMax": 6,
            "effet": "+1 en Ka-élément dominant"
          }
        ]
      },
      {
        "id": "int_1_3",
        "nom": "Seconde bataille de Mag Tured",
        "cout": 2,
        "note": "Niv. 3 : Noyau fragilisé (Ka-Soleil doublé contre Ombre / Exorcisme)",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Mystères +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Mystères +10 % ou Selenim +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % (Noyau fragilisé)"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie +10 % et un sortilège offensif"
          },
          {
            "niveau": 5,
            "stase": "1–6",
            "staseMax": 6,
            "effet": "Ka +1"
          }
        ]
      },
      {
        "id": "int_1_4",
        "nom": "Le Royaume de Tir-Na-Nog'th* (Compagnon)",
        "cout": 3,
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Rituels +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Akasha +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Accès à Tir-Na-Nog'th (Akasha)"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un sortilège ou Magie +10 %"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Un tatouage pentaclique (Marque de la Dame Blanche)"
          }
        ],
        "note": "Prérequis : Quête des fils de Turenn"
      }
    ],
    "stases": [
      {
        "min": 1,
        "max": 2,
        "label": "Même stase"
      },
      {
        "min": 3,
        "max": 3,
        "label": "Bouclier rond en bronze"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Casque à cimier ouvragé"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Chaudron en cuivre"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Ornement en or"
      }
    ],
    "akasha": [],
    "artefacts": []
  },
  {
    "id": "era_03",
    "name": "L'Égypte d'Akhénaton (Le Grand Compromis)",
    "epoque": "1350 av. J.-C. — Égypte",
    "simulacres": [
      {
        "id": "sim_2_0",
        "nom": "Scribe",
        "base": [
          {
            "label": "Peinture",
            "val": 20,
            "group": "arts",
            "skill": "peinture"
          },
          {
            "label": "Lire/Écrire Égyptien hiéroglyphique",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Mathématiques",
            "val": 20,
            "group": "savoir",
            "skill": "mathematiques"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Gestion",
            "val": 20,
            "group": "techniques",
            "skill": "gestion"
          },
          {
            "label": "Religion (égyptienne)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          }
        ]
      },
      {
        "id": "sim_2_1",
        "nom": "Conducteur de char",
        "base": [
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Équitation",
            "val": 20,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Couteau",
            "val": 10,
            "group": "confrontation",
            "skill": "couteau"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Parler Égyptien",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Conduire (char)",
            "val": 20,
            "group": "techniques",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Pister",
            "val": 10,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Tir",
            "val": 10,
            "group": "confrontation",
            "skill": "tir"
          },
          {
            "label": "Jet",
            "val": 10,
            "group": "confrontation",
            "skill": "jet"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ]
      },
      {
        "id": "sim_2_2",
        "nom": "Danseuse de cabaret",
        "base": [
          {
            "label": "Danse",
            "val": 30,
            "group": "arts",
            "skill": "danse"
          },
          {
            "label": "Instruments (harpe)",
            "val": 10,
            "group": "arts",
            "spec": true
          },
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Acrobatie",
            "val": 20,
            "group": "confrontation",
            "skill": "acrobatie"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Rituels",
            "val": 10,
            "group": "tradition",
            "skill": "rituels"
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          }
        ],
        "options": [
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Parler Égyptien",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Religion (égyptienne)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Mystères",
            "val": 10,
            "group": "tradition",
            "skill": "mysteres"
          }
        ]
      },
      {
        "id": "sim_2_3",
        "nom": "Embaumeur à la Maison de la Vie",
        "base": [
          {
            "label": "Lire/Écrire Égyptien hiéroglyphique",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Mystères",
            "val": 10,
            "group": "tradition",
            "skill": "mysteres"
          },
          {
            "label": "Religion (égyptienne)",
            "val": 20,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ]
      },
      {
        "id": "sim_2_4",
        "nom": "Prêtresse d'Isis",
        "base": [
          {
            "label": "Chant",
            "val": 20,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Parler Égyptien",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Égyptien hiéroglyphique",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Mythes & Légendes",
            "val": 20,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Rituels",
            "val": 10,
            "group": "tradition",
            "skill": "rituels"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          },
          {
            "label": "Religion (égyptienne)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Couteau",
            "val": 10,
            "group": "confrontation",
            "skill": "couteau"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          }
        ]
      },
      {
        "id": "sim_2_5",
        "nom": "Esclave nubien",
        "base": [
          {
            "label": "Survie",
            "val": 20,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Orientation",
            "val": 20,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Athlétisme",
            "val": 20,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Mêlée",
            "val": 20,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Bagarre",
            "val": 20,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Bricolage",
            "val": 10,
            "group": "techniques",
            "skill": "bricolage"
          },
          {
            "label": "Religion (animisme africain)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_2_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sortilège ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sortilège ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_2_1",
        "nom": "Les Quêtes des 22 Lames",
        "cout": 5,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Tarologie +10 % et Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Adoption par un Arcane au choix et Arcanes Majeurs +30 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "+1 en Ka"
          }
        ]
      },
      {
        "id": "int_2_2",
        "nom": "Les Temples d'Amon-Râ",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Histoire invisible +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Templiers +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Mystères +10 % et un sortilège"
          }
        ]
      },
      {
        "id": "int_2_3",
        "nom": "La Chute de Tubalcaan",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Templiers +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Histoire invisible +10 % et un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie +5 %"
          }
        ]
      },
      {
        "id": "int_2_4",
        "nom": "L'Exil des Roms",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Bohémiens +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Histoire invisible +10 % et Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Bohémiens +10 % et un sortilège"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 1,
        "max": 2,
        "label": "Même stase"
      },
      {
        "min": 3,
        "max": 3,
        "label": "Bouclier en osier"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Statuette en terre cuite d'Anubis"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Poitrail ouvragé"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Masque mortuaire"
      }
    ],
    "akasha": [],
    "artefacts": []
  },
  {
    "id": "era_04",
    "name": "Babylone (Sous Nabuchodonosor)",
    "epoque": "587 av. J.-C. — Babylone",
    "simulacres": [
      {
        "id": "sim_3_0",
        "nom": "Marchand d'étoffes",
        "base": [
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Négoce",
            "val": 20,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Artisanat (au choix)",
            "val": 10,
            "group": "techniques",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Littérature",
            "val": 10,
            "group": "arts",
            "skill": "litterature"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Religion (babylonienne)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Parler Assyrien",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_3_1",
        "nom": "Astrologue royal",
        "base": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Religion (babylonienne)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Mathématiques",
            "val": 10,
            "group": "savoir",
            "skill": "mathematiques"
          },
          {
            "label": "Physique/Chimie",
            "val": 10,
            "group": "savoir",
            "skill": "physiqueChimie"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          }
        ],
        "options": [
          {
            "label": "Comédie",
            "val": 10,
            "group": "arts",
            "skill": "comedie"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          },
          {
            "label": "Analogie",
            "val": 10,
            "group": "tradition",
            "skill": "analogie"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          }
        ]
      },
      {
        "id": "sim_3_2",
        "nom": "Soldat de l'armée impériale",
        "base": [
          {
            "label": "Tir",
            "val": 20,
            "group": "confrontation",
            "skill": "tir"
          },
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Pister",
            "val": 10,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Bricolage",
            "val": 10,
            "group": "techniques",
            "skill": "bricolage"
          }
        ],
        "options": [
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Religion (babylonienne)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ]
      },
      {
        "id": "sim_3_3",
        "nom": "Médecin-exorciste",
        "base": [
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Religion (chamanisme)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Parler Assyrien",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Religion (babylonienne)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Sciences naturelles",
            "val": 10,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Bricolage",
            "val": 10,
            "group": "techniques",
            "skill": "bricolage"
          }
        ]
      },
      {
        "id": "sim_3_4",
        "nom": "Juif érudit",
        "base": [
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Religion (judaïque)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Droit",
            "val": 10,
            "group": "savoir",
            "skill": "droit"
          },
          {
            "label": "Mathématiques",
            "val": 10,
            "group": "savoir",
            "skill": "mathematiques"
          },
          {
            "label": "Parler Hébreu",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Hébreu",
            "val": 20,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          },
          {
            "label": "Analogie",
            "val": 10,
            "group": "tradition",
            "skill": "analogie"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          }
        ]
      },
      {
        "id": "sim_3_5",
        "nom": "Berger",
        "base": [
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Religion (chamanique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Religion (babylonienne)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Sciences naturelles",
            "val": 10,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Bricolage",
            "val": 10,
            "group": "techniques",
            "skill": "bricolage"
          }
        ],
        "options": [
          {
            "label": "Nager",
            "val": 10,
            "group": "confrontation",
            "skill": "nager"
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Artisanat",
            "val": 10,
            "group": "techniques",
            "spec": true
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_3_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_3_1",
        "nom": "Recherche du Sanctuaire d'Ishtar",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie +10 % et un sortilège"
          }
        ]
      },
      {
        "id": "int_3_2",
        "nom": "Démantèlement de la Fraternité de Sarmoung",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Mystères +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un artefact"
          }
        ]
      },
      {
        "id": "int_3_3",
        "nom": "Échec de la Prophétie de Khorsabad",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcanes Majeurs (IX) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane IX"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie +10 % et un artefact"
          }
        ]
      },
      {
        "id": "int_3_4",
        "nom": "Les Héritiers d'E-Temen-An-Ki (Compagnon)",
        "cout": 2,
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Deux sortilèges"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un artefact et Adoption par l'Arcane II (La Papesse)"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Akasha +10 %"
          }
        ],
        "note": "Remise en stase = contamination par les Attuku (+1d6 Khaïba)"
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Sceau cunéiforme"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Statue du roi en ivoire"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Tablette d'argile"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Coquille de murex"
      }
    ],
    "akasha": [],
    "artefacts": [
      {
        "min": 1,
        "max": 3,
        "label": "Éléphant d'ivoire (Cantique des Vents)"
      },
      {
        "min": 4,
        "max": 5,
        "label": "Sceau cunéiforme (Fusion Ambiante)"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Anneau d'or et émeraude (Verdict Loyal)"
      }
    ]
  },
  {
    "id": "era_05",
    "name": "La Chute de Troie (Fin de l'Âge d'Aïon)",
    "epoque": "1200 av. J.-C. — Bassin Égéen",
    "simulacres": [
      {
        "id": "sim_4_0",
        "nom": "Guerrier mycénien",
        "base": [
          {
            "label": "Mêlée",
            "val": 30,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Tir",
            "val": 20,
            "group": "confrontation",
            "skill": "tir"
          },
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ],
        "options": [
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Navigation",
            "val": 10,
            "group": "savoir",
            "skill": "navigation"
          },
          {
            "label": "Religion (grecque)",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Parler Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_4_1",
        "nom": "Navigateur",
        "base": [
          {
            "label": "Orientation",
            "val": 20,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Artisanat (bois)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Nager",
            "val": 20,
            "group": "confrontation",
            "skill": "nager"
          },
          {
            "label": "Navigation",
            "val": 20,
            "group": "savoir",
            "skill": "navigation"
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Astrologie",
            "val": 20,
            "group": "tradition",
            "skill": "astrologie"
          }
        ]
      },
      {
        "id": "sim_4_2",
        "nom": "Devin",
        "base": [
          {
            "label": "Astrologie",
            "val": 20,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Religion (sacrifices)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Politiques",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          }
        ],
        "options": [
          {
            "label": "Couteau",
            "val": 10,
            "group": "confrontation",
            "skill": "couteau"
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Parler Grec ancien",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Mycénien",
            "val": 20,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_4_3",
        "nom": "Architecte palatial",
        "base": [
          {
            "label": "Gestion",
            "val": 10,
            "group": "techniques",
            "skill": "gestion"
          },
          {
            "label": "Artisanat (pierre)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Artisanat (métal)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Sculpture",
            "val": 10,
            "group": "arts",
            "skill": "sculpture"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Politiques",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Lire/Écrire Mycénien",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Architecture",
            "val": 20,
            "group": "savoir",
            "skill": "architecture"
          }
        ],
        "options": [
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Mathématiques",
            "val": 10,
            "group": "savoir",
            "skill": "mathematiques"
          },
          {
            "label": "Artisanat (bois)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Lire/Écrire Mycénien",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_4_4",
        "nom": "Amazone",
        "base": [
          {
            "label": "Athlétisme",
            "val": 20,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Tir",
            "val": 20,
            "group": "confrontation",
            "skill": "tir"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Danse",
            "val": 10,
            "group": "arts",
            "skill": "danse"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          }
        ]
      },
      {
        "id": "sim_4_5",
        "nom": "Pâtre",
        "base": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Instruments (double flûte)",
            "val": 10,
            "group": "arts",
            "spec": true
          },
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Orientation",
            "val": 20,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ],
        "options": [
          {
            "label": "Artisanat (bois)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Se cacher",
            "val": 20,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Géographie",
            "val": 20,
            "group": "savoir",
            "skill": "geographie"
          },
          {
            "label": "Sciences naturelles",
            "val": 10,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Mythes & Légendes",
            "val": 20,
            "group": "savoir",
            "skill": "mythesLegendes"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_4_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_4_1",
        "nom": "Les Armes d'Achille",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Adoption par l'Arcane XI (La Force) et Arcanes Majeurs (XI) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Dracomachie +10 % et un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Une Arme-Dragon (artefact) et Dracomachie +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un sortilège"
          }
        ]
      },
      {
        "id": "int_4_2",
        "nom": "Les Voyages d'Ulysse",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Astrologie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % et un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Mystères +10 % et un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Dracomachie +5 %"
          }
        ]
      },
      {
        "id": "int_4_3",
        "nom": "La Chute de Troie — Partisan des Atrides",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Adoption par l'Arcane V"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Mystères +10 % et Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % et un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un artefact et un sortilège"
          }
        ]
      },
      {
        "id": "int_4_4",
        "nom": "La Chute de Troie — Partisan des Podarcides (Compagnon)",
        "cout": 3,
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Dracomachie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 % et Mystères +5 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Rituels +10 % et un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un tatouage magique (sort guerrier : Yeux de Braise / Torche de Chair / Manteau Élémentaire)"
          }
        ]
      },
      {
        "id": "int_4_5",
        "nom": "Enseignements de l'Olympe (Compagnon)",
        "cout": 3,
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Astrologie +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un sortilège"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Une science occulte +10 %"
          }
        ],
        "note": "Compagnie Hermétique d'Hermès Trismégiste"
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Masque d'or de Mycènes"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Corne à boire en ivoire"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Statue de Gorgone en pierre"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Caducée en bronze"
      }
    ],
    "akasha": [],
    "artefacts": [
      {
        "min": 1,
        "max": 2,
        "label": "Épée de bronze (Glaive Élémentaire)"
      },
      {
        "min": 3,
        "max": 4,
        "label": "Bouclier (Manteau Élémentaire)"
      },
      {
        "min": 5,
        "max": 6,
        "label": "Vasque en cuivre (Suprême Bénédiction Morale)"
      }
    ]
  },
  {
    "id": "era_06",
    "name": "L'Empire d'Alexandre le Grand",
    "epoque": "330 av. J.-C. — Grèce, Perse & Inde",
    "simulacres": [
      {
        "id": "sim_5_0",
        "nom": "Hoplite (Phalangiste) macédonien",
        "base": [
          {
            "label": "Escrime",
            "val": 20,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Mêlée",
            "val": 20,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Athlétisme",
            "val": 20,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Parler Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Religion (grecque)",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Pister",
            "val": 10,
            "group": "adaptation",
            "skill": "pister"
          }
        ]
      },
      {
        "id": "sim_5_1",
        "nom": "Prêtre solaire perse",
        "base": [
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Religion (mazdéenne)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Rituels",
            "val": 20,
            "group": "tradition",
            "skill": "rituels"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Politiques",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          }
        ],
        "options": [
          {
            "label": "Couteau",
            "val": 10,
            "group": "confrontation",
            "skill": "couteau"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "S'informer",
            "val": 20,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Danse",
            "val": 10,
            "group": "arts",
            "skill": "danse"
          }
        ]
      },
      {
        "id": "sim_5_2",
        "nom": "Oracle aveugle de Delphes",
        "base": [
          {
            "label": "Magie",
            "val": 20,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Religion (orphique)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Empathie",
            "val": 20,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Instruments (harpe)",
            "val": 20,
            "group": "arts",
            "spec": true
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ]
      },
      {
        "id": "sim_5_3",
        "nom": "Sculpteur",
        "base": [
          {
            "label": "Sculpture",
            "val": 30,
            "group": "arts",
            "skill": "sculpture"
          },
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Artisanat (pierre)",
            "val": 30,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Artisanat (poterie)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Parler Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Peinture",
            "val": 10,
            "group": "arts",
            "skill": "peinture"
          },
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          }
        ]
      },
      {
        "id": "sim_5_4",
        "nom": "Pédagogue",
        "base": [
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Littérature",
            "val": 20,
            "group": "arts",
            "skill": "litterature"
          },
          {
            "label": "Religion (grecque)",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Religion (gnostique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Parler Grec ancien",
            "val": 30,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Gestion",
            "val": 10,
            "group": "techniques",
            "skill": "gestion"
          }
        ],
        "options": [
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Artisanat (poterie)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Mythes & Légendes",
            "val": 20,
            "group": "savoir",
            "skill": "mythesLegendes"
          }
        ]
      },
      {
        "id": "sim_5_5",
        "nom": "Philosophe dualiste",
        "base": [
          {
            "label": "Littérature",
            "val": 20,
            "group": "arts",
            "skill": "litterature"
          },
          {
            "label": "Parler Perse",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Humanités",
            "val": 20,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Religion (mazdéiste)",
            "val": 20,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Lire/Écrire Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          },
          {
            "label": "Théologie",
            "val": 10,
            "group": "tradition",
            "skill": "theologie"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_5_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_5_1",
        "nom": "Défense de l'Omphalos de Delphes",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Adoption par l'Arcane II (La Papesse) ou V (Le Pape) et Mystères +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un sortilège"
          }
        ]
      },
      {
        "id": "int_5_2",
        "nom": "Fondation d'Alexandrie",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Religion (grecque) +10 %, Analogie +10 %, Mystères +5 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Religion (mazdéenne) +15 %, Ésotérisme +15 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Religion (grecque) +20 %, Analogie +10 %, Magie (Tradition) +20 %"
          }
        ]
      },
      {
        "id": "int_5_3",
        "nom": "Royaume Agarthien de Gandhara",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Magie +10 % et un sortilège"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 % et accès à un Akasha"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sortilège"
          }
        ]
      },
      {
        "id": "int_5_4",
        "nom": "La Recherche de la Toison d'Or (Compagnon)",
        "cout": 5,
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Mythes & Légendes +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Mystères +20 %"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "+1 en Ka"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Pectoral solaire"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Fer de lance hoplite"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Statuette de bronze d'Hermès"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Casque à cimier"
      }
    ],
    "akasha": [
      {
        "min": 1,
        "max": 2,
        "label": "Vallée luxuriante perdue dans le désert"
      },
      {
        "min": 3,
        "max": 4,
        "label": "Ruines cyclopéennes"
      },
      {
        "min": 5,
        "max": 6,
        "label": "Temple de marbre dédié à un dieu éléphant"
      }
    ],
    "artefacts": []
  },
  {
    "id": "era_07",
    "name": "Carthage (Les Portes Noires)",
    "epoque": "150 av. J.-C. — Carthage",
    "simulacres": [
      {
        "id": "sim_6_0",
        "nom": "Sacrificateur à Baal",
        "base": [
          {
            "label": "Religion (culte de Baal)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Religion (romaine)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Selenim",
            "val": 10,
            "group": "tradition",
            "skill": "selenim"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Mystères",
            "val": 10,
            "group": "tradition",
            "skill": "mysteres"
          },
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Politiques",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          }
        ],
        "options": [
          {
            "label": "Gestion",
            "val": 10,
            "group": "techniques",
            "skill": "gestion"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Parler Punique",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_6_1",
        "nom": "Marchand",
        "base": [
          {
            "label": "Négoce",
            "val": 20,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Baratin",
            "val": 20,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Lire/Écrire Phénicien",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Grec",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Nager",
            "val": 10,
            "group": "confrontation",
            "skill": "nager"
          },
          {
            "label": "Parler Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Droit",
            "val": 10,
            "group": "savoir",
            "skill": "droit"
          }
        ]
      },
      {
        "id": "sim_6_2",
        "nom": "Marin",
        "base": [
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Nager",
            "val": 20,
            "group": "confrontation",
            "skill": "nager"
          },
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Survie",
            "val": 20,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Conduire (bateau)",
            "val": 20,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Navigation",
            "val": 20,
            "group": "savoir",
            "skill": "navigation"
          }
        ],
        "options": [
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          }
        ]
      },
      {
        "id": "sim_6_3",
        "nom": "Suffète",
        "base": [
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Politiques",
            "val": 20,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Religion (culte de Baal)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Gestion",
            "val": 20,
            "group": "techniques",
            "skill": "gestion"
          },
          {
            "label": "Équitation",
            "val": 20,
            "group": "confrontation",
            "skill": "equitation"
          }
        ]
      },
      {
        "id": "sim_6_4",
        "nom": "Prêtresse d'Astarté",
        "base": [
          {
            "label": "Religion (Astarté)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Selenim",
            "val": 10,
            "group": "tradition",
            "skill": "selenim"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          },
          {
            "label": "Mystères",
            "val": 10,
            "group": "tradition",
            "skill": "mysteres"
          },
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Danse",
            "val": 10,
            "group": "arts",
            "skill": "danse"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          }
        ],
        "options": [
          {
            "label": "Comédie",
            "val": 10,
            "group": "arts",
            "skill": "comedie"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Déguisement",
            "val": 10,
            "group": "techniques",
            "skill": "deguisement"
          }
        ]
      },
      {
        "id": "sim_6_5",
        "nom": "Mercenaire gaulois",
        "base": [
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Mêlée",
            "val": 20,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Survie",
            "val": 20,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ],
        "options": [
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Artisanat (métal)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Nager",
            "val": 10,
            "group": "confrontation",
            "skill": "nager"
          },
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_6_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_6_1",
        "nom": "Les Portes Noires",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Selenim +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie +10 % et un sortilège"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Un sortilège"
          }
        ]
      },
      {
        "id": "int_6_2",
        "nom": "La Nef d'Apophis",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Selenim +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sortilège et accès à un Akasha"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Histoire invisible +10 % et un sortilège"
          }
        ]
      },
      {
        "id": "int_6_3",
        "nom": "Les Guerres d'Hannibal",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Mystères +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Mystères +10 % et Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un sortilège"
          }
        ]
      },
      {
        "id": "int_6_4",
        "nom": "Le Phare Cosmique de Carthage (Compagnon)",
        "cout": 4,
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcanes Majeurs (XVII) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane XVII (L'Étoile)"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Astrologie +10 % et un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un sort"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 6,
            "stase": "1–6",
            "staseMax": 6,
            "effet": "+1 en Ka-élément dominant et 1d6 points de Khaïba"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Stèle funéraire dédiée à Lilith"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Couteau sacrificiel de Baal"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Statue en argent d'Astarté"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Nécessaire à parfum"
      }
    ],
    "akasha": [
      {
        "min": 1,
        "max": 3,
        "label": "Monolithe noir perché sur un pic rocheux"
      },
      {
        "min": 4,
        "max": 5,
        "label": "Ruines d'un temple de Baal"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Reflet de la rade de Carthage"
      }
    ],
    "artefacts": []
  },
  {
    "id": "era_08",
    "name": "La Guerre des Gaules (La Chute du Sanctuaire)",
    "epoque": "50 av. J.-C. — Gaule & Rome",
    "simulacres": [
      {
        "id": "sim_7_0",
        "nom": "Préfet romain",
        "base": [
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Politique",
            "val": 20,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "S'informer",
            "val": 20,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Droit",
            "val": 10,
            "group": "savoir",
            "skill": "droit"
          },
          {
            "label": "Religion (romaine)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 20,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          }
        ]
      },
      {
        "id": "sim_7_1",
        "nom": "Marchand phénicien",
        "base": [
          {
            "label": "Baratin",
            "val": 20,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Négoce",
            "val": 20,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Corruption",
            "val": 20,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Gestion",
            "val": 20,
            "group": "techniques",
            "skill": "gestion"
          }
        ],
        "options": [
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Lire/Écrire Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_7_2",
        "nom": "Légionnaire",
        "base": [
          {
            "label": "Mêlée",
            "val": 20,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Jet",
            "val": 20,
            "group": "confrontation",
            "skill": "jet"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Survie",
            "val": 20,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Religion (mithraïste)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Parler Germain",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_7_3",
        "nom": "Chevalier gaulois",
        "base": [
          {
            "label": "Équitation",
            "val": 20,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Mêlée",
            "val": 20,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Jet",
            "val": 10,
            "group": "confrontation",
            "skill": "jet"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Pister",
            "val": 10,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Parler Gaulois",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Tir",
            "val": 10,
            "group": "confrontation",
            "skill": "tir"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Religion (païenne)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Histoire invisible",
            "val": 10,
            "group": "tradition",
            "skill": "histoireInvisible"
          }
        ]
      },
      {
        "id": "sim_7_4",
        "nom": "Devineresse",
        "base": [
          {
            "label": "Comédie",
            "val": 10,
            "group": "arts",
            "skill": "comedie"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Astrologie",
            "val": 20,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Histoire invisible",
            "val": 10,
            "group": "tradition",
            "skill": "histoireInvisible"
          },
          {
            "label": "Religion (païenne)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Parler Gaulois",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Musique",
            "val": 10,
            "group": "arts",
            "skill": "musique"
          },
          {
            "label": "Danse",
            "val": 10,
            "group": "arts",
            "skill": "danse"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ]
      },
      {
        "id": "sim_7_5",
        "nom": "Druide",
        "base": [
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Religion (druidique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Cryptographie",
            "val": 10,
            "group": "tradition",
            "skill": "cryptographie"
          },
          {
            "label": "Religion (païenne)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Parler Gaulois",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Sciences naturelles",
            "val": 10,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Analogie",
            "val": 10,
            "group": "tradition",
            "skill": "analogie"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_7_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_7_1",
        "nom": "Création d'un culte aux confins de l'Empire",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Rituels +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Ésotérisme +10 % et un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un artefact"
          }
        ]
      },
      {
        "id": "int_7_2",
        "nom": "Agitation au sein de l'Arcane I",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcanes majeurs (I) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane I"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 %"
          }
        ]
      },
      {
        "id": "int_7_3",
        "nom": "Arcanes du pouvoir romain",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Mystères +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Histoire invisible +5 % et un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Templiers +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un sortilège"
          }
        ]
      },
      {
        "id": "int_7_4",
        "nom": "Défense du Sanctuaire celte",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Histoire invisible +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Mystères +10 % et Magie +10 %"
          }
        ]
      },
      {
        "id": "int_7_5",
        "nom": "Exil en Brittania",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Mystères +10 % et un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Rituels +10 % et un sortilège"
          }
        ]
      },
      {
        "id": "int_7_6",
        "nom": "Auguste ou l'éclosion d'un Empire (Compagnon)",
        "cout": 4,
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Histoire invisible +10 % et Politique +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Templiers +10 % et un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Rituels +10 %"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Synarchie +5 %"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Torque de bronze"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Couteau sacrificiel de devin"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Figurine du dieu Ogmios en granit"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Pointe de pilum"
      }
    ],
    "akasha": [],
    "artefacts": [
      {
        "min": 1,
        "max": 3,
        "label": "Figurine phénicienne (Duperie de la Foi)"
      },
      {
        "min": 4,
        "max": 5,
        "label": "Masque scythe en bronze (Attirance Charismatique & Ruisseau de Mots)"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Collier en agate (Anticipation Souveraine)"
      }
    ]
  },
  {
    "id": "era_09",
    "name": "Jérusalem au Ier siècle — L'Incident Jésus",
    "epoque": "Année 0 — Judée romaine",
    "simulacres": [
      {
        "id": "sim_8_0",
        "nom": "Ambassadeur syrien",
        "base": [
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Négoce",
            "val": 20,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Corruption",
            "val": 20,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Droit",
            "val": 10,
            "group": "savoir",
            "skill": "droit"
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Parler Hébreu",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          }
        ]
      },
      {
        "id": "sim_8_1",
        "nom": "Cavalier romain",
        "base": [
          {
            "label": "Équitation",
            "val": 20,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Mêlée",
            "val": 20,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Conduire (attelages)",
            "val": 20,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Pister",
            "val": 20,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Religion (mithraïste)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Mystères",
            "val": 10,
            "group": "tradition",
            "skill": "mysteres"
          }
        ]
      },
      {
        "id": "sim_8_2",
        "nom": "Marchand du Sanhédrin",
        "base": [
          {
            "label": "Négoce",
            "val": 20,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Politique",
            "val": 20,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Parler Hébreu",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Couteau",
            "val": 10,
            "group": "confrontation",
            "skill": "couteau"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Kabbale",
            "val": 10,
            "group": "tradition",
            "skill": "kabbale"
          },
          {
            "label": "Religion (judaïque)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Navigation",
            "val": 10,
            "group": "savoir",
            "skill": "navigation"
          }
        ]
      },
      {
        "id": "sim_8_3",
        "nom": "Caravanier",
        "base": [
          {
            "label": "Équitation",
            "val": 20,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Orientation",
            "val": 20,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Lire/Écrire Hébreu",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          }
        ]
      },
      {
        "id": "sim_8_4",
        "nom": "Zélote",
        "base": [
          {
            "label": "Tir",
            "val": 10,
            "group": "confrontation",
            "skill": "tir"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Déguisement",
            "val": 10,
            "group": "techniques",
            "skill": "deguisement"
          },
          {
            "label": "Lire/Écrire Hébreu",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ]
      },
      {
        "id": "sim_8_5",
        "nom": "Rabbin",
        "base": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Kabbale",
            "val": 20,
            "group": "tradition",
            "skill": "kabbale"
          },
          {
            "label": "Religion (judaïque)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Droit",
            "val": 10,
            "group": "savoir",
            "skill": "droit"
          },
          {
            "label": "Lire/Écrire Hébreu",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Lire/Écrire Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Perse",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_8_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_8_1",
        "nom": "Recruté par l'Arcane X",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcane X +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane X"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Astrologie +10 %"
          }
        ]
      },
      {
        "id": "int_8_2",
        "nom": "Compagnon du Graal",
        "cout": 3,
        "note": "Remise en stase = intervention de l'Arcane VIII (La Justice).",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Religion (Mystique du Graal) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Kabbale +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Une invocation"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "+1 en Ka"
          }
        ]
      },
      {
        "id": "int_8_3",
        "nom": "Disciple de Jésus",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Religion (Christianisme primitif) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Kabbale +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Kabbale +10 % et Kabbale (Tradition) +20 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Une invocation"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Une invocation"
          }
        ]
      },
      {
        "id": "int_8_4",
        "nom": "Participation au Plan Jésus",
        "cout": 4,
        "note": "Remise en stase = remarqué par l'Arcane de la Justice",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Religion (Gnosticisme) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Histoire invisible +20 % et Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % et un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Focus (2 sorts de 1er cercle)"
          }
        ]
      },
      {
        "id": "int_8_5",
        "nom": "Recherche de la Jérusalem Céleste",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Histoire invisible +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Templiers +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 %"
          }
        ]
      },
      {
        "id": "int_8_6",
        "nom": "Les Frères de la Rédemption (Compagnon)",
        "cout": 3,
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Religion (Christianisme primitif) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Kabbale +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Selenim +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Kabbale +10 % et Kabbale (Tradition) +10 %"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 1,
        "max": 2,
        "label": "Même stase"
      },
      {
        "min": 3,
        "max": 3,
        "label": "Stylet de lecture de la Torah"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Statuette de Vénus"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Casque à cimier romain"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Moellon des murailles de Massada"
      }
    ],
    "akasha": [],
    "artefacts": []
  },
  {
    "id": "era_10",
    "name": "Le Règne du Roi Arthur (Les Arthuriades)",
    "epoque": "400 ap. J.-C. — Îles Britanniques",
    "simulacres": [
      {
        "id": "sim_9_0",
        "nom": "Guérisseuse païenne",
        "base": [
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Sciences naturelles",
            "val": 20,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Mythes & Légendes",
            "val": 20,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Premiers secours",
            "val": 30,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Religion (paganisme)",
            "val": 20,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Parler Breton",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          }
        ]
      },
      {
        "id": "sim_9_1",
        "nom": "Chevalier breton",
        "base": [
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Pister",
            "val": 10,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Escrime",
            "val": 20,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Équitation",
            "val": 20,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Mêlée",
            "val": 20,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ],
        "options": [
          {
            "label": "Parler Breton",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Religion (paganisme)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_9_2",
        "nom": "Enchanteresse",
        "base": [
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Mythes & Légendes",
            "val": 20,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Baratin",
            "val": 20,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Magie",
            "val": 20,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Religion (paganisme)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Musique",
            "val": 10,
            "group": "arts",
            "skill": "musique"
          },
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Parler Breton",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          }
        ]
      },
      {
        "id": "sim_9_3",
        "nom": "Barde",
        "base": [
          {
            "label": "Chant",
            "val": 20,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Musique",
            "val": 20,
            "group": "arts",
            "skill": "musique"
          },
          {
            "label": "Instruments (harpe)",
            "val": 20,
            "group": "arts",
            "spec": true
          },
          {
            "label": "Mythes & Légendes",
            "val": 20,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Religion (paganisme)",
            "val": 20,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Parler Breton",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          }
        ]
      },
      {
        "id": "sim_9_4",
        "nom": "Moine pélagianiste",
        "base": [
          {
            "label": "Peinture",
            "val": 10,
            "group": "arts",
            "skill": "peinture"
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Humanités",
            "val": 20,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Religion (christianisme celte)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Théologie",
            "val": 10,
            "group": "tradition",
            "skill": "theologie"
          }
        ],
        "options": [
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Parler Breton",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Kabbale",
            "val": 10,
            "group": "tradition",
            "skill": "kabbale"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ]
      },
      {
        "id": "sim_9_5",
        "nom": "Noble dame",
        "base": [
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Parler Breton",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          }
        ],
        "options": [
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Instruments (harpe)",
            "val": 10,
            "group": "arts",
            "spec": true
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Religion (christianisme celte)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Religion (paganisme)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_9_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_9_1",
        "nom": "Les Chemins de l'Autre Monde",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Akasha +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % et un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Accès à un Akasha"
          }
        ]
      },
      {
        "id": "int_9_2",
        "nom": "Les Compagnons d'Arthur",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcane XI +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane XI et un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Histoire invisible +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie +10 % et un sortilège"
          }
        ]
      },
      {
        "id": "int_9_3",
        "nom": "Initiation au Culte du Dragon",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Rituels +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % et un tatouage magique"
          }
        ]
      },
      {
        "id": "int_9_4",
        "nom": "À la recherche du Graal",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Théologie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Ésotérisme +10 % et Magie ou Kabbale +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Akasha +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie ou Kabbale +10 % et sortilège ou invocation"
          }
        ]
      },
      {
        "id": "int_9_5",
        "nom": "Enseignements de Merlin",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Kabbale +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Ésotérisme +10 % et une invocation"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Kabbale +10 %"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Fibule en argent"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Pierre gravée oghamique"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Épée en fer"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Crucifix à entrelacs celtes"
      }
    ],
    "akasha": [
      {
        "min": 1,
        "max": 3,
        "label": "Sanctuaire abandonné des Tuatha De Danann"
      },
      {
        "min": 4,
        "max": 5,
        "label": "Île merveilleuse"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Plaine de la déesse Epona"
      }
    ],
    "artefacts": [
      {
        "min": 1,
        "max": 3,
        "label": "Croissant de Lune bleu (Attirance Charismatique)"
      },
      {
        "min": 4,
        "max": 5,
        "label": "Dragons aux poignets (Cicatrisation des Plaies & Adresse du Juste)"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Déesse-Mère (Putride Flétrissement & Duperie de la Foi)"
      }
    ]
  },
  {
    "id": "era_11",
    "name": "Constantinople (L'An Mil)",
    "epoque": "1000 ap. J.-C. — Empire Byzantin",
    "simulacres": [
      {
        "id": "sim_10_0",
        "nom": "Conseiller administratif de l'Empereur",
        "base": [
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Droit",
            "val": 10,
            "group": "savoir",
            "skill": "droit"
          },
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          },
          {
            "label": "S'informer",
            "val": 20,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Religion (byzantine)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Politique",
            "val": 20,
            "group": "societe",
            "skill": "politique"
          }
        ],
        "options": [
          {
            "label": "Corruption",
            "val": 20,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Baratin",
            "val": 20,
            "group": "societe",
            "skill": "baratin"
          }
        ]
      },
      {
        "id": "sim_10_1",
        "nom": "Moine du Mont Athos",
        "base": [
          {
            "label": "Lire/Écrire Latin",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Peinture",
            "val": 10,
            "group": "arts",
            "skill": "peinture"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Astronomie",
            "val": 10,
            "group": "savoir",
            "skill": "astronomie"
          },
          {
            "label": "Religion (orthodoxe)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          },
          {
            "label": "Théologie",
            "val": 10,
            "group": "tradition",
            "skill": "theologie"
          }
        ],
        "options": [
          {
            "label": "Cryptographie",
            "val": 20,
            "group": "tradition",
            "skill": "cryptographie"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Religion (catholique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_10_2",
        "nom": "Savant arabe",
        "base": [
          {
            "label": "Lire/Écrire Arabe",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Médecine",
            "val": 20,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Mathématiques",
            "val": 10,
            "group": "savoir",
            "skill": "mathematiques"
          },
          {
            "label": "Ésotérisme",
            "val": 20,
            "group": "tradition",
            "skill": "esoterisme"
          },
          {
            "label": "Religion (islamique)",
            "val": 20,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Lire/Écrire Latin",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Astronomie",
            "val": 20,
            "group": "savoir",
            "skill": "astronomie"
          },
          {
            "label": "Physique",
            "val": 20,
            "group": "savoir",
            "skill": "physiqueChimie"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          }
        ]
      },
      {
        "id": "sim_10_3",
        "nom": "Marchand byzantin",
        "base": [
          {
            "label": "Lire/Écrire Latin",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Baratin",
            "val": 20,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Négoce",
            "val": 20,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "S'informer",
            "val": 20,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Droit",
            "val": 10,
            "group": "savoir",
            "skill": "droit"
          },
          {
            "label": "Gestion",
            "val": 10,
            "group": "techniques",
            "skill": "gestion"
          }
        ],
        "options": [
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Corruption",
            "val": 20,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          }
        ]
      },
      {
        "id": "sim_10_4",
        "nom": "Disciple de Syméon",
        "base": [
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Empathie",
            "val": 20,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Religion (catholique)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          },
          {
            "label": "Théologie",
            "val": 10,
            "group": "tradition",
            "skill": "theologie"
          }
        ],
        "options": [
          {
            "label": "Lire/Écrire Latin",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Se cacher",
            "val": 20,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Silencieux",
            "val": 20,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Comédie",
            "val": 10,
            "group": "arts",
            "skill": "comedie"
          }
        ]
      },
      {
        "id": "sim_10_5",
        "nom": "Kabbaliste",
        "base": [
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Hébreu",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "S'informer",
            "val": 20,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Kabbale",
            "val": 30,
            "group": "tradition",
            "skill": "kabbale"
          },
          {
            "label": "Religion (judaïque)",
            "val": 20,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Humanités",
            "val": 20,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Mathématiques",
            "val": 20,
            "group": "savoir",
            "skill": "mathematiques"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_10_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_10_1",
        "nom": "Recherches du Mont Athos",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Focus (2 sortilèges)"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie +10 %"
          }
        ]
      },
      {
        "id": "int_10_2",
        "nom": "Formalisation de la Kabbale",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Kabbale +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Focus (2 invocations)"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Kabbale +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Une invocation"
          }
        ]
      },
      {
        "id": "int_10_3",
        "nom": "Retraite avec Syméon le Stylite",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 % et Kabbale -10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 %, un sortilège et Kabbale -10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie +10 % et Kabbale -10 %"
          }
        ]
      },
      {
        "id": "int_10_4",
        "nom": "Activités au sein de l'Arcane VIII",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcanes majeurs (VIII) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane VIII"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Adoption + un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Adoption + une science occulte +10 %"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 1,
        "max": 2,
        "label": "Même stase"
      },
      {
        "min": 3,
        "max": 3,
        "label": "Sceau impérial en ivoire"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Nécessaire à écriture"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Pétroglyphe sacré"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Encensoir de bronze"
      }
    ],
    "akasha": [],
    "artefacts": []
  },
  {
    "id": "era_12",
    "name": "La Croisade Albigeoise (Languedoc Cathare)",
    "epoque": "1208–1243 ap. J.-C. — Occitanie",
    "simulacres": [
      {
        "id": "sim_11_0",
        "nom": "Chevalier dépossédé",
        "base": [
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Escrime",
            "val": 20,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Parler Langue d'Oc",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Pister",
            "val": 10,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Religion (cathare)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_11_1",
        "nom": "Parfait cathare",
        "base": [
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Humanités",
            "val": 20,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Déguisement",
            "val": 10,
            "group": "techniques",
            "skill": "deguisement"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Religion (cathare)",
            "val": 20,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Parler Langue d'Oc",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          }
        ]
      },
      {
        "id": "sim_11_2",
        "nom": "Noble croyante",
        "base": [
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Parler Langue d'Oc",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Empathie",
            "val": 20,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Religion (cathare)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Instruments (luth)",
            "val": 10,
            "group": "arts",
            "spec": true
          },
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          }
        ]
      },
      {
        "id": "sim_11_3",
        "nom": "Troubadour amoureux",
        "base": [
          {
            "label": "Chant",
            "val": 20,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Musique",
            "val": 10,
            "group": "arts",
            "skill": "musique"
          },
          {
            "label": "Instruments (luth)",
            "val": 10,
            "group": "arts",
            "spec": true
          },
          {
            "label": "Parler Langue d'Oc",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Analogie",
            "val": 10,
            "group": "tradition",
            "skill": "analogie"
          }
        ],
        "options": [
          {
            "label": "Littérature",
            "val": 10,
            "group": "arts",
            "skill": "litterature"
          },
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Religion (cathare)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_11_4",
        "nom": "Capitoul languedocien",
        "base": [
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Politique",
            "val": 20,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Négoce",
            "val": 20,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Parler Vieux Français",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Parler Langue d'Oc",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Gestion",
            "val": 20,
            "group": "techniques",
            "skill": "gestion"
          }
        ],
        "options": [
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Droit",
            "val": 10,
            "group": "savoir",
            "skill": "droit"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Falsification",
            "val": 10,
            "group": "techniques",
            "skill": "falsification"
          }
        ]
      },
      {
        "id": "sim_11_5",
        "nom": "Pèlerin",
        "base": [
          {
            "label": "Survie",
            "val": 20,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Parler Vieux Français",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Déguisement",
            "val": 10,
            "group": "techniques",
            "skill": "deguisement"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Religion (catholique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Pickpocket",
            "val": 10,
            "group": "discretion",
            "skill": "pickpocket"
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_11_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_11_1",
        "nom": "Déstabilisation de l'Église romaine",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Religion (hérésies) +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Templiers +5 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sort"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Une science occulte +10 % et un sort"
          }
        ]
      },
      {
        "id": "int_11_2",
        "nom": "Activisme au sein des Parfaits",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Religion (cathare) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Kabbale +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Templiers +5 % et une invocation"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Kabbale +10 %"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Une invocation"
          }
        ]
      },
      {
        "id": "int_11_3",
        "nom": "Promotion de l'Idéal Courtois",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +5 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sortilège"
          }
        ]
      },
      {
        "id": "int_11_4",
        "nom": "Création d'une Église ésotérique",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcanes majeurs (I) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane I"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Histoire invisible +10 %"
          }
        ]
      },
      {
        "id": "int_11_5",
        "nom": "Construction d'une chapelle alchimique",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Alchimie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Focus (2 formules)"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 1,
        "max": 2,
        "label": "Même stase"
      },
      {
        "min": 3,
        "max": 3,
        "label": "Harpe de troubadour"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Tapisserie à la Licorne"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Bible enluminée"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Sceau occitan"
      }
    ],
    "akasha": [],
    "artefacts": []
  },
  {
    "id": "era_13",
    "name": "La Chute du Temple (1314)",
    "epoque": "1307–1314 ap. J.-C. — Royaume de France",
    "simulacres": [
      {
        "id": "sim_12_0",
        "nom": "Menuisier",
        "base": [
          {
            "label": "Sculpture",
            "val": 20,
            "group": "arts",
            "skill": "sculpture"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Religion (catholique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Artisanat (bois)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Artisanat (métal)",
            "val": 10,
            "group": "techniques",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Analogie",
            "val": 10,
            "group": "tradition",
            "skill": "analogie"
          },
          {
            "label": "Templiers",
            "val": 10,
            "group": "tradition",
            "skill": "templiers"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ]
      },
      {
        "id": "sim_12_1",
        "nom": "Étudiant à Paris",
        "base": [
          {
            "label": "Instruments (luth)",
            "val": 10,
            "group": "arts",
            "spec": true
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Athlétisme",
            "val": 20,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ]
      },
      {
        "id": "sim_12_2",
        "nom": "Voleur",
        "base": [
          {
            "label": "Couteau",
            "val": 10,
            "group": "confrontation",
            "skill": "couteau"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Débrouillardise",
            "val": 30,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Pickpocket",
            "val": 10,
            "group": "discretion",
            "skill": "pickpocket"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ],
        "options": [
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Filature",
            "val": 10,
            "group": "discretion",
            "skill": "filature"
          },
          {
            "label": "Tarologie",
            "val": 10,
            "group": "tradition",
            "skill": "tarologie"
          }
        ]
      },
      {
        "id": "sim_12_3",
        "nom": "Noble désœuvré",
        "base": [
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Politiques",
            "val": 20,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Religion (catholique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Littérature",
            "val": 10,
            "group": "arts",
            "skill": "litterature"
          }
        ],
        "options": [
          {
            "label": "Nager",
            "val": 10,
            "group": "confrontation",
            "skill": "nager"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Templiers",
            "val": 10,
            "group": "tradition",
            "skill": "templiers"
          }
        ]
      },
      {
        "id": "sim_12_4",
        "nom": "Prêtre",
        "base": [
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Politiques",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Religion (catholique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Théologie",
            "val": 20,
            "group": "tradition",
            "skill": "theologie"
          },
          {
            "label": "Kabbale",
            "val": 10,
            "group": "tradition",
            "skill": "kabbale"
          },
          {
            "label": "Templiers",
            "val": 20,
            "group": "tradition",
            "skill": "templiers"
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Parler Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Analogie",
            "val": 10,
            "group": "tradition",
            "skill": "analogie"
          },
          {
            "label": "Cryptographie",
            "val": 10,
            "group": "tradition",
            "skill": "cryptographie"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Lire/Écrire Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_12_5",
        "nom": "Paysan",
        "base": [
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Rituels",
            "val": 10,
            "group": "tradition",
            "skill": "rituels"
          },
          {
            "label": "Sciences naturelles",
            "val": 10,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Artisanat (bois)",
            "val": 20,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Bricolage",
            "val": 10,
            "group": "techniques",
            "skill": "bricolage"
          }
        ],
        "options": [
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_12_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_12_1",
        "nom": "Poursuite des Templiers",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Templiers +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Templiers +10 % et un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un artefact"
          }
        ]
      },
      {
        "id": "int_12_2",
        "nom": "Intrigues papales",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Théologie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Kabbale +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Une invocation"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Kabbale +10 % et une invocation"
          }
        ]
      },
      {
        "id": "int_12_3",
        "nom": "Activités au sein de l'Arcane IV",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Adoption par l'Arcane IV (L'Empereur)"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Focus (2 sorts)"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sort"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Livre d'heures enluminé"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Épée longue"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Bijou d'or et d'argent"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Crucifix gothique"
      }
    ],
    "akasha": [],
    "artefacts": [
      {
        "min": 1,
        "max": 3,
        "label": "Bracelet de bronze (Peau de Caméléon)"
      },
      {
        "min": 4,
        "max": 5,
        "label": "Petit vase de cristal (Furie des Flammes)"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Sceptre d'argent (Vision Décalée)"
      }
    ]
  },
  {
    "id": "era_14",
    "name": "La Chute du Royaume de Grenade (1492)",
    "epoque": "1492 ap. J.-C. — Espagne & Andalousie",
    "simulacres": [
      {
        "id": "sim_13_0",
        "nom": "Découvreur",
        "base": [
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Orientation",
            "val": 20,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Géographie",
            "val": 20,
            "group": "savoir",
            "skill": "geographie"
          },
          {
            "label": "Navigation",
            "val": 20,
            "group": "savoir",
            "skill": "navigation"
          },
          {
            "label": "Mythes & Légendes",
            "val": 20,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Parler Castillan",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Nager",
            "val": 10,
            "group": "confrontation",
            "skill": "nager"
          },
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Mathématiques",
            "val": 10,
            "group": "savoir",
            "skill": "mathematiques"
          }
        ]
      },
      {
        "id": "sim_13_1",
        "nom": "Noble castillan",
        "base": [
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Pister",
            "val": 10,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Équitation",
            "val": 20,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Escrime",
            "val": 20,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          }
        ],
        "options": [
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Parler Castillan",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          }
        ]
      },
      {
        "id": "sim_13_2",
        "nom": "Moine hérétique",
        "base": [
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Religion (catholique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Théologie",
            "val": 20,
            "group": "tradition",
            "skill": "theologie"
          },
          {
            "label": "Religion (hérésies)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Parler Castillan",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          }
        ],
        "options": [
          {
            "label": "Religion (gnostique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          },
          {
            "label": "Religion (Inquisition)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Mathématiques",
            "val": 10,
            "group": "savoir",
            "skill": "mathematiques"
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Lire/Écrire Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Arabe",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_13_3",
        "nom": "Érudit maure",
        "base": [
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Mathématiques",
            "val": 10,
            "group": "savoir",
            "skill": "mathematiques"
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Religion (musulmane)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Lire/Écrire Arabe",
            "val": 20,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          },
          {
            "label": "Astronomie",
            "val": 10,
            "group": "savoir",
            "skill": "astronomie"
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Religion (soufiste)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          }
        ]
      },
      {
        "id": "sim_13_4",
        "nom": "Réfugié juif",
        "base": [
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Religion (judaïque)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Parler Hébreu",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Arabe",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          }
        ],
        "options": [
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Nager",
            "val": 10,
            "group": "confrontation",
            "skill": "nager"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          }
        ]
      },
      {
        "id": "sim_13_5",
        "nom": "Assassin maure",
        "base": [
          {
            "label": "Couteau",
            "val": 20,
            "group": "confrontation",
            "skill": "couteau"
          },
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Silencieux",
            "val": 20,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Pister",
            "val": 10,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Déguisement",
            "val": 10,
            "group": "techniques",
            "skill": "deguisement"
          },
          {
            "label": "Parler Arabe",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Nager",
            "val": 10,
            "group": "confrontation",
            "skill": "nager"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Religion (musulmane)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Sécurité",
            "val": 10,
            "group": "techniques",
            "skill": "securite"
          },
          {
            "label": "Parler Castillan",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_13_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_13_1",
        "nom": "Exploration des Mondes de Kabbale depuis l'Alhambra",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Kabbale +10 % et une invocation"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Kabbale +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un artefact"
          }
        ]
      },
      {
        "id": "int_13_2",
        "nom": "Lutte contre l'Ordre de Malte",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Templiers +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un focus (2 sorts de 1er cercle)"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Religion (Inquisition) +20 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Une science occulte +10 %"
          }
        ]
      },
      {
        "id": "int_13_3",
        "nom": "Activités au sein de l'Arcane VII",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcane VII +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane VII"
          }
        ]
      },
      {
        "id": "int_13_4",
        "nom": "Collaboration avec les sages soufis",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Religion (soufiste) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % et un sortilège"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Carnet de pilote portugais"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Casque de conquistador"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Roue de torture de l'Inquisition"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Cimeterre maure"
      }
    ],
    "akasha": [],
    "artefacts": [
      {
        "min": 1,
        "max": 3,
        "label": "Crécelle en bois fossilisé (+10 % pour invoquer Ceux qui murmurent)"
      },
      {
        "min": 4,
        "max": 5,
        "label": "Boîte en métal liée à un Gouverneur des Sombres Pestilences"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Sceau réduisant de 5 le Contrat d'un Prince de Kabbale au choix"
      }
    ]
  },
  {
    "id": "era_15",
    "name": "La Renaissance Italienne (Le Paradis Machiavélique)",
    "epoque": "1534 ap. J.-C. — Italie (Florence, Venise, Rome)",
    "simulacres": [
      {
        "id": "sim_14_0",
        "nom": "Condottiere",
        "base": [
          {
            "label": "Équitation",
            "val": 20,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Escrime",
            "val": 20,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Politique",
            "val": 20,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          }
        ],
        "options": [
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Parler Italien",
            "val": 20,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_14_1",
        "nom": "Empoisonneur",
        "base": [
          {
            "label": "Sécurité",
            "val": 10,
            "group": "techniques",
            "skill": "securite"
          },
          {
            "label": "Se cacher",
            "val": 20,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Escrime",
            "val": 20,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Baratin",
            "val": 20,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          }
        ],
        "options": [
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Couteau",
            "val": 10,
            "group": "confrontation",
            "skill": "couteau"
          },
          {
            "label": "Sciences naturelles",
            "val": 10,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          }
        ]
      },
      {
        "id": "sim_14_2",
        "nom": "Inventeur",
        "base": [
          {
            "label": "Mathématiques",
            "val": 20,
            "group": "savoir",
            "skill": "mathematiques"
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Physique/Chimie",
            "val": 10,
            "group": "savoir",
            "skill": "physiqueChimie"
          },
          {
            "label": "Bricolage",
            "val": 20,
            "group": "techniques",
            "skill": "bricolage"
          },
          {
            "label": "Mécanique",
            "val": 20,
            "group": "techniques",
            "skill": "mecanique"
          },
          {
            "label": "Alchimie",
            "val": 10,
            "group": "tradition",
            "skill": "alchimie"
          }
        ],
        "options": [
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Astronomie",
            "val": 10,
            "group": "savoir",
            "skill": "astronomie"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Cryptographie",
            "val": 10,
            "group": "tradition",
            "skill": "cryptographie"
          },
          {
            "label": "Sécurité",
            "val": 10,
            "group": "techniques",
            "skill": "securite"
          },
          {
            "label": "Lire/Écrire Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Parler Italien",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_14_3",
        "nom": "Prélat",
        "base": [
          {
            "label": "Lire/Écrire Latin",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Humanités",
            "val": 20,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Religion (catholique)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Théologie",
            "val": 10,
            "group": "tradition",
            "skill": "theologie"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          },
          {
            "label": "Templiers",
            "val": 10,
            "group": "tradition",
            "skill": "templiers"
          },
          {
            "label": "Histoire invisible",
            "val": 10,
            "group": "tradition",
            "skill": "histoireInvisible"
          }
        ]
      },
      {
        "id": "sim_14_4",
        "nom": "Peintre de la Renaissance",
        "base": [
          {
            "label": "Peinture",
            "val": 30,
            "group": "arts",
            "skill": "peinture"
          },
          {
            "label": "Sculpture",
            "val": 20,
            "group": "arts",
            "skill": "sculpture"
          },
          {
            "label": "Découvrir",
            "val": 20,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Humanités",
            "val": 20,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          }
        ],
        "options": [
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Analogie",
            "val": 10,
            "group": "tradition",
            "skill": "analogie"
          }
        ]
      },
      {
        "id": "sim_14_5",
        "nom": "Alchimiste",
        "base": [
          {
            "label": "Humanités",
            "val": 20,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Alchimie",
            "val": 10,
            "group": "tradition",
            "skill": "alchimie"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Lire/Écrire Hébreu",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Bricolage",
            "val": 20,
            "group": "techniques",
            "skill": "bricolage"
          }
        ],
        "options": [
          {
            "label": "Artisanat (métal)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Mécanique",
            "val": 10,
            "group": "techniques",
            "skill": "mecanique"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_14_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_14_1",
        "nom": "La Confrérie des Peintres-Mages du Carrousel",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Analogie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Une science occulte +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Un sort"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un focus (tableau contenant 2 sorts)"
          }
        ]
      },
      {
        "id": "int_14_2",
        "nom": "Le Projet Savonarole",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Théologie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Kabbale +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Histoire invisible +10 % et une invocation"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Une invocation"
          }
        ]
      },
      {
        "id": "int_14_3",
        "nom": "Les Grandes Herméthèques",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcanes Majeurs (Papesse) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane II"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Ésotérisme +10 % et un sort"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 1,
        "max": 2,
        "label": "Même stase"
      },
      {
        "min": 3,
        "max": 3,
        "label": "Cuirasse de lansquenet"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Dague main-gauche de duelliste"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Statuette de Michel-Ange"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Astrolabe d'explorateur"
      }
    ],
    "akasha": [],
    "artefacts": []
  },
  {
    "id": "era_16",
    "name": "Le Londres Élisabéthain (La Nouvelle Camelot)",
    "epoque": "1558–1603 ap. J.-C. — Angleterre",
    "simulacres": [
      {
        "id": "sim_15_0",
        "nom": "Dramaturge débutant",
        "base": [
          {
            "label": "Comédie",
            "val": 10,
            "group": "arts",
            "skill": "comedie"
          },
          {
            "label": "Littérature",
            "val": 20,
            "group": "arts",
            "skill": "litterature"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Lire/Écrire Grec ancien",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Musique",
            "val": 10,
            "group": "arts",
            "skill": "musique"
          },
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          },
          {
            "label": "Alchimie",
            "val": 10,
            "group": "tradition",
            "skill": "alchimie"
          }
        ]
      },
      {
        "id": "sim_15_1",
        "nom": "Médecin",
        "base": [
          {
            "label": "Religion (protestante)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Médecine",
            "val": 20,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Sciences naturelles",
            "val": 10,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Mathématiques",
            "val": 10,
            "group": "savoir",
            "skill": "mathematiques"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Premiers secours",
            "val": 20,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Rose+Croix",
            "val": 10,
            "group": "tradition",
            "skill": "roseCroix"
          },
          {
            "label": "Kabbale",
            "val": 10,
            "group": "tradition",
            "skill": "kabbale"
          }
        ],
        "options": [
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ]
      },
      {
        "id": "sim_15_2",
        "nom": "Libraire",
        "base": [
          {
            "label": "Négoce",
            "val": 10,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Religion (protestante)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "S'informer",
            "val": 20,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Artisanat (cuir)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Parler Anglais",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Tarologie",
            "val": 10,
            "group": "tradition",
            "skill": "tarologie"
          },
          {
            "label": "Religion (catholique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Humanités",
            "val": 20,
            "group": "savoir",
            "skill": "humanites"
          }
        ]
      },
      {
        "id": "sim_15_3",
        "nom": "Diseuse de bonne aventure",
        "base": [
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Empathie",
            "val": 20,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Filature",
            "val": 10,
            "group": "discretion",
            "skill": "filature"
          },
          {
            "label": "Tarologie",
            "val": 10,
            "group": "tradition",
            "skill": "tarologie"
          },
          {
            "label": "Analogie",
            "val": 10,
            "group": "tradition",
            "skill": "analogie"
          }
        ],
        "options": [
          {
            "label": "Religion (catholique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Kabbale",
            "val": 10,
            "group": "tradition",
            "skill": "kabbale"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          }
        ]
      },
      {
        "id": "sim_15_4",
        "nom": "Mercenaire",
        "base": [
          {
            "label": "Équitation",
            "val": 10,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Escrime",
            "val": 20,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Armes d'épaule",
            "val": 10,
            "group": "confrontation",
            "skill": "armesEpaule"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          }
        ],
        "options": [
          {
            "label": "Athlétisme",
            "val": 20,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          }
        ]
      },
      {
        "id": "sim_15_5",
        "nom": "Conseiller à la Cour",
        "base": [
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Religion (protestante/catholique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Lire/Écrire Latin",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Déguisement",
            "val": 10,
            "group": "techniques",
            "skill": "deguisement"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_15_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_15_1",
        "nom": "Remous au sein du Bateleur — Rigoriste (Compagnon)",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcanes majeurs (I) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane I"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Arcanes majeurs (VIII) +5 %"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Rose+Croix +5 %"
          }
        ]
      },
      {
        "id": "int_15_5",
        "nom": "Remous au sein du Bateleur — Arcadien (Compagnon)",
        "cout": 2,
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcanes majeurs (I) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane I"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Rose+Croix +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Arcanes majeurs (XIX) +5 %"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Magie +5 %"
          }
        ]
      },
      {
        "id": "int_15_2",
        "nom": "Les Royaumes Interdits de John Dee",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Selenim +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Selenim +10 %, un sortilège et Histoire invisible +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie +10 % et Histoire invisible +10 %"
          }
        ]
      },
      {
        "id": "int_15_3",
        "nom": "La Nouvelle Camelot",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 % ou Akasha +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Alchimie +10 %"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Kabbale +10 % et Accès à un Akasha"
          }
        ]
      },
      {
        "id": "int_15_4",
        "nom": "Lutte contre les Templiers",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Templiers +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Templiers +10 % et un sortilège"
          },
          {
            "niveau": 3,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Un artefact"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Lunette astronomique"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Plume de Shakespeare"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Statuette de faune en bois"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Pistolet d'apparat"
      }
    ],
    "akasha": [
      {
        "min": 1,
        "max": 2,
        "label": "Laboratoire d'alchimie labyrinthique"
      },
      {
        "min": 3,
        "max": 5,
        "label": "Castel isolé en bord de mer"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Clairière au clair de lune féerique"
      }
    ],
    "artefacts": [
      {
        "min": 1,
        "max": 2,
        "label": "Boule de cristal (Gravure Spirituelle)"
      },
      {
        "min": 3,
        "max": 5,
        "label": "Paire de monocles (Combustion Spontanée)"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Miroir serti d'or blanc (Pouvoir de Dieu)"
      }
    ]
  },
  {
    "id": "era_17",
    "name": "La Fronde (Régence & Enfant-Roi Soleil)",
    "epoque": "1650 ap. J.-C. — France",
    "simulacres": [
      {
        "id": "sim_16_0",
        "nom": "Noble frondeur",
        "base": [
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Armes de poing",
            "val": 20,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Équitation",
            "val": 20,
            "group": "confrontation",
            "skill": "equitation"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Rose+Croix",
            "val": 10,
            "group": "tradition",
            "skill": "roseCroix"
          },
          {
            "label": "Gestion",
            "val": 10,
            "group": "techniques",
            "skill": "gestion"
          }
        ],
        "options": [
          {
            "label": "Danse",
            "val": 10,
            "group": "arts",
            "skill": "danse"
          },
          {
            "label": "Religion (catholique)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Kabbale",
            "val": 10,
            "group": "tradition",
            "skill": "kabbale"
          },
          {
            "label": "Alchimie",
            "val": 10,
            "group": "tradition",
            "skill": "alchimie"
          }
        ]
      },
      {
        "id": "sim_16_1",
        "nom": "Mendiante",
        "base": [
          {
            "label": "Baratin",
            "val": 20,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Athlétisme",
            "val": 20,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Déguisement",
            "val": 10,
            "group": "techniques",
            "skill": "deguisement"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          }
        ],
        "options": [
          {
            "label": "Filature",
            "val": 20,
            "group": "discretion",
            "skill": "filature"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Cryptographie",
            "val": 10,
            "group": "tradition",
            "skill": "cryptographie"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ]
      },
      {
        "id": "sim_16_2",
        "nom": "Valet",
        "base": [
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Conduire (carrosse)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Gestion",
            "val": 10,
            "group": "techniques",
            "skill": "gestion"
          },
          {
            "label": "Sécurité",
            "val": 10,
            "group": "techniques",
            "skill": "securite"
          },
          {
            "label": "Comédie",
            "val": 10,
            "group": "arts",
            "skill": "comedie"
          }
        ],
        "options": [
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          },
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          }
        ]
      },
      {
        "id": "sim_16_3",
        "nom": "Tragédien",
        "base": [
          {
            "label": "Littérature",
            "val": 20,
            "group": "arts",
            "skill": "litterature"
          },
          {
            "label": "Comédie",
            "val": 10,
            "group": "arts",
            "skill": "comedie"
          },
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Mythes & Légendes",
            "val": 20,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          },
          {
            "label": "Analogie",
            "val": 10,
            "group": "tradition",
            "skill": "analogie"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          }
        ],
        "options": [
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          }
        ]
      },
      {
        "id": "sim_16_4",
        "nom": "Mousquetaire",
        "base": [
          {
            "label": "Escrime",
            "val": 30,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Armes d'épaule",
            "val": 20,
            "group": "confrontation",
            "skill": "armesEpaule"
          },
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ],
        "options": [
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Nager",
            "val": 10,
            "group": "confrontation",
            "skill": "nager"
          }
        ]
      },
      {
        "id": "sim_16_5",
        "nom": "Négociant capitaliste",
        "base": [
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Négoce",
            "val": 20,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Politique",
            "val": 20,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Droit",
            "val": 10,
            "group": "savoir",
            "skill": "droit"
          }
        ],
        "options": [
          {
            "label": "Gestion",
            "val": 20,
            "group": "techniques",
            "skill": "gestion"
          },
          {
            "label": "Artisanat (bois)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Orientation",
            "val": 10,
            "group": "adaptation",
            "skill": "orientation"
          },
          {
            "label": "Pister",
            "val": 10,
            "group": "adaptation",
            "skill": "pister"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_16_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_16_1",
        "nom": "L'Exotérisme Rosicrucien",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Rose+Croix +5 % et Rituels +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Une science occulte +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Rituels +10 % et un sort"
          }
        ]
      },
      {
        "id": "int_16_2",
        "nom": "Les Plans secrets de Mazarin",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcanes Majeurs (XV) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane XV et une science occulte +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Deux sorts"
          }
        ]
      },
      {
        "id": "int_16_3",
        "nom": "Louis, Enfant-Roi Soleil",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane XIX et une science occulte +5 %"
          },
          {
            "niveau": 2,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Une science occulte +10 % et un sort"
          },
          {
            "niveau": 3,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Trois sciences occultes +5 % et un sort"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 1,
        "max": 2,
        "label": "Même stase"
      },
      {
        "min": 3,
        "max": 3,
        "label": "Bijou baroque en nacre"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Rapière de mousquetaire"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Lunette astronomique"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Carnet de notes de Molière"
      }
    ],
    "akasha": [],
    "artefacts": []
  },
  {
    "id": "era_18",
    "name": "L'Empire de Soliman le Magnifique (Istanbul)",
    "epoque": "1520–1566 ap. J.-C. — Empire Ottoman",
    "simulacres": [
      {
        "id": "sim_17_0",
        "nom": "Garde du Palais de Topkapi",
        "base": [
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Mêlée",
            "val": 20,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Escrime",
            "val": 20,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Corruption (défense)",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          }
        ],
        "options": [
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Bagarre",
            "val": 20,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Premiers secours",
            "val": 20,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ]
      },
      {
        "id": "sim_17_1",
        "nom": "Concubine du Harem",
        "base": [
          {
            "label": "Se cacher",
            "val": 20,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "S'informer",
            "val": 20,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Déguisement",
            "val": 10,
            "group": "techniques",
            "skill": "deguisement"
          }
        ],
        "options": [
          {
            "label": "Empathie",
            "val": 20,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Religion (islamique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Danse",
            "val": 10,
            "group": "arts",
            "skill": "danse"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          }
        ]
      },
      {
        "id": "sim_17_2",
        "nom": "Professeur",
        "base": [
          {
            "label": "Lire/Écrire Arabe",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Mathématiques",
            "val": 20,
            "group": "savoir",
            "skill": "mathematiques"
          },
          {
            "label": "Astronomie",
            "val": 10,
            "group": "savoir",
            "skill": "astronomie"
          },
          {
            "label": "Géographie",
            "val": 10,
            "group": "savoir",
            "skill": "geographie"
          },
          {
            "label": "Humanités",
            "val": 20,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          }
        ],
        "options": [
          {
            "label": "Médecine",
            "val": 20,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Peinture",
            "val": 10,
            "group": "arts",
            "skill": "peinture"
          },
          {
            "label": "Littérature",
            "val": 20,
            "group": "arts",
            "skill": "litterature"
          }
        ]
      },
      {
        "id": "sim_17_3",
        "nom": "Écrivain de la Cour",
        "base": [
          {
            "label": "Littérature",
            "val": 20,
            "group": "arts",
            "skill": "litterature"
          },
          {
            "label": "Comédie",
            "val": 10,
            "group": "arts",
            "skill": "comedie"
          },
          {
            "label": "Lire/Écrire Arabe",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          }
        ],
        "options": [
          {
            "label": "Musique",
            "val": 20,
            "group": "arts",
            "skill": "musique"
          },
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Histoire",
            "val": 20,
            "group": "savoir",
            "skill": "histoire"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          }
        ]
      },
      {
        "id": "sim_17_4",
        "nom": "Marchand de bibelots du Grand Bazar",
        "base": [
          {
            "label": "Peinture",
            "val": 20,
            "group": "arts",
            "skill": "peinture"
          },
          {
            "label": "Sculpture",
            "val": 10,
            "group": "arts",
            "skill": "sculpture"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Baratin",
            "val": 20,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Négoce",
            "val": 20,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Artisanat (au choix)",
            "val": 10,
            "group": "techniques",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Gestion",
            "val": 20,
            "group": "techniques",
            "skill": "gestion"
          },
          {
            "label": "Corruption",
            "val": 20,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ]
      },
      {
        "id": "sim_17_5",
        "nom": "Espion / Intrigant du Palais",
        "base": [
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Corruption",
            "val": 20,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Empathie",
            "val": 20,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_17_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_17_1",
        "nom": "Création du Sanctuaire de la Mosquée Bleue",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie ou Kabbale +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie ou Kabbale +10 % et Focus (2 sortilèges + 1 invocation)"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Magie ou Kabbale +10 %"
          }
        ]
      },
      {
        "id": "int_17_2",
        "nom": "Accès à l'Akasha de la Mosquée Bleue",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Akasha +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Akasha +10 % et Kabbale +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Kabbale +10 % et une invocation"
          },
          {
            "niveau": 4,
            "stase": "1–6",
            "staseMax": 6,
            "effet": "Création d'un Sanctuaire dans l'Akasha"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 1,
        "max": 2,
        "label": "Même stase"
      },
      {
        "min": 3,
        "max": 3,
        "label": "Narguilé"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Bouclier de janissaire"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Coran à reliure précieuse"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Service à thé"
      }
    ],
    "akasha": [],
    "artefacts": []
  },
  {
    "id": "era_19",
    "name": "Paris Révolutionnaire (1793)",
    "epoque": "1793 ap. J.-C. — France",
    "simulacres": [
      {
        "id": "sim_18_0",
        "nom": "Philosophe",
        "base": [
          {
            "label": "Humanités",
            "val": 20,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          },
          {
            "label": "Physique/Chimie",
            "val": 10,
            "group": "savoir",
            "skill": "physiqueChimie"
          },
          {
            "label": "Sciences naturelles",
            "val": 10,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Francs-Maçons",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          }
        ],
        "options": [
          {
            "label": "Géographie",
            "val": 20,
            "group": "savoir",
            "skill": "geographie"
          },
          {
            "label": "Templiers",
            "val": 10,
            "group": "tradition",
            "skill": "templiers"
          },
          {
            "label": "Rose+Croix",
            "val": 10,
            "group": "tradition",
            "skill": "roseCroix"
          },
          {
            "label": "Synarchie",
            "val": 10,
            "group": "tradition",
            "skill": "synarchie"
          }
        ]
      },
      {
        "id": "sim_18_1",
        "nom": "Sans-culotte révolutionnaire",
        "base": [
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Escalade",
            "val": 10,
            "group": "confrontation",
            "skill": "escalade"
          },
          {
            "label": "Armes d'épaule",
            "val": 10,
            "group": "confrontation",
            "skill": "armesEpaule"
          },
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ],
        "options": [
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Pister",
            "val": 20,
            "group": "adaptation",
            "skill": "pister"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          }
        ]
      },
      {
        "id": "sim_18_2",
        "nom": "Espion",
        "base": [
          {
            "label": "Se cacher",
            "val": 20,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Filature",
            "val": 10,
            "group": "discretion",
            "skill": "filature"
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          }
        ],
        "options": [
          {
            "label": "Couteau",
            "val": 20,
            "group": "confrontation",
            "skill": "couteau"
          },
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          }
        ]
      },
      {
        "id": "sim_18_3",
        "nom": "Noble éclairée",
        "base": [
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Droit",
            "val": 10,
            "group": "savoir",
            "skill": "droit"
          },
          {
            "label": "Escrime",
            "val": 10,
            "group": "confrontation",
            "skill": "escrime"
          },
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Équitation",
            "val": 20,
            "group": "confrontation",
            "skill": "equitation"
          }
        ],
        "options": [
          {
            "label": "Religion (catholique)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Francs-Maçons",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Sciences naturelles",
            "val": 10,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Humanités",
            "val": 20,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          }
        ]
      },
      {
        "id": "sim_18_4",
        "nom": "Acteur",
        "base": [
          {
            "label": "Comédie",
            "val": 20,
            "group": "arts",
            "skill": "comedie"
          },
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Littérature",
            "val": 10,
            "group": "arts",
            "skill": "litterature"
          },
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Acrobatie",
            "val": 10,
            "group": "confrontation",
            "skill": "acrobatie"
          },
          {
            "label": "Empathie",
            "val": 20,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Déguisement",
            "val": 10,
            "group": "techniques",
            "skill": "deguisement"
          }
        ],
        "options": [
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Mythes & Légendes",
            "val": 10,
            "group": "savoir",
            "skill": "mythesLegendes"
          }
        ]
      },
      {
        "id": "sim_18_5",
        "nom": "Prêtre abjurateur",
        "base": [
          {
            "label": "Religion (catholique)",
            "val": 20,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Religion (Être suprême)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Synarchie",
            "val": 10,
            "group": "tradition",
            "skill": "synarchie"
          },
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          },
          {
            "label": "Géographie",
            "val": 10,
            "group": "savoir",
            "skill": "geographie"
          },
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          }
        ],
        "options": [
          {
            "label": "Comédie",
            "val": 20,
            "group": "arts",
            "skill": "comedie"
          },
          {
            "label": "Médecine",
            "val": 10,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "Droit",
            "val": 10,
            "group": "savoir",
            "skill": "droit"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_18_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_18_1",
        "nom": "Le Plan des Illuminés",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Synarchie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un artefact"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Synarchie +10 %, Alchimie +10 % et une formule"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Rose+Croix +10 %, une science occulte +10 % et un sort"
          }
        ]
      },
      {
        "id": "int_18_2",
        "nom": "Les Loges Franc-Maçonnes",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Templiers +5 % et Rituels +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Une science occulte +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Rituels +10 % et un sort"
          }
        ]
      },
      {
        "id": "int_18_3",
        "nom": "L'Étoile Révolutionnaire",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcanes Majeurs (XVII) +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane XVII et une science occulte +10 %"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Pierre gravée de symboles francs-maçons"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Toile inconnue de David"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Machine de Lavoisier"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Épée de cérémonie franc-maçonne"
      }
    ],
    "akasha": [],
    "artefacts": [
      {
        "min": 1,
        "max": 2,
        "label": "Épée de bal (Déviation de Projectiles)"
      },
      {
        "min": 3,
        "max": 5,
        "label": "Toile de Fragonard (Murmures Aériens)"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Manuscrit du marquis de Sade (Suprême Bénédiction Morale & Glam Dicinn)"
      }
    ]
  },
  {
    "id": "era_20",
    "name": "Le Londres Victorien (La Golden Dawn)",
    "epoque": "1873–1900 ap. J.-C. — Angleterre",
    "simulacres": [
      {
        "id": "sim_19_0",
        "nom": "Agent de police",
        "base": [
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Filature",
            "val": 10,
            "group": "discretion",
            "skill": "filature"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          }
        ],
        "options": [
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Esquive",
            "val": 10,
            "group": "confrontation",
            "skill": "esquive"
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Falsification",
            "val": 10,
            "group": "techniques",
            "skill": "falsification"
          },
          {
            "label": "Déguisement",
            "val": 10,
            "group": "techniques",
            "skill": "deguisement"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          }
        ]
      },
      {
        "id": "sim_19_1",
        "nom": "Médium",
        "base": [
          {
            "label": "Comédie",
            "val": 10,
            "group": "arts",
            "skill": "comedie"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Mythes & Légendes",
            "val": 20,
            "group": "savoir",
            "skill": "mythesLegendes"
          },
          {
            "label": "Astrologie",
            "val": 10,
            "group": "tradition",
            "skill": "astrologie"
          },
          {
            "label": "Ésotérisme",
            "val": 10,
            "group": "tradition",
            "skill": "esoterisme"
          }
        ],
        "options": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 10,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Tarologie",
            "val": 10,
            "group": "tradition",
            "skill": "tarologie"
          },
          {
            "label": "Religion (spirite)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          }
        ]
      },
      {
        "id": "sim_19_2",
        "nom": "Écrivain maudit",
        "base": [
          {
            "label": "Littérature",
            "val": 30,
            "group": "arts",
            "skill": "litterature"
          },
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Éloquence",
            "val": 20,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Religion (spirite)",
            "val": 10,
            "group": "tradition",
            "spec": true
          },
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Français",
            "val": 10,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Allemand",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Peinture",
            "val": 10,
            "group": "arts",
            "skill": "peinture"
          },
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Kabbale",
            "val": 10,
            "group": "tradition",
            "skill": "kabbale"
          }
        ]
      },
      {
        "id": "sim_19_3",
        "nom": "Ouvrier métallurgiste",
        "base": [
          {
            "label": "Bagarre",
            "val": 20,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Mécanique",
            "val": 20,
            "group": "techniques",
            "skill": "mecanique"
          },
          {
            "label": "Bricolage",
            "val": 10,
            "group": "techniques",
            "skill": "bricolage"
          }
        ],
        "options": [
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Athlétisme",
            "val": 20,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ]
      },
      {
        "id": "sim_19_4",
        "nom": "Majordome",
        "base": [
          {
            "label": "Bagarre",
            "val": 10,
            "group": "confrontation",
            "skill": "bagarre"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Usages",
            "val": 30,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          }
        ],
        "options": [
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Se cacher",
            "val": 10,
            "group": "discretion",
            "skill": "seCacher"
          },
          {
            "label": "Sécurité",
            "val": 10,
            "group": "techniques",
            "skill": "securite"
          },
          {
            "label": "Gestion",
            "val": 10,
            "group": "techniques",
            "skill": "gestion"
          }
        ]
      },
      {
        "id": "sim_19_5",
        "nom": "Aliéniste",
        "base": [
          {
            "label": "Athlétisme",
            "val": 10,
            "group": "confrontation",
            "skill": "athletisme"
          },
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Empathie",
            "val": 10,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Médecine",
            "val": 20,
            "group": "savoir",
            "skill": "medecine"
          },
          {
            "label": "S'informer",
            "val": 20,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Sciences de l'Homme",
            "val": 20,
            "group": "savoir",
            "skill": "sciencesHomme"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ],
        "options": [
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Magie",
            "val": 10,
            "group": "tradition",
            "skill": "magie"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_19_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_19_1",
        "nom": "Expériences spirites",
        "cout": 2,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Rituels +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Rituels +10 % et Kabbale +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Kabbale +10 % et une invocation"
          }
        ]
      },
      {
        "id": "int_19_2",
        "nom": "Les Templiers et la Confrontation Finale",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Templiers +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Une science occulte +10 % et un sort"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Templiers +10 % et un artefact"
          },
          {
            "niveau": 5,
            "stase": "1–5",
            "staseMax": 5,
            "effet": "Accès à un Akasha"
          }
        ]
      },
      {
        "id": "int_19_3",
        "nom": "La Golden Dawn infiltrée",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Ésotérisme +10 % et Kabbale +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Une invocation"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Kabbale +10 % et une invocation"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Montre à gousset"
      },
      {
        "min": 4,
        "max": 4,
        "label": "Parchemin écrit par Byron"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Stylet finement gravé"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Portrait de Dorian Gray"
      }
    ],
    "akasha": [
      {
        "min": 1,
        "max": 2,
        "label": "Jardin immense d'une quiétude infinie"
      },
      {
        "min": 3,
        "max": 5,
        "label": "Bibliothèque cossue ancienne"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Lac nacré peuplé de barques spectrales"
      }
    ],
    "artefacts": [
      {
        "min": 1,
        "max": 2,
        "label": "Canne-épée (Fleurs des Eaux)"
      },
      {
        "min": 3,
        "max": 5,
        "label": "Coupe-papier (Recomposition du Savoir)"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Pendule de collection (Lecture du Savoir & Yeux de Braise)"
      }
    ]
  },
  {
    "id": "era_21",
    "name": "Les Années Noires (1933–1945)",
    "epoque": "1933–1945 ap. J.-C. — Europe & Monde",
    "simulacres": [
      {
        "id": "sim_20_0",
        "nom": "Agent spécial",
        "base": [
          {
            "label": "Armes de poing",
            "val": 20,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Arts martiaux",
            "val": 20,
            "group": "confrontation",
            "skill": "artsMartiaux"
          },
          {
            "label": "S'informer",
            "val": 20,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Filature",
            "val": 10,
            "group": "discretion",
            "skill": "filature"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Découvrir",
            "val": 10,
            "group": "adaptation",
            "skill": "decouvrir"
          }
        ],
        "options": [
          {
            "label": "Mêlée",
            "val": 10,
            "group": "confrontation",
            "skill": "melee"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          },
          {
            "label": "Corruption",
            "val": 10,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Cryptographie",
            "val": 10,
            "group": "tradition",
            "skill": "cryptographie"
          },
          {
            "label": "Parler Anglais/Allemand/Français",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Histoire",
            "val": 10,
            "group": "savoir",
            "skill": "histoire"
          }
        ]
      },
      {
        "id": "sim_20_1",
        "nom": "Scientifique",
        "base": [
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Découvrir",
            "val": 20,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "S'informer",
            "val": 20,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Sciences",
            "val": 30,
            "group": "savoir",
            "skill": "sciencesNaturelles"
          },
          {
            "label": "Physique/Chimie",
            "val": 30,
            "group": "savoir",
            "skill": "physiqueChimie"
          }
        ],
        "options": [
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Parler Anglais/Allemand/Français",
            "val": 20,
            "group": "langues",
            "spec": true
          },
          {
            "label": "Histoire invisible",
            "val": 10,
            "group": "tradition",
            "skill": "histoireInvisible"
          }
        ]
      },
      {
        "id": "sim_20_2",
        "nom": "Trafiquant",
        "base": [
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Négoce",
            "val": 20,
            "group": "societe",
            "skill": "negoce"
          },
          {
            "label": "Corruption",
            "val": 20,
            "group": "societe",
            "skill": "corruption"
          },
          {
            "label": "Débrouillardise",
            "val": 20,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "Découvrir",
            "val": 20,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Parler Anglais/Allemand/Français (au choix)",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Humanités",
            "val": 10,
            "group": "savoir",
            "skill": "humanites"
          },
          {
            "label": "Conduire (bateau)",
            "val": 10,
            "group": "techniques",
            "spec": true
          },
          {
            "label": "Politique",
            "val": 10,
            "group": "societe",
            "skill": "politique"
          }
        ]
      },
      {
        "id": "sim_20_3",
        "nom": "Résistant(e)",
        "base": [
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Armes d'épaule",
            "val": 10,
            "group": "confrontation",
            "skill": "armesEpaule"
          },
          {
            "label": "Débrouillardise",
            "val": 10,
            "group": "societe",
            "skill": "debrouillardise"
          },
          {
            "label": "S'informer",
            "val": 10,
            "group": "savoir",
            "skill": "sInformer"
          },
          {
            "label": "Silencieux",
            "val": 10,
            "group": "discretion",
            "skill": "silencieux"
          },
          {
            "label": "Vigilance",
            "val": 20,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Premiers secours",
            "val": 10,
            "group": "techniques",
            "skill": "premierSecours"
          }
        ],
        "options": [
          {
            "label": "Éloquence",
            "val": 10,
            "group": "societe",
            "skill": "eloquence"
          },
          {
            "label": "Survie",
            "val": 10,
            "group": "adaptation",
            "skill": "survie"
          },
          {
            "label": "Cryptographie",
            "val": 10,
            "group": "tradition",
            "skill": "cryptographie"
          },
          {
            "label": "Parler Anglais/Allemand/Français",
            "val": 20,
            "group": "langues",
            "spec": true
          }
        ]
      },
      {
        "id": "sim_20_4",
        "nom": "Artiste de cabaret",
        "base": [
          {
            "label": "Chant",
            "val": 10,
            "group": "arts",
            "skill": "chant"
          },
          {
            "label": "Danse",
            "val": 10,
            "group": "arts",
            "skill": "danse"
          },
          {
            "label": "Comédie",
            "val": 10,
            "group": "arts",
            "skill": "comedie"
          },
          {
            "label": "Vigilance",
            "val": 10,
            "group": "adaptation",
            "skill": "vigilance"
          },
          {
            "label": "Découvrir",
            "val": 20,
            "group": "adaptation",
            "skill": "decouvrir"
          },
          {
            "label": "Usages",
            "val": 20,
            "group": "societe",
            "skill": "usages"
          },
          {
            "label": "Empathie",
            "val": 20,
            "group": "societe",
            "skill": "empathie"
          },
          {
            "label": "Déguisement",
            "val": 10,
            "group": "techniques",
            "skill": "deguisement"
          },
          {
            "label": "Parler Anglais/Allemand/Français (au choix)",
            "val": 10,
            "group": "langues",
            "spec": true
          }
        ],
        "options": [
          {
            "label": "Instruments (piano)",
            "val": 10,
            "group": "arts",
            "spec": true
          },
          {
            "label": "Armes de poing",
            "val": 10,
            "group": "confrontation",
            "skill": "armesPoing"
          },
          {
            "label": "Baratin",
            "val": 10,
            "group": "societe",
            "skill": "baratin"
          }
        ]
      }
    ],
    "intrigues": [
      {
        "id": "int_20_0",
        "nom": "Retraite",
        "cout": 1,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Un sort ou Magie +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Un sort ou Magie +10 %"
          }
        ]
      },
      {
        "id": "int_20_1",
        "nom": "Implication dans la Conspiration de Daath",
        "cout": 4,
        "note": "Remise en stase = +1d6 pts de Khaïba.",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Histoire invisible +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Focus (2 invocations)"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Kabbale +10 % et une invocation"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Kabbale +10 % et une invocation"
          }
        ]
      },
      {
        "id": "int_20_2",
        "nom": "Recherche de l'Anti-Terre",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Histoire invisible +10 % et Focus (2 sortilèges)"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Science occulte +10 % et un sort"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Découverte d'un Akasha"
          }
        ]
      },
      {
        "id": "int_20_3",
        "nom": "Lutte contre la Fraternité de Thulé",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Ésotérisme +10 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Magie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Magie +10 % et un sortilège"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un artefact hyperboréen"
          }
        ]
      },
      {
        "id": "int_20_4",
        "nom": "Participation au Projet Mercure Rouge",
        "cout": 4,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Histoire invisible +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Alchimie +10 %"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Alchimie +10 % et une formule"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "+10 % à tous les jets d'Athanor"
          }
        ]
      },
      {
        "id": "int_20_5",
        "nom": "Activités au sein de l'Arcane XVI",
        "cout": 3,
        "note": "",
        "niveaux": [
          {
            "niveau": 1,
            "stase": "1",
            "staseMax": 1,
            "effet": "Arcane XVI +20 %"
          },
          {
            "niveau": 2,
            "stase": "1–2",
            "staseMax": 2,
            "effet": "Adoption par l'Arcane XVI"
          },
          {
            "niveau": 3,
            "stase": "1–3",
            "staseMax": 3,
            "effet": "Focus (2 sorts)"
          },
          {
            "niveau": 4,
            "stase": "1–4",
            "staseMax": 4,
            "effet": "Un artefact"
          }
        ]
      }
    ],
    "stases": [
      {
        "min": 3,
        "max": 3,
        "label": "Poste de T.S.F."
      },
      {
        "min": 4,
        "max": 4,
        "label": "Casque de soldat anglais"
      },
      {
        "min": 5,
        "max": 5,
        "label": "Plaque d'identité de soldat U.S."
      },
      {
        "min": 6,
        "max": 6,
        "label": "Oscilloscope"
      }
    ],
    "akasha": [
      {
        "min": 1,
        "max": 3,
        "label": "Banquise éternelle"
      },
      {
        "min": 4,
        "max": 5,
        "label": "Île aux créatures marines translucides"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Monde mythologique scandinave"
      }
    ],
    "artefacts": [
      {
        "min": 1,
        "max": 3,
        "label": "Pendentif de basalte dragon (Nuages Étouffants)"
      },
      {
        "min": 4,
        "max": 5,
        "label": "Boule de cristal noir (Cache-Lumière & Mange-Mémoire)"
      },
      {
        "min": 6,
        "max": 6,
        "label": "Serre-tête de nacre (Langage Universel)"
      }
    ]
  }
];

/**
 * Retrouve une époque du catalogue à partir du nom ou de l'époque d'un Item incarnation.
 */
export function findCatalogEra(name = "", epoque = "") {
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const nName = norm(name);
  const nEp = norm(epoque);
  return INCARNATION_CATALOG.find((e) => {
    const en = norm(e.name);
    const ee = norm(e.epoque);
    return (nName && (en === nName || en.includes(nName) || nName.includes(en.split("(")[0].trim())))
      || (nEp && (ee === nEp || ee.includes(nEp) || nEp.includes(ee)));
  }) ?? null;
}
