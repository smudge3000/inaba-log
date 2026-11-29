/* P4G-specific skill definitions used by the level 1–40 Persona learnsets.
 * Derived from Golden skill rows and the shared P4 skill table; effects are normalized from source effect templates.
 * Inheritance matrix categories are source-indexed weights, not yet independently or in-game verified.
 */
const personaSkillIndexData = [
  {
    "id": "1",
    "name": "Agi",
    "element": "fir",
    "category": "Fire",
    "target": "1 foe",
    "cost": "4 SP",
    "effect": "√40 power",
    "unique": false,
    "skillCardSource": "Ukobach",
    "inheritanceMatrixElement": "fir",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "orobas",
        "learnedAt": "Innate"
      },
      {
        "personaId": "senri",
        "learnedAt": "Innate"
      },
      {
        "personaId": "eligor",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ukobach",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "ice"
    ]
  },
  {
    "id": "3",
    "name": "Agidyne",
    "element": "fir",
    "category": "Fire",
    "target": "1 foe",
    "cost": "12 SP",
    "effect": "√160 power",
    "unique": false,
    "skillCardSource": "Mara",
    "inheritanceMatrixElement": "fir",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "black-frost",
        "learnedAt": 43
      },
      {
        "personaId": "dis",
        "learnedAt": 43
      }
    ],
    "inheritableByTypes": [
      "fire",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "ice"
    ]
  },
  {
    "id": "2",
    "name": "Agilao",
    "element": "fir",
    "category": "Fire",
    "target": "1 foe",
    "cost": "8 SP",
    "effect": "√100 power",
    "unique": false,
    "skillCardSource": "Lamia",
    "inheritanceMatrixElement": "fir",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "hua-po",
        "learnedAt": "Innate"
      },
      {
        "personaId": "pyro-jack",
        "learnedAt": "Innate"
      },
      {
        "personaId": "flauros",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ippon-datara",
        "learnedAt": 20
      },
      {
        "personaId": "lamia",
        "learnedAt": "Innate"
      },
      {
        "personaId": "makami",
        "learnedAt": "Innate"
      },
      {
        "personaId": "orthrus",
        "learnedAt": "Innate"
      },
      {
        "personaId": "incubus",
        "learnedAt": "Innate"
      },
      {
        "personaId": "gdon",
        "learnedAt": "Innate"
      },
      {
        "personaId": "yatagarasu",
        "learnedAt": "Innate"
      },
      {
        "personaId": "sati",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "ice"
    ]
  },
  {
    "id": "574",
    "name": "Ailment Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Ailment affliction rate x1.25",
    "unique": false,
    "skillCardSource": "Nozuchi",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "pazuzu",
        "learnedAt": 40
      },
      {
        "personaId": "nozuchi",
        "learnedAt": "Innate"
      },
      {
        "personaId": "narcissus",
        "learnedAt": 30
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "549",
    "name": "Alertness",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Lowers chances of being ambushed",
    "unique": false,
    "skillCardSource": "Saki Mitama",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "saki-mitama",
        "learnedAt": 13
      },
      {
        "personaId": "anzu",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "93",
    "name": "Anima Freeze",
    "element": "ail",
    "category": "Ailment",
    "target": "All foes",
    "cost": "12 SP",
    "effect": "50% Exhaustion",
    "unique": false,
    "skillCardSource": "Narcissus",
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "king-frost",
        "learnedAt": 28
      },
      {
        "personaId": "narcissus",
        "learnedAt": 27
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "551",
    "name": "Apt Pupil",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Crit rate x2",
    "unique": false,
    "skillCardSource": "Okuninushi",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "flauros",
        "learnedAt": 39
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "161",
    "name": "Arm Chopper",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "9% HP",
    "effect": "√45 power, 2 hits, 35% Fear",
    "unique": false,
    "skillCardSource": "Valkyrie",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yaksini",
        "learnedAt": "Innate"
      },
      {
        "personaId": "oberon",
        "learnedAt": "Innate"
      },
      {
        "personaId": "eligor",
        "learnedAt": 14
      },
      {
        "personaId": "valkyrie",
        "learnedAt": 11
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "122",
    "name": "Assault Dive",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "10% HP",
    "effect": "√100 power, 20% critical rate",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ara-mitama",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "162",
    "name": "Atom Smasher",
    "element": "phy",
    "category": "Physical",
    "target": "All foes",
    "cost": "16% HP",
    "effect": "√50 power, 1–2 hits, 25% Fear",
    "unique": false,
    "skillCardSource": "Ose",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ose",
        "learnedAt": "Innate"
      },
      {
        "personaId": "oni",
        "learnedAt": 32
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "563",
    "name": "Auto-Maraku",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Begins battle with Marakukaja",
    "unique": false,
    "skillCardSource": "Setanta",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "setanta",
        "learnedAt": 39
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "547",
    "name": "Auto-Rakukaja",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Begins battle with Rakukaja",
    "unique": false,
    "skillCardSource": "Take-Minakata",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "pyro-jack",
        "learnedAt": 37
      },
      {
        "personaId": "ame-no-uzume",
        "learnedAt": 23
      },
      {
        "personaId": "take-minakata",
        "learnedAt": 30
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "548",
    "name": "Auto-Sukukaja",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Begins battle with Sukukaja",
    "unique": false,
    "skillCardSource": "Makami",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ose",
        "learnedAt": 35
      },
      {
        "personaId": "anzu",
        "learnedAt": 20
      },
      {
        "personaId": "fortuna",
        "learnedAt": 40
      },
      {
        "personaId": "makami",
        "learnedAt": 29
      },
      {
        "personaId": "matador",
        "learnedAt": 29
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "546",
    "name": "Auto-Tarukaja",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Begins battle with Tarukaja",
    "unique": false,
    "skillCardSource": "Gurr",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yaksini",
        "learnedAt": 23
      },
      {
        "personaId": "rakshasa",
        "learnedAt": 26
      },
      {
        "personaId": "gurr",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "88",
    "name": "Balzac",
    "element": "ail",
    "category": "Ailment",
    "target": "1 foe",
    "cost": "5 SP",
    "effect": "70% Rage",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "anzu",
        "learnedAt": "Innate"
      },
      {
        "personaId": "shiisaa",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "120",
    "name": "Bash",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "6% HP",
    "effect": "√60 power, 20% critical rate",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "slime",
        "learnedAt": "Innate"
      },
      {
        "personaId": "nata-taishi",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ghoul",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "168",
    "name": "Black Spot",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "16% HP",
    "effect": "√130 power, 85% accuracy, 35% critical rate",
    "unique": false,
    "skillCardSource": "Orthrus",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "orthrus",
        "learnedAt": "Innate"
      },
      {
        "personaId": "neko-shogun",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "242",
    "name": "Blue Wall",
    "element": "sup",
    "category": "Support",
    "target": "1 ally",
    "cost": "18 SP",
    "effect": "Adds Elec resistance for 3 turns",
    "unique": false,
    "skillCardSource": "Triglav",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ara-mitama",
        "learnedAt": 22
      },
      {
        "personaId": "virtue",
        "learnedAt": 37
      },
      {
        "personaId": "genbu",
        "learnedAt": 44
      },
      {
        "personaId": "andras",
        "learnedAt": 22
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "165",
    "name": "Brain Shake",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "12% HP",
    "effect": "√50 power, 1–3 hits, 35% Exhaustion",
    "unique": false,
    "skillCardSource": "Vetala",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "rakshasa",
        "learnedAt": "Innate"
      },
      {
        "personaId": "berith",
        "learnedAt": 19
      },
      {
        "personaId": "vetala",
        "learnedAt": 22
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "26",
    "name": "Bufu",
    "element": "ice",
    "category": "Ice",
    "target": "1 foe",
    "cost": "4 SP",
    "effect": "√40 power",
    "unique": false,
    "skillCardSource": "Forneus",
    "inheritanceMatrixElement": "ice",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "saki-mitama",
        "learnedAt": "Innate"
      },
      {
        "personaId": "forneus",
        "learnedAt": "Innate"
      },
      {
        "personaId": "valkyrie",
        "learnedAt": "Innate"
      },
      {
        "personaId": "apsaras",
        "learnedAt": 7
      }
    ],
    "inheritableByTypes": [
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "fire"
    ]
  },
  {
    "id": "27",
    "name": "Bufula",
    "element": "ice",
    "category": "Ice",
    "target": "1 foe",
    "cost": "8 SP",
    "effect": "√100 power",
    "unique": false,
    "skillCardSource": "Ganga",
    "inheritanceMatrixElement": "ice",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "black-frost",
        "learnedAt": "Innate"
      },
      {
        "personaId": "jack-frost",
        "learnedAt": 19
      },
      {
        "personaId": "ganga",
        "learnedAt": "Innate"
      },
      {
        "personaId": "yaksini",
        "learnedAt": 22
      },
      {
        "personaId": "gorgon",
        "learnedAt": "Innate"
      },
      {
        "personaId": "king-frost",
        "learnedAt": "Innate"
      },
      {
        "personaId": "undine",
        "learnedAt": "Innate"
      },
      {
        "personaId": "pazuzu",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "fire"
    ]
  },
  {
    "id": "163",
    "name": "Cell Breaker",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "10% HP",
    "effect": "√80 power, 35% Enervation",
    "unique": false,
    "skillCardSource": "Yomotsu-Ikusa",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yomotsu-ikusa",
        "learnedAt": "Innate"
      },
      {
        "personaId": "kaiwan",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "121",
    "name": "Cleave",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "5% HP",
    "effect": "√65 power, 20% critical rate",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "izanagi",
        "learnedAt": "Innate"
      },
      {
        "personaId": "valkyrie",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "566",
    "name": "Confuse Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Confusion affliction rate x1.25",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "legion",
        "learnedAt": 24
      },
      {
        "personaId": "ganga",
        "learnedAt": 32
      },
      {
        "personaId": "sandman",
        "learnedAt": 7
      },
      {
        "personaId": "ukobach",
        "learnedAt": 5
      },
      {
        "personaId": "taotie",
        "learnedAt": 37
      },
      {
        "personaId": "raja-naga",
        "learnedAt": 43
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "579",
    "name": "Cool Breeze",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "8% max HP + SP restore after battle",
    "unique": false,
    "skillCardSource": "Yatagarasu",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "pazuzu",
        "learnedAt": 42
      },
      {
        "personaId": "yatagarasu",
        "learnedAt": 46
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "534",
    "name": "Counter",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "10% chance to repel phys dmg taken",
    "unique": false,
    "skillCardSource": "Rakshasa",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ares",
        "learnedAt": "Innate"
      },
      {
        "personaId": "rakshasa",
        "learnedAt": "Innate"
      },
      {
        "personaId": "oni",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "535",
    "name": "Counterstrike",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "15% chance to repel phys dmg taken",
    "unique": false,
    "skillCardSource": "Fuu-Ki",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "setanta",
        "learnedAt": 36
      },
      {
        "personaId": "pale-rider",
        "learnedAt": 35
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "158",
    "name": "Crazy Chain",
    "element": "phy",
    "category": "Physical",
    "target": "All foes",
    "cost": "14% HP",
    "effect": "√90 power, 80% accuracy, 25% Rage",
    "unique": false,
    "skillCardSource": "Gorgon",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "gorgon",
        "learnedAt": 35
      },
      {
        "personaId": "flauros",
        "learnedAt": 41
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "174",
    "name": "Cruel Attack",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "14% HP",
    "effect": "√120 power, Dmg dealt x1.5 on Downed foes",
    "unique": false,
    "skillCardSource": "Oni",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "oni",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "224",
    "name": "Dekaja",
    "element": "sup",
    "category": "Support",
    "target": "All foes",
    "cost": "10 SP",
    "effect": "Removes -kaja effects",
    "unique": false,
    "skillCardSource": "Mokoi",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "obariyon",
        "learnedAt": "Innate"
      },
      {
        "personaId": "orobas",
        "learnedAt": "Innate"
      },
      {
        "personaId": "sarasvati",
        "learnedAt": 21
      },
      {
        "personaId": "ganga",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ares",
        "learnedAt": 29
      },
      {
        "personaId": "sandman",
        "learnedAt": 8
      },
      {
        "personaId": "mokoi",
        "learnedAt": "Innate"
      },
      {
        "personaId": "take-minakata",
        "learnedAt": 31
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "217",
    "name": "Dekunda",
    "element": "sup",
    "category": "Support",
    "target": "All allies",
    "cost": "10 SP",
    "effect": "Removes -kunda effects",
    "unique": false,
    "skillCardSource": "Senri",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "dis",
        "learnedAt": "Innate"
      },
      {
        "personaId": "senri",
        "learnedAt": 10
      },
      {
        "personaId": "unicorn",
        "learnedAt": 31
      },
      {
        "personaId": "queen-mab",
        "learnedAt": "Innate"
      },
      {
        "personaId": "nata-taishi",
        "learnedAt": "Innate"
      },
      {
        "personaId": "titan",
        "learnedAt": "Innate"
      },
      {
        "personaId": "matador",
        "learnedAt": "Innate"
      },
      {
        "personaId": "samael",
        "learnedAt": 38
      },
      {
        "personaId": "taotie",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "192",
    "name": "Dia",
    "element": "rec",
    "category": "Recovery",
    "target": "1 ally",
    "cost": "3 SP",
    "effect": "√50 power, HP restore",
    "unique": false,
    "skillCardSource": "Pixie",
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "pixie",
        "learnedAt": "Innate"
      },
      {
        "personaId": "saki-mitama",
        "learnedAt": "Innate"
      },
      {
        "personaId": "senri",
        "learnedAt": "Innate"
      },
      {
        "personaId": "apsaras",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "194",
    "name": "Diarahan",
    "element": "rec",
    "category": "Recovery",
    "target": "1 ally",
    "cost": "18 SP",
    "effect": "100% HP restore",
    "unique": false,
    "skillCardSource": "Kikuri-Hime",
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yatagarasu",
        "learnedAt": 45
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "193",
    "name": "Diarama",
    "element": "rec",
    "category": "Recovery",
    "target": "1 ally",
    "cost": "6 SP",
    "effect": "√160 power, HP restore",
    "unique": false,
    "skillCardSource": "Nigi Mitama",
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "dis",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ganga",
        "learnedAt": "Innate"
      },
      {
        "personaId": "parvati",
        "learnedAt": "Innate"
      },
      {
        "personaId": "titania",
        "learnedAt": "Innate"
      },
      {
        "personaId": "undine",
        "learnedAt": "Innate"
      },
      {
        "personaId": "makami",
        "learnedAt": 30
      },
      {
        "personaId": "nigi-mitama",
        "learnedAt": "Innate"
      },
      {
        "personaId": "sati",
        "learnedAt": 33
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "558",
    "name": "Divine Grace",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "HP restore skill pwr x1.5",
    "unique": false,
    "skillCardSource": "Neko Shogun",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "parvati",
        "learnedAt": 43
      },
      {
        "personaId": "neko-shogun",
        "learnedAt": 37
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "516",
    "name": "Dodge Elec",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Elec evasion x1.15",
    "unique": false,
    "skillCardSource": "Ara Mitama",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "parvati",
        "learnedAt": 41
      },
      {
        "personaId": "ara-mitama",
        "learnedAt": 23
      },
      {
        "personaId": "forneus",
        "learnedAt": 10
      },
      {
        "personaId": "fortuna",
        "learnedAt": 37
      },
      {
        "personaId": "mithra",
        "learnedAt": 35
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "510",
    "name": "Dodge Fire",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Fire evasion x1.15",
    "unique": false,
    "skillCardSource": "High Pixie",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "jack-frost",
        "learnedAt": 20
      },
      {
        "personaId": "high-pixie",
        "learnedAt": 26
      },
      {
        "personaId": "king-frost",
        "learnedAt": 24
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "512",
    "name": "Dodge Ice",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Ice evasion x1.15",
    "unique": false,
    "skillCardSource": "Dis",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "orobas",
        "learnedAt": 10
      },
      {
        "personaId": "hua-po",
        "learnedAt": 29
      },
      {
        "personaId": "dis",
        "learnedAt": 41
      },
      {
        "personaId": "omoikane",
        "learnedAt": 10
      },
      {
        "personaId": "flauros",
        "learnedAt": 40
      },
      {
        "personaId": "nata-taishi",
        "learnedAt": 8
      },
      {
        "personaId": "titan",
        "learnedAt": 16
      },
      {
        "personaId": "phoenix",
        "learnedAt": 25
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "508",
    "name": "Dodge Physical",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Phys evasion x1.15",
    "unique": false,
    "skillCardSource": "Baphomet",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "rakshasa",
        "learnedAt": 27
      },
      {
        "personaId": "makami",
        "learnedAt": 32
      },
      {
        "personaId": "take-minakata",
        "learnedAt": 33
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "514",
    "name": "Dodge Wind",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Wind evasion x1.15",
    "unique": false,
    "skillCardSource": "Andras",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "oberon",
        "learnedAt": 17
      },
      {
        "personaId": "queen-mab",
        "learnedAt": 27
      },
      {
        "personaId": "ares",
        "learnedAt": 27
      },
      {
        "personaId": "andras",
        "learnedAt": 25
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "124",
    "name": "Double Fangs",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "8% HP",
    "effect": "√40 power, 2 hits, 15% critical rate",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "archangel",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "523",
    "name": "Elec Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Elec dmg dealt x1.25",
    "unique": false,
    "skillCardSource": "Oberon",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "oberon",
        "learnedAt": 15
      },
      {
        "personaId": "xiezhai",
        "learnedAt": 21
      },
      {
        "personaId": "neko-shogun",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "239",
    "name": "Elec Break",
    "element": "sup",
    "category": "Support",
    "target": "1 foe",
    "cost": "15 SP",
    "effect": "Removes Elec resistance for 3 turns",
    "unique": false,
    "skillCardSource": "Hachiman",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "mothman",
        "learnedAt": 36
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "559",
    "name": "Endure",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Survive with 1 HP after a mortal blow once per battle",
    "unique": false,
    "skillCardSource": "Ganesha",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "oni",
        "learnedAt": 34
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "207",
    "name": "Energy Shower",
    "element": "rec",
    "category": "Recovery",
    "target": "All allies",
    "cost": "18 SP",
    "effect": "Removes Exhaustion, Enervation",
    "unique": false,
    "skillCardSource": "Sati",
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "sati",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "573",
    "name": "Enervate Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Enervation affliction rate x1.25",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yomotsu-ikusa",
        "learnedAt": 24
      },
      {
        "personaId": "lilim",
        "learnedAt": 12
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "94",
    "name": "Enervation",
    "element": "ail",
    "category": "Ailment",
    "target": "1 foe",
    "cost": "5 SP",
    "effect": "70% Enervation",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ghoul",
        "learnedAt": 11
      },
      {
        "personaId": "lilim",
        "learnedAt": "Innate"
      },
      {
        "personaId": "nozuchi",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "517",
    "name": "Evade Elec",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Elec evasion x1.4",
    "unique": false,
    "skillCardSource": "Seiten Taisei",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "genbu",
        "learnedAt": 46
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "511",
    "name": "Evade Fire",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Fire evasion x1.4",
    "unique": false,
    "skillCardSource": "Atropos",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ganga",
        "learnedAt": 35
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "513",
    "name": "Evade Ice",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Ice evasion x1.4",
    "unique": false,
    "skillCardSource": "White Rider",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "gdon",
        "learnedAt": 36
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "515",
    "name": "Evade Wind",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Wind evasion x1.4",
    "unique": false,
    "skillCardSource": "Vasuki",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "neko-shogun",
        "learnedAt": 36
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "86",
    "name": "Evil Smile",
    "element": "ail",
    "category": "Ailment",
    "target": "All foes",
    "cost": "12 SP",
    "effect": "40% Fear",
    "unique": false,
    "skillCardSource": "Incubus",
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "legion",
        "learnedAt": "Innate"
      },
      {
        "personaId": "incubus",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "85",
    "name": "Evil Touch",
    "element": "ail",
    "category": "Ailment",
    "target": "1 foe",
    "cost": "5 SP",
    "effect": "70% Fear",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yomotsu-shikome",
        "learnedAt": "Innate"
      },
      {
        "personaId": "slime",
        "learnedAt": "Innate"
      },
      {
        "personaId": "vetala",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "568",
    "name": "Exhaust Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Exhaustion affliction rate x1.25",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "kusi-mitama",
        "learnedAt": 34
      },
      {
        "personaId": "mokoi",
        "learnedAt": 19
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "128",
    "name": "Fatal End",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "14% HP",
    "effect": "√125 power, 20% critical rate",
    "unique": false,
    "skillCardSource": "Raja Naga",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "setanta",
        "learnedAt": "Innate"
      },
      {
        "personaId": "flauros",
        "learnedAt": "Innate"
      },
      {
        "personaId": "virtue",
        "learnedAt": 35
      },
      {
        "personaId": "oni",
        "learnedAt": "Innate"
      },
      {
        "personaId": "raja-naga",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "570",
    "name": "Fear Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Fear affliction rate x1.25",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "slime",
        "learnedAt": 5
      },
      {
        "personaId": "vetala",
        "learnedAt": 24
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "520",
    "name": "Fire Amp",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Fire dmg dealt x1.5",
    "unique": false,
    "skillCardSource": "Black Frost",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "black-frost",
        "learnedAt": 42
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "519",
    "name": "Fire Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Fire dmg dealt x1.25",
    "unique": false,
    "skillCardSource": "Hua Po",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "hua-po",
        "learnedAt": 30
      },
      {
        "personaId": "eligor",
        "learnedAt": 15
      },
      {
        "personaId": "orthrus",
        "learnedAt": 42
      },
      {
        "personaId": "phoenix",
        "learnedAt": 26
      },
      {
        "personaId": "gdon",
        "learnedAt": 35
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "236",
    "name": "Fire Break",
    "element": "sup",
    "category": "Support",
    "target": "1 foe",
    "cost": "15 SP",
    "effect": "Removes Fire resistance for 3 turns",
    "unique": false,
    "skillCardSource": "Gdon",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "hua-po",
        "learnedAt": 26
      },
      {
        "personaId": "ukobach",
        "learnedAt": 7
      },
      {
        "personaId": "gdon",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "98",
    "name": "Foolish Whisper",
    "element": "ail",
    "category": "Ailment",
    "target": "All foes",
    "cost": "12 SP",
    "effect": "40% Silence",
    "unique": false,
    "skillCardSource": "Mada",
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "vetala",
        "learnedAt": "Innate"
      },
      {
        "personaId": "narcissus",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "99",
    "name": "Foul Breath",
    "element": "alm",
    "category": "Almighty",
    "target": "1 foe",
    "cost": "8 SP",
    "effect": "Raises ailment susceptibility for 3 turns",
    "unique": false,
    "skillCardSource": "Legion",
    "inheritanceMatrixElement": "alm",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "legion",
        "learnedAt": 25
      },
      {
        "personaId": "mothman",
        "learnedAt": 35
      },
      {
        "personaId": "yomotsu-ikusa",
        "learnedAt": 25
      },
      {
        "personaId": "vetala",
        "learnedAt": 21
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "145",
    "name": "Gale Slash",
    "element": "phy",
    "category": "Physical",
    "target": "All foes",
    "cost": "12% HP",
    "effect": "√80 power, 85% accuracy",
    "unique": false,
    "skillCardSource": "Ares",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ares",
        "learnedAt": "Innate"
      },
      {
        "personaId": "rakshasa",
        "learnedAt": 25
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "14",
    "name": "Garu",
    "element": "win",
    "category": "Wind",
    "target": "1 foe",
    "cost": "4 SP",
    "effect": "√40 power",
    "unique": false,
    "skillCardSource": "Cu Sith",
    "inheritanceMatrixElement": "win",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "anzu",
        "learnedAt": "Innate"
      },
      {
        "personaId": "angel",
        "learnedAt": "Innate"
      },
      {
        "personaId": "sandman",
        "learnedAt": "Innate"
      },
      {
        "personaId": "sylph",
        "learnedAt": "Innate"
      },
      {
        "personaId": "cu-sith",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "elec"
    ]
  },
  {
    "id": "15",
    "name": "Garula",
    "element": "win",
    "category": "Wind",
    "target": "1 foe",
    "cost": "8 SP",
    "effect": "√100 power",
    "unique": false,
    "skillCardSource": "Kusi Mitama",
    "inheritanceMatrixElement": "win",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "titania",
        "learnedAt": 29
      },
      {
        "personaId": "virtue",
        "learnedAt": "Innate"
      },
      {
        "personaId": "fortuna",
        "learnedAt": "Innate"
      },
      {
        "personaId": "kusi-mitama",
        "learnedAt": "Innate"
      },
      {
        "personaId": "nigi-mitama",
        "learnedAt": 28
      },
      {
        "personaId": "yamata-no-orochi",
        "learnedAt": "Innate"
      },
      {
        "personaId": "phoenix",
        "learnedAt": "Innate"
      },
      {
        "personaId": "pale-rider",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "elec"
    ]
  },
  {
    "id": "87",
    "name": "Ghastly Wail",
    "element": "dar",
    "category": "Dark",
    "target": "All foes",
    "cost": "28 SP",
    "effect": "100% instakill when Fear",
    "unique": false,
    "skillCardSource": "Niddhoggr",
    "inheritanceMatrixElement": "dar",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yomotsu-shikome",
        "learnedAt": 11
      },
      {
        "personaId": "vetala",
        "learnedAt": 23
      },
      {
        "personaId": "incubus",
        "learnedAt": 33
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "recovery"
    ]
  },
  {
    "id": "243",
    "name": "Green Wall",
    "element": "sup",
    "category": "Support",
    "target": "1 ally",
    "cost": "18 SP",
    "effect": "Adds Wind resistance for 3 turns",
    "unique": false,
    "skillCardSource": "Ananta",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "berith",
        "learnedAt": 18
      },
      {
        "personaId": "yamata-no-orochi",
        "learnedAt": 36
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "543",
    "name": "Growth 1",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "25% exp gained when not active",
    "unique": false,
    "skillCardSource": "Phoenix",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "cu-sith",
        "learnedAt": 11
      },
      {
        "personaId": "phoenix",
        "learnedAt": 23
      },
      {
        "personaId": "gurr",
        "learnedAt": 21
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "544",
    "name": "Growth 2",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "50% exp gained when not active",
    "unique": false,
    "skillCardSource": "Shiki-Ouji",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "gdon",
        "learnedAt": 33
      },
      {
        "personaId": "yatagarasu",
        "learnedAt": 44
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "61",
    "name": "Hama",
    "element": "lig",
    "category": "Light",
    "target": "1 foe",
    "cost": "8 SP",
    "effect": "25% instakill",
    "unique": false,
    "skillCardSource": "Principality",
    "inheritanceMatrixElement": "lig",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "angel",
        "learnedAt": 5
      },
      {
        "personaId": "archangel",
        "learnedAt": "Innate"
      },
      {
        "personaId": "principality",
        "learnedAt": "Innate"
      },
      {
        "personaId": "power",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ame-no-uzume",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "575",
    "name": "Hama Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Light instakill affliction rate x1.25",
    "unique": false,
    "skillCardSource": "Angel",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "angel",
        "learnedAt": 9
      },
      {
        "personaId": "power",
        "learnedAt": 31
      },
      {
        "personaId": "virtue",
        "learnedAt": 38
      },
      {
        "personaId": "dominion",
        "learnedAt": 40
      },
      {
        "personaId": "mithra",
        "learnedAt": 36
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "62",
    "name": "Hamaon",
    "element": "lig",
    "category": "Light",
    "target": "1 foe",
    "cost": "15 SP",
    "effect": "60% instakill",
    "unique": false,
    "skillCardSource": "Throne",
    "inheritanceMatrixElement": "lig",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "dominion",
        "learnedAt": "Innate"
      },
      {
        "personaId": "mithra",
        "learnedAt": 34
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "147",
    "name": "Herculean Strike",
    "element": "phy",
    "category": "Physical",
    "target": "All foes",
    "cost": "16% HP",
    "effect": "√90 power, 80% accuracy",
    "unique": false,
    "skillCardSource": "Flauros",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "flauros",
        "learnedAt": 38
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "157",
    "name": "Hysterical Slap",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "9% HP",
    "effect": "√50 power, 2 hits, 35% Rage",
    "unique": false,
    "skillCardSource": "Orobas",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "orobas",
        "learnedAt": "Innate"
      },
      {
        "personaId": "mokoi",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "521",
    "name": "Ice Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Ice dmg dealt x1.25",
    "unique": false,
    "skillCardSource": "King Frost",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "black-frost",
        "learnedAt": "Innate"
      },
      {
        "personaId": "jack-frost",
        "learnedAt": 18
      },
      {
        "personaId": "yaksini",
        "learnedAt": 21
      },
      {
        "personaId": "gorgon",
        "learnedAt": 39
      },
      {
        "personaId": "king-frost",
        "learnedAt": 26
      },
      {
        "personaId": "undine",
        "learnedAt": 37
      },
      {
        "personaId": "yamata-no-orochi",
        "learnedAt": 39
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "237",
    "name": "Ice Break",
    "element": "sup",
    "category": "Support",
    "target": "1 foe",
    "cost": "15 SP",
    "effect": "Removes Ice resistance for 3 turns",
    "unique": false,
    "skillCardSource": "Lakshmi",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "jack-frost",
        "learnedAt": "Innate"
      },
      {
        "personaId": "king-frost",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "540",
    "name": "Invigorate 1",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "3 SP restore each turn",
    "unique": false,
    "skillCardSource": "Ame-no-Uzume",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "high-pixie",
        "learnedAt": 25
      },
      {
        "personaId": "ame-no-uzume",
        "learnedAt": 20
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "541",
    "name": "Invigorate 2",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "5 SP restore each turn",
    "unique": false,
    "skillCardSource": "Barong",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "sarasvati",
        "learnedAt": 19
      },
      {
        "personaId": "nigi-mitama",
        "learnedAt": 26
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "125",
    "name": "Kill Rush",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "10% HP",
    "effect": "√50 power, 1–3 hits, 10% critical rate",
    "unique": false,
    "skillCardSource": "Titan",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "titan",
        "learnedAt": 18
      },
      {
        "personaId": "rakshasa",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "101",
    "name": "Life Drain",
    "element": "alm",
    "category": "Almighty",
    "target": "1 foe",
    "cost": "3 SP",
    "effect": "30 dmg dealt, HP restore",
    "unique": false,
    "skillCardSource": "Kaiwan",
    "inheritanceMatrixElement": "alm",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "vetala",
        "learnedAt": 20
      },
      {
        "personaId": "kaiwan",
        "learnedAt": 28
      },
      {
        "personaId": "loa",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "29",
    "name": "Mabufu",
    "element": "ice",
    "category": "Ice",
    "target": "All foes",
    "cost": "10 SP",
    "effect": "√40 power",
    "unique": false,
    "skillCardSource": "Jack Frost",
    "inheritanceMatrixElement": "ice",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "jack-frost",
        "learnedAt": "Innate"
      },
      {
        "personaId": "sarasvati",
        "learnedAt": "Innate"
      },
      {
        "personaId": "yaksini",
        "learnedAt": "Innate"
      },
      {
        "personaId": "king-frost",
        "learnedAt": "Innate"
      },
      {
        "personaId": "valkyrie",
        "learnedAt": 12
      },
      {
        "personaId": "yomotsu-ikusa",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "fire"
    ]
  },
  {
    "id": "30",
    "name": "Mabufula",
    "element": "ice",
    "category": "Ice",
    "target": "All foes",
    "cost": "16 SP",
    "effect": "√100 power",
    "unique": false,
    "skillCardSource": "Genbu",
    "inheritanceMatrixElement": "ice",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "gorgon",
        "learnedAt": 38
      },
      {
        "personaId": "undine",
        "learnedAt": 34
      },
      {
        "personaId": "genbu",
        "learnedAt": "Innate"
      },
      {
        "personaId": "yamata-no-orochi",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "fire"
    ]
  },
  {
    "id": "17",
    "name": "Magaru",
    "element": "win",
    "category": "Wind",
    "target": "All foes",
    "cost": "10 SP",
    "effect": "√40 power",
    "unique": false,
    "skillCardSource": "Anzu",
    "inheritanceMatrixElement": "win",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "titania",
        "learnedAt": "Innate"
      },
      {
        "personaId": "anzu",
        "learnedAt": 17
      },
      {
        "personaId": "sylph",
        "learnedAt": 14
      },
      {
        "personaId": "cu-sith",
        "learnedAt": 13
      },
      {
        "personaId": "ame-no-uzume",
        "learnedAt": "Innate"
      },
      {
        "personaId": "narcissus",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "elec"
    ]
  },
  {
    "id": "18",
    "name": "Magarula",
    "element": "win",
    "category": "Wind",
    "target": "All foes",
    "cost": "16 SP",
    "effect": "√100 power",
    "unique": false,
    "skillCardSource": "Clotho",
    "inheritanceMatrixElement": "win",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "fortuna",
        "learnedAt": 38
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "elec"
    ]
  },
  {
    "id": "63",
    "name": "Mahama",
    "element": "lig",
    "category": "Light",
    "target": "All foes",
    "cost": "18 SP",
    "effect": "30% instakill",
    "unique": false,
    "skillCardSource": "Virtue",
    "inheritanceMatrixElement": "lig",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "anzu",
        "learnedAt": 19
      },
      {
        "personaId": "unicorn",
        "learnedAt": "Innate"
      },
      {
        "personaId": "principality",
        "learnedAt": 21
      },
      {
        "personaId": "power",
        "learnedAt": "Innate"
      },
      {
        "personaId": "virtue",
        "learnedAt": "Innate"
      },
      {
        "personaId": "mithra",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "97",
    "name": "Makajam",
    "element": "ail",
    "category": "Ailment",
    "target": "1 foe",
    "cost": "5 SP",
    "effect": "70% Silence",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "hua-po",
        "learnedAt": 27
      },
      {
        "personaId": "senri",
        "learnedAt": "Innate"
      },
      {
        "personaId": "oberon",
        "learnedAt": 13
      },
      {
        "personaId": "xiezhai",
        "learnedAt": 17
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "232",
    "name": "Makara Break",
    "element": "sup",
    "category": "Support",
    "target": "All foes",
    "cost": "18 SP",
    "effect": "Removes Makarakarn",
    "unique": false,
    "skillCardSource": "Lachesis",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "genbu",
        "learnedAt": 43
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "74",
    "name": "Mamudo",
    "element": "dar",
    "category": "Dark",
    "target": "All foes",
    "cost": "18 SP",
    "effect": "30% instakill",
    "unique": false,
    "skillCardSource": "Ippon-Datara",
    "inheritanceMatrixElement": "dar",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ippon-datara",
        "learnedAt": 19
      },
      {
        "personaId": "matador",
        "learnedAt": "Innate"
      },
      {
        "personaId": "lilim",
        "learnedAt": 15
      },
      {
        "personaId": "kaiwan",
        "learnedAt": "Innate"
      },
      {
        "personaId": "pale-rider",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "recovery"
    ]
  },
  {
    "id": "4",
    "name": "Maragi",
    "element": "fir",
    "category": "Fire",
    "target": "All foes",
    "cost": "10 SP",
    "effect": "√40 power",
    "unique": false,
    "skillCardSource": "Berith",
    "inheritanceMatrixElement": "fir",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "eligor",
        "learnedAt": 13
      },
      {
        "personaId": "ippon-datara",
        "learnedAt": "Innate"
      },
      {
        "personaId": "berith",
        "learnedAt": 16
      },
      {
        "personaId": "phoenix",
        "learnedAt": "Innate"
      },
      {
        "personaId": "gdon",
        "learnedAt": "Innate"
      },
      {
        "personaId": "sati",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "ice"
    ]
  },
  {
    "id": "5",
    "name": "Maragion",
    "element": "fir",
    "category": "Fire",
    "target": "All foes",
    "cost": "16 SP",
    "effect": "√100 power",
    "unique": false,
    "skillCardSource": "Pyro Jack",
    "inheritanceMatrixElement": "fir",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "black-frost",
        "learnedAt": "Innate"
      },
      {
        "personaId": "pyro-jack",
        "learnedAt": 36
      },
      {
        "personaId": "dis",
        "learnedAt": "Innate"
      },
      {
        "personaId": "lamia",
        "learnedAt": 32
      },
      {
        "personaId": "orthrus",
        "learnedAt": 44
      },
      {
        "personaId": "phoenix",
        "learnedAt": 27
      },
      {
        "personaId": "gdon",
        "learnedAt": 34
      },
      {
        "personaId": "sati",
        "learnedAt": 36
      }
    ],
    "inheritableByTypes": [
      "fire",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "ice"
    ]
  },
  {
    "id": "223",
    "name": "Marakukaja",
    "element": "sup",
    "category": "Support",
    "target": "All allies",
    "cost": "24 SP",
    "effect": "Defense x1.33 for 3 turns",
    "unique": false,
    "skillCardSource": "Parvati",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "pyro-jack",
        "learnedAt": 34
      },
      {
        "personaId": "parvati",
        "learnedAt": 40
      },
      {
        "personaId": "orthrus",
        "learnedAt": 41
      },
      {
        "personaId": "genbu",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "221",
    "name": "Masukukaja",
    "element": "sup",
    "category": "Support",
    "target": "All allies",
    "cost": "24 SP",
    "effect": "Hit and evasion x1.33 for 3 turns",
    "unique": false,
    "skillCardSource": "Quetzalcoatl",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yatagarasu",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "214",
    "name": "Masukunda",
    "element": "sup",
    "category": "Support",
    "target": "All foes",
    "cost": "24 SP",
    "effect": "Hit and evasion x0.66 for 3 turns",
    "unique": false,
    "skillCardSource": "Kurama Tengu",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "black-frost",
        "learnedAt": 41
      },
      {
        "personaId": "dis",
        "learnedAt": 42
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "219",
    "name": "Matarukaja",
    "element": "sup",
    "category": "Support",
    "target": "All allies",
    "cost": "24 SP",
    "effect": "Attack x1.33 for 3 turns",
    "unique": false,
    "skillCardSource": "Kushinada-Hime",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "neko-shogun",
        "learnedAt": 35
      },
      {
        "personaId": "raja-naga",
        "learnedAt": 38
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "212",
    "name": "Matarunda",
    "element": "sup",
    "category": "Support",
    "target": "All foes",
    "cost": "24 SP",
    "effect": "Attack x0.66 for 3 turns",
    "unique": false,
    "skillCardSource": "Seiryu",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "samael",
        "learnedAt": "Innate"
      },
      {
        "personaId": "loa",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "42",
    "name": "Mazio",
    "element": "ele",
    "category": "Electric",
    "target": "All foes",
    "cost": "10 SP",
    "effect": "√40 power",
    "unique": false,
    "skillCardSource": "Xiezhai",
    "inheritanceMatrixElement": "ele",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "high-pixie",
        "learnedAt": "Innate"
      },
      {
        "personaId": "oberon",
        "learnedAt": 16
      },
      {
        "personaId": "shiisaa",
        "learnedAt": "Innate"
      },
      {
        "personaId": "titan",
        "learnedAt": "Innate"
      },
      {
        "personaId": "xiezhai",
        "learnedAt": "Innate"
      },
      {
        "personaId": "andras",
        "learnedAt": "Innate"
      },
      {
        "personaId": "take-minakata",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "wind"
    ]
  },
  {
    "id": "43",
    "name": "Mazionga",
    "element": "ele",
    "category": "Electric",
    "target": "All foes",
    "cost": "16 SP",
    "effect": "√100 power",
    "unique": false,
    "skillCardSource": "Dominion",
    "inheritanceMatrixElement": "ele",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "unicorn",
        "learnedAt": 34
      },
      {
        "personaId": "queen-mab",
        "learnedAt": 29
      },
      {
        "personaId": "dominion",
        "learnedAt": 42
      },
      {
        "personaId": "mothman",
        "learnedAt": 37
      },
      {
        "personaId": "raja-naga",
        "learnedAt": 42
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "wind"
    ]
  },
  {
    "id": "200",
    "name": "Me Patra",
    "element": "rec",
    "category": "Recovery",
    "target": "All allies",
    "cost": "6 SP",
    "effect": "Removes Rage, Fear, Confusion",
    "unique": false,
    "skillCardSource": "Apsaras",
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "pixie",
        "learnedAt": 4
      },
      {
        "personaId": "jack-frost",
        "learnedAt": "Innate"
      },
      {
        "personaId": "high-pixie",
        "learnedAt": "Innate"
      },
      {
        "personaId": "gorgon",
        "learnedAt": "Innate"
      },
      {
        "personaId": "apsaras",
        "learnedAt": 6
      },
      {
        "personaId": "sylph",
        "learnedAt": "Innate"
      },
      {
        "personaId": "nigi-mitama",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "195",
    "name": "Media",
    "element": "rec",
    "category": "Recovery",
    "target": "All allies",
    "cost": "7 SP",
    "effect": "√40 power, HP restore",
    "unique": false,
    "skillCardSource": "Sarasvati",
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "saki-mitama",
        "learnedAt": 14
      },
      {
        "personaId": "sarasvati",
        "learnedAt": "Innate"
      },
      {
        "personaId": "senri",
        "learnedAt": 11
      },
      {
        "personaId": "oberon",
        "learnedAt": 14
      },
      {
        "personaId": "archangel",
        "learnedAt": 12
      },
      {
        "personaId": "principality",
        "learnedAt": 22
      },
      {
        "personaId": "valkyrie",
        "learnedAt": 10
      },
      {
        "personaId": "sylph",
        "learnedAt": 13
      },
      {
        "personaId": "andras",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ame-no-uzume",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "196",
    "name": "Mediarama",
    "element": "rec",
    "category": "Recovery",
    "target": "All allies",
    "cost": "12 SP",
    "effect": "√140 power, HP restore",
    "unique": false,
    "skillCardSource": "Undine",
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ganga",
        "learnedAt": 33
      },
      {
        "personaId": "parvati",
        "learnedAt": 39
      },
      {
        "personaId": "undine",
        "learnedAt": 36
      },
      {
        "personaId": "neko-shogun",
        "learnedAt": 34
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "51",
    "name": "Megido",
    "element": "alm",
    "category": "Almighty",
    "target": "All foes",
    "cost": "15 SP",
    "effect": "√120 power",
    "unique": false,
    "skillCardSource": "Thoth",
    "inheritanceMatrixElement": "alm",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "samael",
        "learnedAt": 39
      },
      {
        "personaId": "taotie",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "228",
    "name": "Mind Charge",
    "element": "sup",
    "category": "Support",
    "target": "Self",
    "cost": "15 SP",
    "effect": "Dmg dealt by next magic attack x2.5",
    "unique": false,
    "skillCardSource": "Alice",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "black-frost",
        "learnedAt": 40
      },
      {
        "personaId": "jack-frost",
        "learnedAt": 25
      },
      {
        "personaId": "dis",
        "learnedAt": 44
      },
      {
        "personaId": "titania",
        "learnedAt": 32
      },
      {
        "personaId": "taotie",
        "learnedAt": 38
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "156",
    "name": "Mind Slice",
    "element": "phy",
    "category": "Physical",
    "target": "All foes",
    "cost": "14% HP",
    "effect": "√90 power, 80% accuracy, 25% Confusion",
    "unique": false,
    "skillCardSource": "Pale Rider",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ganga",
        "learnedAt": 31
      },
      {
        "personaId": "incubus",
        "learnedAt": "Innate"
      },
      {
        "personaId": "taotie",
        "learnedAt": "Innate"
      },
      {
        "personaId": "pale-rider",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "72",
    "name": "Mudo",
    "element": "dar",
    "category": "Dark",
    "target": "1 foe",
    "cost": "8 SP",
    "effect": "25% instakill",
    "unique": false,
    "skillCardSource": "Lilim",
    "inheritanceMatrixElement": "dar",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yomotsu-shikome",
        "learnedAt": 10
      },
      {
        "personaId": "legion",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ippon-datara",
        "learnedAt": "Innate"
      },
      {
        "personaId": "berith",
        "learnedAt": "Innate"
      },
      {
        "personaId": "lilim",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "recovery"
    ]
  },
  {
    "id": "576",
    "name": "Mudo Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Dark instakill affliction rate x1.25",
    "unique": false,
    "skillCardSource": "Mot",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ippon-datara",
        "learnedAt": 22
      },
      {
        "personaId": "berith",
        "learnedAt": 17
      },
      {
        "personaId": "matador",
        "learnedAt": 26
      },
      {
        "personaId": "samael",
        "learnedAt": 40
      },
      {
        "personaId": "loa",
        "learnedAt": 45
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "73",
    "name": "Mudoon",
    "element": "dar",
    "category": "Dark",
    "target": "1 foe",
    "cost": "15 SP",
    "effect": "60% instakill",
    "unique": false,
    "skillCardSource": "Loa",
    "inheritanceMatrixElement": "dar",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "black-frost",
        "learnedAt": 44
      },
      {
        "personaId": "samael",
        "learnedAt": "Innate"
      },
      {
        "personaId": "pazuzu",
        "learnedAt": "Innate"
      },
      {
        "personaId": "pale-rider",
        "learnedAt": 37
      },
      {
        "personaId": "loa",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "recovery"
    ]
  },
  {
    "id": "159",
    "name": "Muzzle Shot",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "9% HP",
    "effect": "√60 power, 35% Silence",
    "unique": false,
    "skillCardSource": "Archangel",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "obariyon",
        "learnedAt": 14
      },
      {
        "personaId": "archangel",
        "learnedAt": 13
      },
      {
        "personaId": "gurr",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "166",
    "name": "Navas Nebula",
    "element": "phy",
    "category": "Physical",
    "target": "All foes",
    "cost": "18% HP",
    "effect": "√110 power, 80% accuracy, 25% Exhaustion",
    "unique": false,
    "skillCardSource": "Pazuzu",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "pazuzu",
        "learnedAt": 41
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "206",
    "name": "Nervundi",
    "element": "rec",
    "category": "Recovery",
    "target": "1 ally",
    "cost": "3 SP",
    "effect": "Removes Exhaustion, Enervation",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "parvati",
        "learnedAt": "Innate"
      },
      {
        "personaId": "unicorn",
        "learnedAt": "Innate"
      },
      {
        "personaId": "lamia",
        "learnedAt": "Innate"
      },
      {
        "personaId": "yatagarasu",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "498",
    "name": "Null Confuse",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Prevents Confusion",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "gorgon",
        "learnedAt": 36
      },
      {
        "personaId": "power",
        "learnedAt": 33
      },
      {
        "personaId": "raja-naga",
        "learnedAt": 40
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "496",
    "name": "Null Dark",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Nullifies Dark dmg taken",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "dominion",
        "learnedAt": 44
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "505",
    "name": "Null Enervate",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Prevents Enervation",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "taotie",
        "learnedAt": 40
      },
      {
        "personaId": "nozuchi",
        "learnedAt": 32
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "501",
    "name": "Null Fear",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Prevents Fear",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yatagarasu",
        "learnedAt": 43
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "477",
    "name": "Null Fire",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Nullifies Fire dmg taken",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "king-frost",
        "learnedAt": 27
      },
      {
        "personaId": "setanta",
        "learnedAt": 40
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "481",
    "name": "Null Ice",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Nullifies Ice dmg taken",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "orthrus",
        "learnedAt": 45
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "500",
    "name": "Null Mute",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Prevents Silence",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "mithra",
        "learnedAt": 37
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "503",
    "name": "Null Poison",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Prevents Poison",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "lamia",
        "learnedAt": 29
      },
      {
        "personaId": "nozuchi",
        "learnedAt": 31
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "502",
    "name": "Null Rage",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Prevents Rage",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "saki-mitama",
        "learnedAt": 16
      },
      {
        "personaId": "shiisaa",
        "learnedAt": 26
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "489",
    "name": "Null Wind",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Nullifies Wind dmg taken",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "sarasvati",
        "learnedAt": 23
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "95",
    "name": "Old One",
    "element": "ail",
    "category": "Ailment",
    "target": "All foes",
    "cost": "12 SP",
    "effect": "50% Enervation",
    "unique": false,
    "skillCardSource": "Alraune",
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "narcissus",
        "learnedAt": 25
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "199",
    "name": "Patra",
    "element": "rec",
    "category": "Recovery",
    "target": "1 ally",
    "cost": "3 SP",
    "effect": "Removes Rage, Fear, Confusion",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "pixie",
        "learnedAt": "Innate"
      },
      {
        "personaId": "sarasvati",
        "learnedAt": "Innate"
      },
      {
        "personaId": "angel",
        "learnedAt": "Innate"
      },
      {
        "personaId": "archangel",
        "learnedAt": "Innate"
      },
      {
        "personaId": "apsaras",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "90",
    "name": "Poisma",
    "element": "ail",
    "category": "Ailment",
    "target": "1 foe",
    "cost": "5 SP",
    "effect": "70% Poison",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yomotsu-shikome",
        "learnedAt": "Innate"
      },
      {
        "personaId": "forneus",
        "learnedAt": 8
      },
      {
        "personaId": "ghoul",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "567",
    "name": "Poison Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Poison affliction rate x1.25",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ose",
        "learnedAt": 34
      },
      {
        "personaId": "lamia",
        "learnedAt": 28
      },
      {
        "personaId": "yomotsu-ikusa",
        "learnedAt": 27
      },
      {
        "personaId": "ghoul",
        "learnedAt": 14
      },
      {
        "personaId": "gurr",
        "learnedAt": 25
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "91",
    "name": "Poison Mist",
    "element": "ail",
    "category": "Ailment",
    "target": "All foes",
    "cost": "12 SP",
    "effect": "50% Poison",
    "unique": false,
    "skillCardSource": "Omoikane",
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ose",
        "learnedAt": 33
      },
      {
        "personaId": "omoikane",
        "learnedAt": 8
      },
      {
        "personaId": "lamia",
        "learnedAt": "Innate"
      },
      {
        "personaId": "yomotsu-ikusa",
        "learnedAt": 26
      },
      {
        "personaId": "samael",
        "learnedAt": "Innate"
      },
      {
        "personaId": "nozuchi",
        "learnedAt": "Innate"
      },
      {
        "personaId": "gurr",
        "learnedAt": 23
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "151",
    "name": "Poison Skewer",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "9% HP",
    "effect": "√60 power, 35% Poison",
    "unique": false,
    "skillCardSource": "Eligor",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "eligor",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ghoul",
        "learnedAt": 12
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "202",
    "name": "Posumudi",
    "element": "rec",
    "category": "Recovery",
    "target": "1 ally",
    "cost": "3 SP",
    "effect": "Removes Poison",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "undine",
        "learnedAt": "Innate"
      },
      {
        "personaId": "virtue",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "227",
    "name": "Power Charge",
    "element": "sup",
    "category": "Support",
    "target": "Self",
    "cost": "15 SP",
    "effect": "Dmg dealt by next phys attack x2.5",
    "unique": false,
    "skillCardSource": "Yoshitsune",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ose",
        "learnedAt": "Innate"
      },
      {
        "personaId": "setanta",
        "learnedAt": 38
      },
      {
        "personaId": "ares",
        "learnedAt": 30
      },
      {
        "personaId": "rakshasa",
        "learnedAt": 28
      },
      {
        "personaId": "oni",
        "learnedAt": 35
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "144",
    "name": "Power Slash",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "14% HP",
    "effect": "√120 power, 80% accuracy, 25% critical rate",
    "unique": false,
    "skillCardSource": "Power",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "ose",
        "learnedAt": "Innate"
      },
      {
        "personaId": "power",
        "learnedAt": 30
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "83",
    "name": "Pulinpa",
    "element": "ail",
    "category": "Ailment",
    "target": "1 foe",
    "cost": "5 SP",
    "effect": "70% Confusion",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "sandman",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ukobach",
        "learnedAt": 4
      },
      {
        "personaId": "cu-sith",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "571",
    "name": "Rage Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Rage affliction rate x1.25",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "mothman",
        "learnedAt": 38
      },
      {
        "personaId": "mokoi",
        "learnedAt": 16
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "222",
    "name": "Rakukaja",
    "element": "sup",
    "category": "Support",
    "target": "1 ally",
    "cost": "12 SP",
    "effect": "Defense x1.33 for 3 turns",
    "unique": false,
    "skillCardSource": "Shiisaa",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "izanagi",
        "learnedAt": "Innate"
      },
      {
        "personaId": "hua-po",
        "learnedAt": "Innate"
      },
      {
        "personaId": "king-frost",
        "learnedAt": 23
      },
      {
        "personaId": "shiisaa",
        "learnedAt": 22
      },
      {
        "personaId": "fortuna",
        "learnedAt": "Innate"
      },
      {
        "personaId": "pazuzu",
        "learnedAt": "Innate"
      },
      {
        "personaId": "nozuchi",
        "learnedAt": 30
      },
      {
        "personaId": "cu-sith",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "215",
    "name": "Rakunda",
    "element": "sup",
    "category": "Support",
    "target": "1 foe",
    "cost": "12 SP",
    "effect": "Defense x0.66 for 3 turns",
    "unique": false,
    "skillCardSource": "Nata Taishi",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "izanagi",
        "learnedAt": 3
      },
      {
        "personaId": "yaksini",
        "learnedAt": "Innate"
      },
      {
        "personaId": "nata-taishi",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ara-mitama",
        "learnedAt": "Innate"
      },
      {
        "personaId": "forneus",
        "learnedAt": 7
      },
      {
        "personaId": "valkyrie",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ghoul",
        "learnedAt": 13
      },
      {
        "personaId": "apsaras",
        "learnedAt": 5
      },
      {
        "personaId": "xiezhai",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "171",
    "name": "Rampage",
    "element": "phy",
    "category": "Physical",
    "target": "All foes",
    "cost": "12% HP",
    "effect": "√40 power, 1–3 hits, 75% accuracy",
    "unique": false,
    "skillCardSource": "Matador",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "legion",
        "learnedAt": 23
      },
      {
        "personaId": "ares",
        "learnedAt": 28
      },
      {
        "personaId": "ippon-datara",
        "learnedAt": 21
      },
      {
        "personaId": "matador",
        "learnedAt": 27
      },
      {
        "personaId": "xiezhai",
        "learnedAt": 19
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "201",
    "name": "Re Patra",
    "element": "rec",
    "category": "Recovery",
    "target": "1 ally",
    "cost": "3 SP",
    "effect": "Removes Down, Dizzy",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "hua-po",
        "learnedAt": "Innate"
      },
      {
        "personaId": "nigi-mitama",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ame-no-uzume",
        "learnedAt": 21
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "209",
    "name": "Recarm",
    "element": "rec",
    "category": "Recovery",
    "target": "1 ally",
    "cost": "8 SP",
    "effect": "50% HP restore after reviving",
    "unique": false,
    "skillCardSource": "Queen Mab",
    "inheritanceMatrixElement": "rec",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "unicorn",
        "learnedAt": 33
      },
      {
        "personaId": "queen-mab",
        "learnedAt": 26
      },
      {
        "personaId": "nigi-mitama",
        "learnedAt": 25
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "almighty",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "dark",
      "ailment"
    ]
  },
  {
    "id": "240",
    "name": "Red Wall",
    "element": "sup",
    "category": "Support",
    "target": "1 ally",
    "cost": "18 SP",
    "effect": "Adds Fire resistance for 3 turns",
    "unique": false,
    "skillCardSource": "Yamata-no-Orochi",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "titania",
        "learnedAt": 27
      },
      {
        "personaId": "anzu",
        "learnedAt": 18
      },
      {
        "personaId": "slime",
        "learnedAt": 4
      },
      {
        "personaId": "yamata-no-orochi",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "537",
    "name": "Regenerate 1",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "2% HP restore each turn",
    "unique": false,
    "skillCardSource": "Sylph",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "angel",
        "learnedAt": 8
      },
      {
        "personaId": "sylph",
        "learnedAt": 12
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "538",
    "name": "Regenerate 2",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "4% HP restore each turn",
    "unique": false,
    "skillCardSource": "Titania",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "titania",
        "learnedAt": 31
      },
      {
        "personaId": "genbu",
        "learnedAt": 42
      },
      {
        "personaId": "andras",
        "learnedAt": 23
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "582",
    "name": "Resist Confuse",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Confusion susceptibility x0.5",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "queen-mab",
        "learnedAt": 30
      },
      {
        "personaId": "principality",
        "learnedAt": 23
      },
      {
        "personaId": "berith",
        "learnedAt": 20
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "495",
    "name": "Resist Dark",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Dark susceptibility x0.5",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "virtue",
        "learnedAt": 39
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "587",
    "name": "Resist Dizzy",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Dizzy susceptibility x0.5",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "orobas",
        "learnedAt": 11
      },
      {
        "personaId": "nata-taishi",
        "learnedAt": 9
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "484",
    "name": "Resist Elec",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Elec dmg taken x0.5",
    "unique": false,
    "skillCardSource": "Kumbhanda",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "omoikane",
        "learnedAt": 12
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "585",
    "name": "Resist Enervate",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Enervation susceptibility x0.5",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "nigi-mitama",
        "learnedAt": 29
      },
      {
        "personaId": "yamata-no-orochi",
        "learnedAt": 38
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "584",
    "name": "Resist Exhaust",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Exhaustion susceptibility x0.5",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "eligor",
        "learnedAt": 17
      },
      {
        "personaId": "dominion",
        "learnedAt": 41
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "583",
    "name": "Resist Fear",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Fear susceptibility x0.5",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "titan",
        "learnedAt": 19
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "476",
    "name": "Resist Fire",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Fire dmg taken x0.5",
    "unique": false,
    "skillCardSource": "Mother Harlot",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "shiisaa",
        "learnedAt": 25
      },
      {
        "personaId": "ukobach",
        "learnedAt": 6
      },
      {
        "personaId": "narcissus",
        "learnedAt": 26
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "480",
    "name": "Resist Ice",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Ice dmg taken x0.5",
    "unique": false,
    "skillCardSource": "Suzaku",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "pyro-jack",
        "learnedAt": 38
      },
      {
        "personaId": "makami",
        "learnedAt": 33
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "492",
    "name": "Resist Light",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Light susceptibility x0.5",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "kaiwan",
        "learnedAt": 27
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "588",
    "name": "Resist Mute",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Silence susceptibility x0.5",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "makami",
        "learnedAt": 31
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "472",
    "name": "Resist Physical",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Phys dmg taken x0.5",
    "unique": false,
    "skillCardSource": "Jinn",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "obariyon",
        "learnedAt": 17
      },
      {
        "personaId": "slime",
        "learnedAt": 7
      },
      {
        "personaId": "oni",
        "learnedAt": 33
      },
      {
        "personaId": "genbu",
        "learnedAt": 45
      },
      {
        "personaId": "gurr",
        "learnedAt": 27
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "581",
    "name": "Resist Poison",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Poison susceptibility x0.5",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "omoikane",
        "learnedAt": 11
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "586",
    "name": "Resist Rage",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Rage susceptibility x0.5",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "sarasvati",
        "learnedAt": 20
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "488",
    "name": "Resist Wind",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Wind dmg taken x0.5",
    "unique": false,
    "skillCardSource": "Chernobog",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "omoikane",
        "learnedAt": 9
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "160",
    "name": "Seal Bomb",
    "element": "phy",
    "category": "Physical",
    "target": "All foes",
    "cost": "14% HP",
    "effect": "√90 power, 80% accuracy, 25% Silence",
    "unique": false,
    "skillCardSource": "Mithra",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "mithra",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "550",
    "name": "Sharp Student",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Incoming crit rate x0.5",
    "unique": false,
    "skillCardSource": "Loki",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "orobas",
        "learnedAt": 12
      },
      {
        "personaId": "setanta",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ara-mitama",
        "learnedAt": 21
      },
      {
        "personaId": "archangel",
        "learnedAt": 14
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "569",
    "name": "Silence Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Silence affliction rate x1.25",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "obariyon",
        "learnedAt": 15
      },
      {
        "personaId": "shiisaa",
        "learnedAt": 24
      },
      {
        "personaId": "xiezhai",
        "learnedAt": 18
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "149",
    "name": "Single Shot",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "8% HP",
    "effect": "√85 power, 20% critical rate",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "obariyon",
        "learnedAt": 18
      },
      {
        "personaId": "berith",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "150",
    "name": "Skewer",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "5% HP",
    "effect": "√70 power, 85% accuracy, 20% critical rate",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yomotsu-shikome",
        "learnedAt": "Innate"
      },
      {
        "personaId": "forneus",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "155",
    "name": "Skull Cracker",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "9% HP",
    "effect": "√60 power, 35% Confusion",
    "unique": false,
    "skillCardSource": "Sandman",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "sandman",
        "learnedAt": 6
      },
      {
        "personaId": "titan",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "123",
    "name": "Sonic Punch",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "8% HP",
    "effect": "√75 power, 25% critical rate",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "obariyon",
        "learnedAt": "Innate"
      },
      {
        "personaId": "nata-taishi",
        "learnedAt": 7
      },
      {
        "personaId": "mokoi",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "92",
    "name": "Soul Break",
    "element": "ail",
    "category": "Ailment",
    "target": "1 foe",
    "cost": "5 SP",
    "effect": "70% Exhaustion",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "nata-taishi",
        "learnedAt": 10
      },
      {
        "personaId": "eligor",
        "learnedAt": 16
      },
      {
        "personaId": "lamia",
        "learnedAt": 30
      },
      {
        "personaId": "kusi-mitama",
        "learnedAt": "Innate"
      },
      {
        "personaId": "mokoi",
        "learnedAt": 18
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "102",
    "name": "Spirit Drain",
    "element": "alm",
    "category": "Almighty",
    "target": "1 foe",
    "cost": "3 SP",
    "effect": "30 dmg dealt, SP restore",
    "unique": false,
    "skillCardSource": "Succubus",
    "inheritanceMatrixElement": "alm",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "incubus",
        "learnedAt": 32
      },
      {
        "personaId": "kaiwan",
        "learnedAt": 29
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "100",
    "name": "Stagnant Air",
    "element": "alm",
    "category": "Almighty",
    "target": "Universal",
    "cost": "5 SP",
    "effect": "Raises ailment susceptibility for 3 turns",
    "unique": false,
    "skillCardSource": "Baal Zebul",
    "inheritanceMatrixElement": "alm",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "incubus",
        "learnedAt": 30
      },
      {
        "personaId": "pazuzu",
        "learnedAt": 39
      },
      {
        "personaId": "kaiwan",
        "learnedAt": 26
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "220",
    "name": "Sukukaja",
    "element": "sup",
    "category": "Support",
    "target": "1 ally",
    "cost": "12 SP",
    "effect": "Hit and evasion x1.33 for 3 turns",
    "unique": false,
    "skillCardSource": "Ghoul",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "high-pixie",
        "learnedAt": "Innate"
      },
      {
        "personaId": "angel",
        "learnedAt": 6
      },
      {
        "personaId": "ghoul",
        "learnedAt": 10
      },
      {
        "personaId": "sylph",
        "learnedAt": "Innate"
      },
      {
        "personaId": "lilim",
        "learnedAt": 13
      },
      {
        "personaId": "andras",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "213",
    "name": "Sukunda",
    "element": "sup",
    "category": "Support",
    "target": "1 foe",
    "cost": "12 SP",
    "effect": "Hit and evasion x0.66 for 3 turns",
    "unique": false,
    "skillCardSource": "Yomotsu-Shikome",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yomotsu-shikome",
        "learnedAt": 9
      },
      {
        "personaId": "saki-mitama",
        "learnedAt": "Innate"
      },
      {
        "personaId": "omoikane",
        "learnedAt": "Innate"
      },
      {
        "personaId": "makami",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ukobach",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "562",
    "name": "Survive Dark",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "50% chance to endure Dark instakill",
    "unique": false,
    "skillCardSource": "Gabriel",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "archangel",
        "learnedAt": 15
      },
      {
        "personaId": "principality",
        "learnedAt": 24
      },
      {
        "personaId": "power",
        "learnedAt": 32
      },
      {
        "personaId": "dominion",
        "learnedAt": 43
      },
      {
        "personaId": "kusi-mitama",
        "learnedAt": 32
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "561",
    "name": "Survive Light",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "50% chance to endure Light instakill",
    "unique": false,
    "skillCardSource": "Samael",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "legion",
        "learnedAt": 26
      },
      {
        "personaId": "ose",
        "learnedAt": 36
      },
      {
        "personaId": "kusi-mitama",
        "learnedAt": 31
      },
      {
        "personaId": "matador",
        "learnedAt": 30
      },
      {
        "personaId": "samael",
        "learnedAt": 41
      },
      {
        "personaId": "take-minakata",
        "learnedAt": 29
      },
      {
        "personaId": "pale-rider",
        "learnedAt": 39
      },
      {
        "personaId": "loa",
        "learnedAt": 42
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "126",
    "name": "Swift Strike",
    "element": "phy",
    "category": "Physical",
    "target": "All foes",
    "cost": "12% HP",
    "effect": "√65 power, 1–2 hits, 80% accuracy",
    "unique": false,
    "skillCardSource": "Yaksini",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "yaksini",
        "learnedAt": 20
      },
      {
        "personaId": "matador",
        "learnedAt": "Innate"
      },
      {
        "personaId": "gurr",
        "learnedAt": 22
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "218",
    "name": "Tarukaja",
    "element": "sup",
    "category": "Support",
    "target": "1 ally",
    "cost": "12 SP",
    "effect": "Attack x1.33 for 3 turns",
    "unique": false,
    "skillCardSource": "Obariyon",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "izanagi",
        "learnedAt": 5
      },
      {
        "personaId": "obariyon",
        "learnedAt": "Innate"
      },
      {
        "personaId": "flauros",
        "learnedAt": "Innate"
      },
      {
        "personaId": "ara-mitama",
        "learnedAt": 20
      },
      {
        "personaId": "forneus",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "211",
    "name": "Tarunda",
    "element": "sup",
    "category": "Support",
    "target": "1 foe",
    "cost": "12 SP",
    "effect": "Attack x0.66 for 3 turns",
    "unique": false,
    "skillCardSource": "Slime",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "pyro-jack",
        "learnedAt": "Innate"
      },
      {
        "personaId": "omoikane",
        "learnedAt": "Innate"
      },
      {
        "personaId": "slime",
        "learnedAt": 3
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "84",
    "name": "Tentarafoo",
    "element": "ail",
    "category": "Ailment",
    "target": "All foes",
    "cost": "12 SP",
    "effect": "40% Confusion",
    "unique": false,
    "skillCardSource": "Leanan Sidhe",
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "legion",
        "learnedAt": "Innate"
      },
      {
        "personaId": "queen-mab",
        "learnedAt": "Innate"
      },
      {
        "personaId": "power",
        "learnedAt": "Innate"
      },
      {
        "personaId": "narcissus",
        "learnedAt": "Innate"
      },
      {
        "personaId": "raja-naga",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "231",
    "name": "Tetra Break",
    "element": "sup",
    "category": "Support",
    "target": "All foes",
    "cost": "18 SP",
    "effect": "Removes Tetrakarn",
    "unique": false,
    "skillCardSource": "Sui-Ki",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "mithra",
        "learnedAt": 33
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "233",
    "name": "Tetraja",
    "element": "sup",
    "category": "Support",
    "target": "1 ally",
    "cost": "24 SP",
    "effect": "Nullifies next instakill attack",
    "unique": false,
    "skillCardSource": "Girimehkala",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "principality",
        "learnedAt": 25
      },
      {
        "personaId": "loa",
        "learnedAt": 46
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "229",
    "name": "Tetrakarn",
    "element": "sup",
    "category": "Support",
    "target": "1 ally",
    "cost": "36 SP",
    "effect": "Repels next phys attack",
    "unique": false,
    "skillCardSource": "Arahabaki",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "kaiwan",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "130",
    "name": "Torrent Shot",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "16% HP",
    "effect": "√45 power, 2–4 hits, 8% critical rate",
    "unique": false,
    "skillCardSource": "Taotie",
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "taotie",
        "learnedAt": 41
      },
      {
        "personaId": "raja-naga",
        "learnedAt": 39
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "246",
    "name": "Traesto",
    "element": "sup",
    "category": "Support",
    "target": "All allies",
    "cost": "18 SP",
    "effect": "Instant escape from dungeon",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "sandman",
        "learnedAt": 11
      },
      {
        "personaId": "kusi-mitama",
        "learnedAt": 33
      },
      {
        "personaId": "cu-sith",
        "learnedAt": 15
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "244",
    "name": "Trafuri",
    "element": "sup",
    "category": "Support",
    "target": "All allies",
    "cost": "24 SP",
    "effect": "Instant escape from battle",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "pixie",
        "learnedAt": 8
      },
      {
        "personaId": "high-pixie",
        "learnedAt": 27
      },
      {
        "personaId": "senri",
        "learnedAt": 14
      },
      {
        "personaId": "unicorn",
        "learnedAt": 32
      },
      {
        "personaId": "ame-no-uzume",
        "learnedAt": 24
      },
      {
        "personaId": "sati",
        "learnedAt": 34
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "127",
    "name": "Twin Shot",
    "element": "phy",
    "category": "Physical",
    "target": "1 foe",
    "cost": "10% HP",
    "effect": "√55 power, 2 hits, 10% critical rate",
    "unique": false,
    "skillCardSource": null,
    "inheritanceMatrixElement": "phy",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "principality",
        "learnedAt": "Innate"
      },
      {
        "personaId": "phoenix",
        "learnedAt": 22
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "almighty",
      "support"
    ],
    "nonInheritableByTypes": [
      "light",
      "dark",
      "ailment",
      "recovery"
    ]
  },
  {
    "id": "89",
    "name": "Valiant Dance",
    "element": "ail",
    "category": "Ailment",
    "target": "All foes",
    "cost": "12 SP",
    "effect": "40% Rage",
    "unique": false,
    "skillCardSource": "Mothman",
    "inheritanceMatrixElement": "ail",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "mothman",
        "learnedAt": "Innate"
      },
      {
        "personaId": "mokoi",
        "learnedAt": 15
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "wind",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "light"
    ]
  },
  {
    "id": "241",
    "name": "White Wall",
    "element": "sup",
    "category": "Support",
    "target": "1 ally",
    "cost": "18 SP",
    "effect": "Adds Ice resistance for 3 turns",
    "unique": false,
    "skillCardSource": "Cu Chulainn",
    "inheritanceMatrixElement": "sup",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "cu-sith",
        "learnedAt": 14
      }
    ],
    "inheritableByTypes": [
      "phys",
      "fire",
      "ice",
      "elec",
      "wind",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": []
  },
  {
    "id": "525",
    "name": "Wind Boost",
    "element": "pas",
    "category": "Passive",
    "target": "Self",
    "cost": "None",
    "effect": "Wind dmg dealt x1.25",
    "unique": false,
    "skillCardSource": "Fortuna",
    "inheritanceMatrixElement": null,
    "inheritanceCompatibility": "unmapped_inheritance_element",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "fortuna",
        "learnedAt": 41
      }
    ],
    "inheritableByTypes": null,
    "nonInheritableByTypes": null
  },
  {
    "id": "39",
    "name": "Zio",
    "element": "ele",
    "category": "Electric",
    "target": "1 foe",
    "cost": "4 SP",
    "effect": "√40 power",
    "unique": false,
    "skillCardSource": "Izanagi",
    "inheritanceMatrixElement": "ele",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "izanagi",
        "learnedAt": "Innate"
      },
      {
        "personaId": "pixie",
        "learnedAt": 3
      },
      {
        "personaId": "oberon",
        "learnedAt": "Innate"
      },
      {
        "personaId": "omoikane",
        "learnedAt": "Innate"
      },
      {
        "personaId": "xiezhai",
        "learnedAt": "Innate"
      },
      {
        "personaId": "lilim",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "wind"
    ]
  },
  {
    "id": "41",
    "name": "Ziodyne",
    "element": "ele",
    "category": "Electric",
    "target": "1 foe",
    "cost": "12 SP",
    "effect": "√160 power",
    "unique": false,
    "skillCardSource": "Tam Lin",
    "inheritanceMatrixElement": "ele",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "loa",
        "learnedAt": 43
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "wind"
    ]
  },
  {
    "id": "40",
    "name": "Zionga",
    "element": "ele",
    "category": "Electric",
    "target": "1 foe",
    "cost": "8 SP",
    "effect": "√100 power",
    "unique": false,
    "skillCardSource": "Unicorn",
    "inheritanceMatrixElement": "ele",
    "inheritanceCompatibility": "matrix_weighted",
    "provenance": {
      "sources": [
        "megaten-fusion-tool-p4g-skill-data"
      ],
      "verification": "single_source"
    },
    "learnedBy": [
      {
        "personaId": "high-pixie",
        "learnedAt": 24
      },
      {
        "personaId": "setanta",
        "learnedAt": "Innate"
      },
      {
        "personaId": "shiisaa",
        "learnedAt": 23
      },
      {
        "personaId": "unicorn",
        "learnedAt": "Innate"
      },
      {
        "personaId": "queen-mab",
        "learnedAt": "Innate"
      },
      {
        "personaId": "power",
        "learnedAt": 29
      },
      {
        "personaId": "dominion",
        "learnedAt": "Innate"
      },
      {
        "personaId": "mothman",
        "learnedAt": "Innate"
      },
      {
        "personaId": "kusi-mitama",
        "learnedAt": "Innate"
      },
      {
        "personaId": "neko-shogun",
        "learnedAt": "Innate"
      },
      {
        "personaId": "andras",
        "learnedAt": 24
      },
      {
        "personaId": "nozuchi",
        "learnedAt": 29
      },
      {
        "personaId": "take-minakata",
        "learnedAt": "Innate"
      }
    ],
    "inheritableByTypes": [
      "fire",
      "ice",
      "elec",
      "light",
      "dark",
      "almighty",
      "ailment",
      "recovery",
      "support"
    ],
    "nonInheritableByTypes": [
      "phys",
      "wind"
    ]
  }
];
