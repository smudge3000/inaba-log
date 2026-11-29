/* Persona 4 Golden base-level 1–40 reference slice (90 records).
 * Stats/affinities cross-referenced against ArcanaFuse's P4G list.
 * Learnsets and inheritance type transcribed from P4G-specific data and checked against ArcanaFuse profile format.
 * Availability and detailed inheritance category restrictions remain explicitly unverified where not sourced.
 * Every record is spoiler-tiered future by default; display remains behind existing reveal + identity-confirmation safeguards.
 */
const personaIndexData = [
  {
    "id": "izanagi",
    "name": "Izanagi",
    "level": 1,
    "arcana": "Fool",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      3,
      2,
      2,
      3,
      2
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Zio",
        "learnedAt": "Innate"
      },
      {
        "skill": "Cleave",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakunda",
        "learnedAt": 3
      },
      {
        "skill": "Tarukaja",
        "learnedAt": 5
      }
    ],
    "inheritanceType": "elec",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "yomotsu-shikome",
    "name": "Yomotsu-Shikome",
    "level": 7,
    "arcana": "Fool",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      2,
      7,
      7,
      8,
      4
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Poisma",
        "learnedAt": "Innate"
      },
      {
        "skill": "Skewer",
        "learnedAt": "Innate"
      },
      {
        "skill": "Evil Touch",
        "learnedAt": "Innate"
      },
      {
        "skill": "Sukunda",
        "learnedAt": 9
      },
      {
        "skill": "Mudo",
        "learnedAt": 10
      },
      {
        "skill": "Ghastly Wail",
        "learnedAt": 11
      }
    ],
    "inheritanceType": "ailment",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec"
      ],
      "weights": {
        "phy": 0,
        "fir": 50,
        "ice": 50,
        "ele": 50,
        "win": 50,
        "lig": 0,
        "dar": 150,
        "alm": 80,
        "ail": 530,
        "rec": 0,
        "sup": 100,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "obariyon",
    "name": "Obariyon",
    "level": 13,
    "arcana": "Fool",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      6,
      11,
      9,
      9
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Sonic Punch",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tarukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Muzzle Shot",
        "learnedAt": 14
      },
      {
        "skill": "Silence Boost",
        "learnedAt": 15
      },
      {
        "skill": "Resist Physical",
        "learnedAt": 17
      },
      {
        "skill": "Single Shot",
        "learnedAt": 18
      }
    ],
    "inheritanceType": "phys",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "legion",
    "name": "Legion",
    "level": 21,
    "arcana": "Fool",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      14,
      14,
      18,
      13,
      11
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "resist"
    },
    "learnset": [
      {
        "skill": "Tentarafoo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mudo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Evil Smile",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rampage",
        "learnedAt": 23
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 24
      },
      {
        "skill": "Foul Breath",
        "learnedAt": 25
      },
      {
        "skill": "Survive Light",
        "learnedAt": 26
      }
    ],
    "inheritanceType": "ailment",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec"
      ],
      "weights": {
        "phy": 0,
        "fir": 50,
        "ice": 50,
        "ele": 50,
        "win": 50,
        "lig": 0,
        "dar": 150,
        "alm": 80,
        "ail": 530,
        "rec": 0,
        "sup": 100,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "ose",
    "name": "Ose",
    "level": 31,
    "arcana": "Fool",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      28,
      12,
      20,
      25,
      15
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "null",
      "Light": "weak",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Power Slash",
        "learnedAt": "Innate"
      },
      {
        "skill": "Atom Smasher",
        "learnedAt": "Innate"
      },
      {
        "skill": "Power Charge",
        "learnedAt": "Innate"
      },
      {
        "skill": "Poison Mist",
        "learnedAt": 33
      },
      {
        "skill": "Poison Boost",
        "learnedAt": 34
      },
      {
        "skill": "Auto-Sukukaja",
        "learnedAt": 35
      },
      {
        "skill": "Survive Light",
        "learnedAt": 36
      }
    ],
    "inheritanceType": "phys",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "black-frost",
    "name": "Black Frost",
    "level": 38,
    "arcana": "Fool",
    "normalFusionEligible": false,
    "specialFusionOnly": true,
    "stats": [
      23,
      31,
      22,
      23,
      22
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "drain",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "repel"
    },
    "learnset": [
      {
        "skill": "Maragion",
        "learnedAt": "Innate"
      },
      {
        "skill": "Bufula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Ice Boost",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mind Charge",
        "learnedAt": 40
      },
      {
        "skill": "Masukunda",
        "learnedAt": 41
      },
      {
        "skill": "Fire Amp",
        "learnedAt": 42
      },
      {
        "skill": "Agidyne",
        "learnedAt": 43
      },
      {
        "skill": "Mudoon",
        "learnedAt": 44
      }
    ],
    "inheritanceType": "dark",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "specialIngredients": [
      "jack-frost",
      "pyro-jack",
      "king-frost",
      "pixie",
      "ghoul"
    ],
    "specialRecipeProvenance": {
      "sources": [
        "arcanafuse-persona-profile",
        "megaten-fusion-tool-golden-special-recipes"
      ],
      "verification": "single_source_shared_upstream_not_independent"
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 0,
        "dar": 1950,
        "alm": 100,
        "ail": 200,
        "rec": 0,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "pixie",
    "name": "Pixie",
    "level": 2,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      2,
      3,
      2,
      4,
      2
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Dia",
        "learnedAt": "Innate"
      },
      {
        "skill": "Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Zio",
        "learnedAt": 3
      },
      {
        "skill": "Me Patra",
        "learnedAt": 4
      },
      {
        "skill": "Trafuri",
        "learnedAt": 8
      }
    ],
    "inheritanceType": "recovery",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 300,
        "ice": 300,
        "ele": 300,
        "win": 300,
        "lig": 200,
        "dar": 0,
        "alm": 200,
        "ail": 50,
        "rec": 2000,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "orobas",
    "name": "Orobas",
    "level": 8,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      4,
      10,
      6,
      7,
      4
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Hysterical Slap",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 10
      },
      {
        "skill": "Resist Dizzy",
        "learnedAt": 11
      },
      {
        "skill": "Sharp Student",
        "learnedAt": 12
      }
    ],
    "inheritanceType": "fire",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ice",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 2400,
        "ice": 0,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "jack-frost",
    "name": "Jack Frost",
    "level": 16,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      10,
      14,
      12,
      11,
      8
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mabufu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Ice Break",
        "learnedAt": "Innate"
      },
      {
        "skill": "Me Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 18
      },
      {
        "skill": "Bufula",
        "learnedAt": 19
      },
      {
        "skill": "Dodge Fire",
        "learnedAt": 20
      },
      {
        "skill": "Mind Charge",
        "learnedAt": 25
      }
    ],
    "inheritanceType": "ice",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 0,
        "ice": 2400,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "hua-po",
    "name": "Hua Po",
    "level": 25,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      14,
      21,
      15,
      17,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Re Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Fire Break",
        "learnedAt": 26
      },
      {
        "skill": "Makajam",
        "learnedAt": 27
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 29
      },
      {
        "skill": "Fire Boost",
        "learnedAt": 30
      }
    ],
    "inheritanceType": "fire",
    "location": "Marukyu Striptease",
    "editorialNote": "Fire specialist with Fire nullification; vulnerable to Ice.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ice",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 2400,
        "ice": 0,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "pyro-jack",
    "name": "Pyro Jack",
    "level": 32,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      26,
      19,
      22,
      20
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "drain",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tarunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Marakukaja",
        "learnedAt": 34
      },
      {
        "skill": "Maragion",
        "learnedAt": 36
      },
      {
        "skill": "Auto-Rakukaja",
        "learnedAt": 37
      },
      {
        "skill": "Resist Ice",
        "learnedAt": 38
      }
    ],
    "inheritanceType": "fire",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ice",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 2400,
        "ice": 0,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "dis",
    "name": "Dis",
    "level": 39,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      25,
      31,
      24,
      26,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "repel",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Maragion",
        "learnedAt": "Innate"
      },
      {
        "skill": "Diarama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 41
      },
      {
        "skill": "Masukunda",
        "learnedAt": 42
      },
      {
        "skill": "Agidyne",
        "learnedAt": 43
      },
      {
        "skill": "Mind Charge",
        "learnedAt": 44
      }
    ],
    "inheritanceType": "fire",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ice",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 2400,
        "ice": 0,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "saki-mitama",
    "name": "Saki Mitama",
    "level": 11,
    "arcana": "Priestess",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      5,
      12,
      5,
      8,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Dia",
        "learnedAt": "Innate"
      },
      {
        "skill": "Bufu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Sukunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Alertness",
        "learnedAt": 13
      },
      {
        "skill": "Media",
        "learnedAt": 14
      },
      {
        "skill": "Null Rage",
        "learnedAt": 16
      }
    ],
    "inheritanceType": "recovery",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 300,
        "ice": 300,
        "ele": 300,
        "win": 300,
        "lig": 200,
        "dar": 0,
        "alm": 200,
        "ail": 50,
        "rec": 2000,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "sarasvati",
    "name": "Sarasvati",
    "level": 17,
    "arcana": "Priestess",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      9,
      16,
      10,
      13,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Media",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mabufu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Invigorate 2",
        "learnedAt": 19
      },
      {
        "skill": "Resist Rage",
        "learnedAt": 20
      },
      {
        "skill": "Dekaja",
        "learnedAt": 21
      },
      {
        "skill": "Null Wind",
        "learnedAt": 23
      }
    ],
    "inheritanceType": "recovery",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 300,
        "ice": 300,
        "ele": 300,
        "win": 300,
        "lig": 200,
        "dar": 0,
        "alm": 200,
        "ail": 50,
        "rec": 2000,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "high-pixie",
    "name": "High Pixie",
    "level": 22,
    "arcana": "Priestess",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      10,
      21,
      10,
      19,
      13
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mazio",
        "learnedAt": "Innate"
      },
      {
        "skill": "Sukukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Me Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Zionga",
        "learnedAt": 24
      },
      {
        "skill": "Invigorate 1",
        "learnedAt": 25
      },
      {
        "skill": "Dodge Fire",
        "learnedAt": 26
      },
      {
        "skill": "Trafuri",
        "learnedAt": 27
      }
    ],
    "inheritanceType": "elec",
    "location": "Marukyu Striptease",
    "editorialNote": "Magic-focused electric Persona. Nulls Electric but is weak to Ice.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "ganga",
    "name": "Ganga",
    "level": 29,
    "arcana": "Priestess",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      22,
      16,
      19,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Bufula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Diarama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mind Slice",
        "learnedAt": 31
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 32
      },
      {
        "skill": "Mediarama",
        "learnedAt": 33
      },
      {
        "skill": "Evade Fire",
        "learnedAt": 35
      }
    ],
    "inheritanceType": "ice",
    "location": "Marukyu Striptease / Void Quest",
    "editorialNote": "Magic/Luck-oriented and drains Ice; vulnerable to Fire and Dark.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "disputed",
        "notes": "ArcanaFuse profile labels the level-32 passive Panic Boost; Megami Tensei Wiki P4G skill and Persona pages use Confuse Boost for the same learned level/effect. Retain Confuse Boost as the currently cross-supported P4G English skill name and keep the alternate label visible in source notes."
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "sourceConflicts": [
      {
        "field": "learnset.level32",
        "primary": "Confuse Boost",
        "alternate": "Panic Boost",
        "sources": [
          "megatenwiki-p4g-ganga",
          "megatenwiki-p4g-confuse-boost",
          "arcanafuse-ganga-profile"
        ],
        "status": "nomenclature_disagreement"
      }
    ],
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 0,
        "ice": 2400,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "parvati",
    "name": "Parvati",
    "level": 37,
    "arcana": "Priestess",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      20,
      29,
      17,
      25,
      27
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Diarama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Nervundi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mediarama",
        "learnedAt": 39
      },
      {
        "skill": "Marakukaja",
        "learnedAt": 40
      },
      {
        "skill": "Dodge Elec",
        "learnedAt": 41
      },
      {
        "skill": "Divine Grace",
        "learnedAt": 43
      }
    ],
    "inheritanceType": "recovery",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 300,
        "ice": 300,
        "ele": 300,
        "win": 300,
        "lig": 200,
        "dar": 0,
        "alm": 200,
        "ail": 50,
        "rec": 2000,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "senri",
    "name": "Senri",
    "level": 9,
    "arcana": "Empress",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      7,
      7,
      4,
      11,
      5
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Dia",
        "learnedAt": "Innate"
      },
      {
        "skill": "Makajam",
        "learnedAt": "Innate"
      },
      {
        "skill": "Agi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekunda",
        "learnedAt": 10
      },
      {
        "skill": "Media",
        "learnedAt": 11
      },
      {
        "skill": "Trafuri",
        "learnedAt": 14
      }
    ],
    "inheritanceType": "recovery",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 300,
        "ice": 300,
        "ele": 300,
        "win": 300,
        "lig": 200,
        "dar": 0,
        "alm": 200,
        "ail": 50,
        "rec": 2000,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "yaksini",
    "name": "Yaksini",
    "level": 18,
    "arcana": "Empress",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      13,
      16,
      10,
      12,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mabufu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Arm Chopper",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Swift Strike",
        "learnedAt": 20
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 21
      },
      {
        "skill": "Bufula",
        "learnedAt": 22
      },
      {
        "skill": "Auto-Tarukaja",
        "learnedAt": 23
      }
    ],
    "inheritanceType": "ice",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 0,
        "ice": 2400,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "titania",
    "name": "Titania",
    "level": 26,
    "arcana": "Empress",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      12,
      23,
      15,
      19,
      16
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Diarama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Magaru",
        "learnedAt": "Innate"
      },
      {
        "skill": "Red Wall",
        "learnedAt": 27
      },
      {
        "skill": "Garula",
        "learnedAt": 29
      },
      {
        "skill": "Regenerate 2",
        "learnedAt": 31
      },
      {
        "skill": "Mind Charge",
        "learnedAt": 32
      }
    ],
    "inheritanceType": "ice",
    "location": "Marukyu Striptease / Void Quest",
    "editorialNote": "Magic-focused with Ice nullification; Fire weakness.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 0,
        "ice": 2400,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "gorgon",
    "name": "Gorgon",
    "level": 34,
    "arcana": "Empress",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      20,
      21,
      25,
      24,
      19
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bufula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Me Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Crazy Chain",
        "learnedAt": 35
      },
      {
        "skill": "Null Confuse",
        "learnedAt": 36
      },
      {
        "skill": "Mabufula",
        "learnedAt": 38
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 39
      }
    ],
    "inheritanceType": "ice",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 0,
        "ice": 2400,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "oberon",
    "name": "Oberon",
    "level": 12,
    "arcana": "Emperor",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      10,
      12,
      8,
      8,
      5
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Zio",
        "learnedAt": "Innate"
      },
      {
        "skill": "Arm Chopper",
        "learnedAt": "Innate"
      },
      {
        "skill": "Makajam",
        "learnedAt": 13
      },
      {
        "skill": "Media",
        "learnedAt": 14
      },
      {
        "skill": "Elec Boost",
        "learnedAt": 15
      },
      {
        "skill": "Mazio",
        "learnedAt": 16
      },
      {
        "skill": "Dodge Wind",
        "learnedAt": 17
      }
    ],
    "inheritanceType": "elec",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "king-frost",
    "name": "King Frost",
    "level": 22,
    "arcana": "Emperor",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      20,
      17,
      13,
      12
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bufula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mabufu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Ice Break",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": 23
      },
      {
        "skill": "Dodge Fire",
        "learnedAt": 24
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 26
      },
      {
        "skill": "Null Fire",
        "learnedAt": 27
      },
      {
        "skill": "Anima Freeze",
        "learnedAt": 28
      }
    ],
    "inheritanceType": "ice",
    "location": "Marukyu Striptease",
    "editorialNote": "Ice specialist with Ice drain; Fire weakness needs coverage.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 0,
        "ice": 2400,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "setanta",
    "name": "Setanta",
    "level": 34,
    "arcana": "Emperor",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      23,
      21,
      25,
      24,
      16
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Fatal End",
        "learnedAt": "Innate"
      },
      {
        "skill": "Zionga",
        "learnedAt": "Innate"
      },
      {
        "skill": "Sharp Student",
        "learnedAt": "Innate"
      },
      {
        "skill": "Counterstrike",
        "learnedAt": 36
      },
      {
        "skill": "Power Charge",
        "learnedAt": 38
      },
      {
        "skill": "Auto-Maraku",
        "learnedAt": 39
      },
      {
        "skill": "Null Fire",
        "learnedAt": 40
      }
    ],
    "inheritanceType": "elec",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "omoikane",
    "name": "Omoikane",
    "level": 7,
    "arcana": "Hierophant",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      5,
      8,
      5,
      4,
      6
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Zio",
        "learnedAt": "Innate"
      },
      {
        "skill": "Sukunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tarunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Poison Mist",
        "learnedAt": 8
      },
      {
        "skill": "Resist Wind",
        "learnedAt": 9
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 10
      },
      {
        "skill": "Resist Poison",
        "learnedAt": 11
      },
      {
        "skill": "Resist Elec",
        "learnedAt": 12
      }
    ],
    "inheritanceType": "elec",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "anzu",
    "name": "Anzu",
    "level": 15,
    "arcana": "Hierophant",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      9,
      11,
      10,
      13,
      9
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Balzac",
        "learnedAt": "Innate"
      },
      {
        "skill": "Alertness",
        "learnedAt": "Innate"
      },
      {
        "skill": "Magaru",
        "learnedAt": 17
      },
      {
        "skill": "Red Wall",
        "learnedAt": 18
      },
      {
        "skill": "Mahama",
        "learnedAt": 19
      },
      {
        "skill": "Auto-Sukukaja",
        "learnedAt": 20
      }
    ],
    "inheritanceType": "wind",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ele",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 0,
        "win": 2400,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "shiisaa",
    "name": "Shiisaa",
    "level": 21,
    "arcana": "Hierophant",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      18,
      18,
      9,
      14,
      11
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "resist",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Mazio",
        "learnedAt": "Innate"
      },
      {
        "skill": "Balzac",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": 22
      },
      {
        "skill": "Zionga",
        "learnedAt": 23
      },
      {
        "skill": "Silence Boost",
        "learnedAt": 24
      },
      {
        "skill": "Resist Fire",
        "learnedAt": 25
      },
      {
        "skill": "Null Rage",
        "learnedAt": 26
      }
    ],
    "inheritanceType": "elec",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "unicorn",
    "name": "Unicorn",
    "level": 29,
    "arcana": "Hierophant",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      22,
      19,
      22,
      14
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Zionga",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mahama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Nervundi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekunda",
        "learnedAt": 31
      },
      {
        "skill": "Trafuri",
        "learnedAt": 32
      },
      {
        "skill": "Recarm",
        "learnedAt": 33
      },
      {
        "skill": "Mazionga",
        "learnedAt": 34
      }
    ],
    "inheritanceType": "elec",
    "location": "Marukyu Striptease / Void Quest",
    "editorialNote": "Magic/Agility profile; nulls Ice but is weak to Wind and Dark.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "flauros",
    "name": "Flauros",
    "level": 36,
    "arcana": "Hierophant",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      30,
      20,
      24,
      20,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Fatal End",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tarukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Agilao",
        "learnedAt": "Innate"
      },
      {
        "skill": "Herculean Strike",
        "learnedAt": 38
      },
      {
        "skill": "Apt Pupil",
        "learnedAt": 39
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 40
      },
      {
        "skill": "Crazy Chain",
        "learnedAt": 41
      }
    ],
    "inheritanceType": "phys",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "queen-mab",
    "name": "Queen Mab",
    "level": 25,
    "arcana": "Lovers",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      19,
      15,
      17,
      14
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Zionga",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tentarafoo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Recarm",
        "learnedAt": 26
      },
      {
        "skill": "Dodge Wind",
        "learnedAt": 27
      },
      {
        "skill": "Mazionga",
        "learnedAt": 29
      },
      {
        "skill": "Resist Confuse",
        "learnedAt": 30
      }
    ],
    "inheritanceType": "elec",
    "location": "Marukyu Striptease",
    "editorialNote": "Nulls Electric and is weak to Wind; check her actual skill progression before investing.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "undine",
    "name": "Undine",
    "level": 33,
    "arcana": "Lovers",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      21,
      27,
      13,
      26,
      19
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Diarama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Bufula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Posumudi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mabufula",
        "learnedAt": 34
      },
      {
        "skill": "Mediarama",
        "learnedAt": 36
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 37
      }
    ],
    "inheritanceType": "recovery",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 300,
        "ice": 300,
        "ele": 300,
        "win": 300,
        "lig": 200,
        "dar": 0,
        "alm": 200,
        "ail": 50,
        "rec": 2000,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "slime",
    "name": "Slime",
    "level": 2,
    "arcana": "Chariot",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      3,
      2,
      3,
      2,
      3
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bash",
        "learnedAt": "Innate"
      },
      {
        "skill": "Evil Touch",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tarunda",
        "learnedAt": 3
      },
      {
        "skill": "Red Wall",
        "learnedAt": 4
      },
      {
        "skill": "Fear Boost",
        "learnedAt": 5
      },
      {
        "skill": "Resist Physical",
        "learnedAt": 7
      }
    ],
    "inheritanceType": "phys",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "nata-taishi",
    "name": "Nata Taishi",
    "level": 6,
    "arcana": "Chariot",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      6,
      2,
      6,
      7,
      4
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bash",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Sonic Punch",
        "learnedAt": 7
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 8
      },
      {
        "skill": "Resist Dizzy",
        "learnedAt": 9
      },
      {
        "skill": "Soul Break",
        "learnedAt": 10
      }
    ],
    "inheritanceType": "phys",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "eligor",
    "name": "Eligor",
    "level": 12,
    "arcana": "Chariot",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      6,
      13,
      8,
      5
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Poison Skewer",
        "learnedAt": "Innate"
      },
      {
        "skill": "Agi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Maragi",
        "learnedAt": 13
      },
      {
        "skill": "Arm Chopper",
        "learnedAt": 14
      },
      {
        "skill": "Fire Boost",
        "learnedAt": 15
      },
      {
        "skill": "Soul Break",
        "learnedAt": 16
      },
      {
        "skill": "Resist Exhaust",
        "learnedAt": 17
      }
    ],
    "inheritanceType": "phys",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "ara-mitama",
    "name": "Ara Mitama",
    "level": 18,
    "arcana": "Chariot",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      11,
      11,
      11,
      11
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Assault Dive",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tarukaja",
        "learnedAt": 20
      },
      {
        "skill": "Sharp Student",
        "learnedAt": 21
      },
      {
        "skill": "Blue Wall",
        "learnedAt": 22
      },
      {
        "skill": "Dodge Elec",
        "learnedAt": 23
      }
    ],
    "inheritanceType": "phys",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "ares",
    "name": "Ares",
    "level": 25,
    "arcana": "Chariot",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      18,
      15,
      20,
      15,
      14
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "null",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Gale Slash",
        "learnedAt": "Innate"
      },
      {
        "skill": "Counter",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dodge Wind",
        "learnedAt": 27
      },
      {
        "skill": "Rampage",
        "learnedAt": 28
      },
      {
        "skill": "Dekaja",
        "learnedAt": 29
      },
      {
        "skill": "Power Charge",
        "learnedAt": 30
      }
    ],
    "inheritanceType": "phys",
    "location": "Marukyu Striptease",
    "editorialNote": "Physical-resistant and nulls Light; weak to Wind.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "angel",
    "name": "Angel",
    "level": 4,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      4,
      5,
      2,
      5,
      3
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "resist",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Garu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Hama",
        "learnedAt": 5
      },
      {
        "skill": "Sukukaja",
        "learnedAt": 6
      },
      {
        "skill": "Regenerate 1",
        "learnedAt": 8
      },
      {
        "skill": "Hama Boost",
        "learnedAt": 9
      }
    ],
    "inheritanceType": "wind",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ele",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 0,
        "win": 2400,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "archangel",
    "name": "Archangel",
    "level": 11,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      8,
      9,
      7,
      7,
      9
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "null",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Hama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Double Fangs",
        "learnedAt": "Innate"
      },
      {
        "skill": "Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Media",
        "learnedAt": 12
      },
      {
        "skill": "Muzzle Shot",
        "learnedAt": 13
      },
      {
        "skill": "Sharp Student",
        "learnedAt": 14
      },
      {
        "skill": "Survive Dark",
        "learnedAt": 15
      }
    ],
    "inheritanceType": "light",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 1950,
        "dar": 0,
        "alm": 200,
        "ail": 0,
        "rec": 700,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "principality",
    "name": "Principality",
    "level": 19,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      15,
      10,
      18,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "null",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Hama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Twin Shot",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mahama",
        "learnedAt": 21
      },
      {
        "skill": "Media",
        "learnedAt": 22
      },
      {
        "skill": "Resist Confuse",
        "learnedAt": 23
      },
      {
        "skill": "Survive Dark",
        "learnedAt": 24
      },
      {
        "skill": "Tetraja",
        "learnedAt": 25
      }
    ],
    "inheritanceType": "light",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 1950,
        "dar": 0,
        "alm": 200,
        "ail": 0,
        "rec": 700,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "power",
    "name": "Power",
    "level": 27,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      21,
      20,
      11,
      17,
      19
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Hama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tentarafoo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mahama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Zionga",
        "learnedAt": 29
      },
      {
        "skill": "Power Slash",
        "learnedAt": 30
      },
      {
        "skill": "Hama Boost",
        "learnedAt": 31
      },
      {
        "skill": "Survive Dark",
        "learnedAt": 32
      },
      {
        "skill": "Null Confuse",
        "learnedAt": 33
      }
    ],
    "inheritanceType": "light",
    "location": "Marukyu Striptease / Void Quest",
    "editorialNote": "Strong mixed offense but has two weaknesses; nulls Wind.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 1950,
        "dar": 0,
        "alm": 200,
        "ail": 0,
        "rec": 700,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "virtue",
    "name": "Virtue",
    "level": 33,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      22,
      29,
      21,
      19,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "null",
      "Wind": "normal",
      "Light": "null",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Mahama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Garula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Posumudi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Fatal End",
        "learnedAt": 35
      },
      {
        "skill": "Blue Wall",
        "learnedAt": 37
      },
      {
        "skill": "Hama Boost",
        "learnedAt": 38
      },
      {
        "skill": "Resist Dark",
        "learnedAt": 39
      }
    ],
    "inheritanceType": "light",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 1950,
        "dar": 0,
        "alm": 200,
        "ail": 0,
        "rec": 700,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "dominion",
    "name": "Dominion",
    "level": 38,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      22,
      32,
      25,
      24,
      18
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "repel",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Hamaon",
        "learnedAt": "Innate"
      },
      {
        "skill": "Zionga",
        "learnedAt": "Innate"
      },
      {
        "skill": "Hama Boost",
        "learnedAt": 40
      },
      {
        "skill": "Resist Exhaust",
        "learnedAt": 41
      },
      {
        "skill": "Mazionga",
        "learnedAt": 42
      },
      {
        "skill": "Survive Dark",
        "learnedAt": 43
      },
      {
        "skill": "Null Dark",
        "learnedAt": 44
      }
    ],
    "inheritanceType": "light",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 1950,
        "dar": 0,
        "alm": 200,
        "ail": 0,
        "rec": 700,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "forneus",
    "name": "Forneus",
    "level": 6,
    "arcana": "Hermit",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      4,
      5,
      7,
      6,
      3
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Bufu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Skewer",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tarukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakunda",
        "learnedAt": 7
      },
      {
        "skill": "Poisma",
        "learnedAt": 8
      },
      {
        "skill": "Dodge Elec",
        "learnedAt": 10
      }
    ],
    "inheritanceType": "ice",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 0,
        "ice": 2400,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "ippon-datara",
    "name": "Ippon-Datara",
    "level": 17,
    "arcana": "Hermit",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      15,
      6,
      14,
      13,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Mudo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Maragi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mamudo",
        "learnedAt": 19
      },
      {
        "skill": "Agilao",
        "learnedAt": 20
      },
      {
        "skill": "Rampage",
        "learnedAt": 21
      },
      {
        "skill": "Mudo Boost",
        "learnedAt": 22
      }
    ],
    "inheritanceType": "dark",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 0,
        "dar": 1950,
        "alm": 100,
        "ail": 200,
        "rec": 0,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "lamia",
    "name": "Lamia",
    "level": 26,
    "arcana": "Hermit",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      23,
      12,
      20,
      14
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Poison Mist",
        "learnedAt": "Innate"
      },
      {
        "skill": "Agilao",
        "learnedAt": "Innate"
      },
      {
        "skill": "Nervundi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Poison Boost",
        "learnedAt": 28
      },
      {
        "skill": "Null Poison",
        "learnedAt": 29
      },
      {
        "skill": "Soul Break",
        "learnedAt": 30
      },
      {
        "skill": "Maragion",
        "learnedAt": 32
      }
    ],
    "inheritanceType": "ailment",
    "location": "Marukyu Striptease / Void Quest",
    "editorialNote": "Magic-focused; resists Fire and Electric, nulls Dark.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec"
      ],
      "weights": {
        "phy": 0,
        "fir": 50,
        "ice": 50,
        "ele": 50,
        "win": 50,
        "lig": 0,
        "dar": 150,
        "alm": 80,
        "ail": 530,
        "rec": 0,
        "sup": 100,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "mothman",
    "name": "Mothman",
    "level": 33,
    "arcana": "Hermit",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      20,
      23,
      17,
      28,
      18
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "weak",
      "Electric": "repel",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Zionga",
        "learnedAt": "Innate"
      },
      {
        "skill": "Valiant Dance",
        "learnedAt": "Innate"
      },
      {
        "skill": "Foul Breath",
        "learnedAt": 35
      },
      {
        "skill": "Elec Break",
        "learnedAt": 36
      },
      {
        "skill": "Mazionga",
        "learnedAt": 37
      },
      {
        "skill": "Rage Boost",
        "learnedAt": 38
      }
    ],
    "inheritanceType": "elec",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "fortuna",
    "name": "Fortuna",
    "level": 35,
    "arcana": "Fortune",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      19,
      23,
      22,
      26,
      22
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dodge Elec",
        "learnedAt": 37
      },
      {
        "skill": "Magarula",
        "learnedAt": 38
      },
      {
        "skill": "Auto-Sukukaja",
        "learnedAt": 40
      },
      {
        "skill": "Wind Boost",
        "learnedAt": 41
      }
    ],
    "inheritanceType": "wind",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ele",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 0,
        "win": 2400,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "sandman",
    "name": "Sandman",
    "level": 5,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      4,
      5,
      6,
      4,
      3
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Pulinpa",
        "learnedAt": "Innate"
      },
      {
        "skill": "Skull Cracker",
        "learnedAt": 6
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 7
      },
      {
        "skill": "Dekaja",
        "learnedAt": 8
      },
      {
        "skill": "Traesto",
        "learnedAt": 11
      }
    ],
    "inheritanceType": "wind",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ele",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 0,
        "win": 2400,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "valkyrie",
    "name": "Valkyrie",
    "level": 8,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      7,
      6,
      6,
      7,
      5
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bufu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Cleave",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Media",
        "learnedAt": 10
      },
      {
        "skill": "Arm Chopper",
        "learnedAt": 11
      },
      {
        "skill": "Mabufu",
        "learnedAt": 12
      }
    ],
    "inheritanceType": "ice",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 0,
        "ice": 2400,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "titan",
    "name": "Titan",
    "level": 14,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      12,
      10,
      10,
      6
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mazio",
        "learnedAt": "Innate"
      },
      {
        "skill": "Skull Cracker",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 16
      },
      {
        "skill": "Kill Rush",
        "learnedAt": 18
      },
      {
        "skill": "Resist Fear",
        "learnedAt": 19
      }
    ],
    "inheritanceType": "elec",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "rakshasa",
    "name": "Rakshasa",
    "level": 23,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      19,
      12,
      18,
      14,
      13
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Kill Rush",
        "learnedAt": "Innate"
      },
      {
        "skill": "Brain Shake",
        "learnedAt": "Innate"
      },
      {
        "skill": "Counter",
        "learnedAt": "Innate"
      },
      {
        "skill": "Gale Slash",
        "learnedAt": 25
      },
      {
        "skill": "Auto-Tarukaja",
        "learnedAt": 26
      },
      {
        "skill": "Dodge Physical",
        "learnedAt": 27
      },
      {
        "skill": "Power Charge",
        "learnedAt": 28
      }
    ],
    "inheritanceType": "phys",
    "location": "Marukyu Striptease",
    "editorialNote": "Physical-leaning build. Its Ice weakness is the main defensive concern.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "kusi-mitama",
    "name": "Kusi Mitama",
    "level": 28,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      18,
      21,
      12,
      19,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Zionga",
        "learnedAt": "Innate"
      },
      {
        "skill": "Soul Break",
        "learnedAt": "Innate"
      },
      {
        "skill": "Survive Light",
        "learnedAt": 31
      },
      {
        "skill": "Survive Dark",
        "learnedAt": 32
      },
      {
        "skill": "Traesto",
        "learnedAt": 33
      },
      {
        "skill": "Exhaust Boost",
        "learnedAt": 34
      }
    ],
    "inheritanceType": "wind",
    "location": "Marukyu Striptease / Void Quest",
    "editorialNote": "Balanced Magic/Luck; nulls Light and is weak to Wind.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ele",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 0,
        "win": 2400,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "oni",
    "name": "Oni",
    "level": 30,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      25,
      12,
      26,
      18,
      16
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Fatal End",
        "learnedAt": "Innate"
      },
      {
        "skill": "Counter",
        "learnedAt": "Innate"
      },
      {
        "skill": "Cruel Attack",
        "learnedAt": "Innate"
      },
      {
        "skill": "Atom Smasher",
        "learnedAt": 32
      },
      {
        "skill": "Resist Physical",
        "learnedAt": 33
      },
      {
        "skill": "Endure",
        "learnedAt": 34
      },
      {
        "skill": "Power Charge",
        "learnedAt": 35
      }
    ],
    "inheritanceType": "phys",
    "location": "Marukyu Striptease / Void Quest",
    "editorialNote": "Durable physical specialist; resists Physical and nulls Fire.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "berith",
    "name": "Berith",
    "level": 15,
    "arcana": "Hanged",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      12,
      10,
      9,
      12,
      9
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Single Shot",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mudo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Maragi",
        "learnedAt": 16
      },
      {
        "skill": "Mudo Boost",
        "learnedAt": 17
      },
      {
        "skill": "Green Wall",
        "learnedAt": 18
      },
      {
        "skill": "Brain Shake",
        "learnedAt": 19
      },
      {
        "skill": "Resist Confuse",
        "learnedAt": 20
      }
    ],
    "inheritanceType": "phys",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "yomotsu-ikusa",
    "name": "Yomotsu-Ikusa",
    "level": 22,
    "arcana": "Hanged",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      16,
      18,
      12,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Cell Breaker",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mabufu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Enervate Boost",
        "learnedAt": 24
      },
      {
        "skill": "Foul Breath",
        "learnedAt": 25
      },
      {
        "skill": "Poison Mist",
        "learnedAt": 26
      },
      {
        "skill": "Poison Boost",
        "learnedAt": 27
      }
    ],
    "inheritanceType": "ailment",
    "location": "Marukyu Striptease",
    "editorialNote": "Some indexes shorten the name to Ikusa; preserve the Golden compendium name.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec"
      ],
      "weights": {
        "phy": 0,
        "fir": 50,
        "ice": 50,
        "ele": 50,
        "win": 50,
        "lig": 0,
        "dar": 150,
        "alm": 80,
        "ail": 530,
        "rec": 0,
        "sup": 100,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "makami",
    "name": "Makami",
    "level": 27,
    "arcana": "Hanged",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      21,
      13,
      22,
      16
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate"
      },
      {
        "skill": "Sukunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Auto-Sukukaja",
        "learnedAt": 29
      },
      {
        "skill": "Diarama",
        "learnedAt": 30
      },
      {
        "skill": "Resist Mute",
        "learnedAt": 31
      },
      {
        "skill": "Dodge Physical",
        "learnedAt": 32
      },
      {
        "skill": "Resist Ice",
        "learnedAt": 33
      }
    ],
    "inheritanceType": "fire",
    "location": "Marukyu Striptease / Void Quest",
    "editorialNote": "Fast magic profile with Fire and Dark nullification; multiple elemental/status vulnerabilities.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ice",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 2400,
        "ice": 0,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "orthrus",
    "name": "Orthrus",
    "level": 39,
    "arcana": "Hanged",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      34,
      21,
      28,
      23,
      18
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate"
      },
      {
        "skill": "Black Spot",
        "learnedAt": "Innate"
      },
      {
        "skill": "Marakukaja",
        "learnedAt": 41
      },
      {
        "skill": "Fire Boost",
        "learnedAt": 42
      },
      {
        "skill": "Maragion",
        "learnedAt": 44
      },
      {
        "skill": "Null Ice",
        "learnedAt": 45
      }
    ],
    "inheritanceType": "fire",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ice",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 2400,
        "ice": 0,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "ghoul",
    "name": "Ghoul",
    "level": 9,
    "arcana": "Death",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      8,
      7,
      9,
      5,
      5
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bash",
        "learnedAt": "Innate"
      },
      {
        "skill": "Poisma",
        "learnedAt": "Innate"
      },
      {
        "skill": "Sukukaja",
        "learnedAt": 10
      },
      {
        "skill": "Enervation",
        "learnedAt": 11
      },
      {
        "skill": "Poison Skewer",
        "learnedAt": 12
      },
      {
        "skill": "Rakunda",
        "learnedAt": 13
      },
      {
        "skill": "Poison Boost",
        "learnedAt": 14
      }
    ],
    "inheritanceType": "ailment",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec"
      ],
      "weights": {
        "phy": 0,
        "fir": 50,
        "ice": 50,
        "ele": 50,
        "win": 50,
        "lig": 0,
        "dar": 150,
        "alm": 80,
        "ail": 530,
        "rec": 0,
        "sup": 100,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "mokoi",
    "name": "Mokoi",
    "level": 14,
    "arcana": "Death",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      13,
      7,
      9,
      11,
      9
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Sonic Punch",
        "learnedAt": "Innate"
      },
      {
        "skill": "Hysterical Slap",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Valiant Dance",
        "learnedAt": 15
      },
      {
        "skill": "Rage Boost",
        "learnedAt": 16
      },
      {
        "skill": "Soul Break",
        "learnedAt": 18
      },
      {
        "skill": "Exhaust Boost",
        "learnedAt": 19
      }
    ],
    "inheritanceType": "support",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [],
      "weights": {
        "phy": 250,
        "fir": 200,
        "ice": 200,
        "ele": 200,
        "win": 200,
        "lig": 200,
        "dar": 80,
        "alm": 100,
        "ail": 80,
        "rec": 530,
        "sup": 2000,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "matador",
    "name": "Matador",
    "level": 24,
    "arcana": "Death",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      10,
      16,
      25,
      11
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "repel"
    },
    "learnset": [
      {
        "skill": "Mamudo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Swift Strike",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mudo Boost",
        "learnedAt": 26
      },
      {
        "skill": "Rampage",
        "learnedAt": 27
      },
      {
        "skill": "Auto-Sukukaja",
        "learnedAt": 29
      },
      {
        "skill": "Survive Light",
        "learnedAt": 30
      }
    ],
    "inheritanceType": "phys",
    "location": "Marukyu Striptease",
    "editorialNote": "Fast physical-leaning Persona; repels Dark and is weak to Fire.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "samael",
    "name": "Samael",
    "level": 36,
    "arcana": "Death",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      24,
      29,
      25,
      19,
      18
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Mudoon",
        "learnedAt": "Innate"
      },
      {
        "skill": "Matarunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Poison Mist",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekunda",
        "learnedAt": 38
      },
      {
        "skill": "Megido",
        "learnedAt": 39
      },
      {
        "skill": "Mudo Boost",
        "learnedAt": 40
      },
      {
        "skill": "Survive Light",
        "learnedAt": 41
      }
    ],
    "inheritanceType": "dark",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 0,
        "dar": 1950,
        "alm": 100,
        "ail": 200,
        "rec": 0,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "apsaras",
    "name": "Apsaras",
    "level": 4,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      3,
      5,
      3,
      5,
      3
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dia",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakunda",
        "learnedAt": 5
      },
      {
        "skill": "Me Patra",
        "learnedAt": 6
      },
      {
        "skill": "Bufu",
        "learnedAt": 7
      }
    ],
    "inheritanceType": "recovery",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 300,
        "ice": 300,
        "ele": 300,
        "win": 300,
        "lig": 200,
        "dar": 0,
        "alm": 200,
        "ail": 50,
        "rec": 2000,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "sylph",
    "name": "Sylph",
    "level": 11,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      8,
      10,
      5,
      10,
      7
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Sukukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Me Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Regenerate 1",
        "learnedAt": 12
      },
      {
        "skill": "Media",
        "learnedAt": 13
      },
      {
        "skill": "Magaru",
        "learnedAt": 14
      }
    ],
    "inheritanceType": "wind",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ele",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 0,
        "win": 2400,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "xiezhai",
    "name": "Xiezhai",
    "level": 16,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      14,
      12,
      9,
      13,
      7
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Zio",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mazio",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Makajam",
        "learnedAt": 17
      },
      {
        "skill": "Silence Boost",
        "learnedAt": 18
      },
      {
        "skill": "Rampage",
        "learnedAt": 19
      },
      {
        "skill": "Elec Boost",
        "learnedAt": 21
      }
    ],
    "inheritanceType": "elec",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "nigi-mitama",
    "name": "Nigi Mitama",
    "level": 23,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      15,
      16,
      14,
      15,
      16
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Diarama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Me Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Re Patra",
        "learnedAt": "Innate"
      },
      {
        "skill": "Recarm",
        "learnedAt": 25
      },
      {
        "skill": "Invigorate 2",
        "learnedAt": 26
      },
      {
        "skill": "Garula",
        "learnedAt": 28
      },
      {
        "skill": "Resist Enervate",
        "learnedAt": 29
      }
    ],
    "inheritanceType": "recovery",
    "location": "Marukyu Striptease",
    "editorialNote": "Balanced support-leaning stat line; nulls Wind and is weak to Electric.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 300,
        "ice": 300,
        "ele": 300,
        "win": 300,
        "lig": 200,
        "dar": 0,
        "alm": 200,
        "ail": 50,
        "rec": 2000,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "mithra",
    "name": "Mithra",
    "level": 31,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      22,
      26,
      21,
      16,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "null",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mahama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Seal Bomb",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tetra Break",
        "learnedAt": 33
      },
      {
        "skill": "Hamaon",
        "learnedAt": 34
      },
      {
        "skill": "Dodge Elec",
        "learnedAt": 35
      },
      {
        "skill": "Hama Boost",
        "learnedAt": 36
      },
      {
        "skill": "Null Mute",
        "learnedAt": 37
      }
    ],
    "inheritanceType": "light",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 1950,
        "dar": 0,
        "alm": 200,
        "ail": 0,
        "rec": 700,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "genbu",
    "name": "Genbu",
    "level": 40,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      28,
      27,
      39,
      12,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mabufula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Marakukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Regenerate 2",
        "learnedAt": 42
      },
      {
        "skill": "Makara Break",
        "learnedAt": 43
      },
      {
        "skill": "Blue Wall",
        "learnedAt": 44
      },
      {
        "skill": "Resist Physical",
        "learnedAt": 45
      },
      {
        "skill": "Evade Elec",
        "learnedAt": 46
      }
    ],
    "inheritanceType": "ice",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 0,
        "ice": 2400,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "ukobach",
    "name": "Ukobach",
    "level": 3,
    "arcana": "Devil",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      3,
      4,
      3,
      4,
      2
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Sukunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Pulinpa",
        "learnedAt": 4
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 5
      },
      {
        "skill": "Resist Fire",
        "learnedAt": 6
      },
      {
        "skill": "Fire Break",
        "learnedAt": 7
      }
    ],
    "inheritanceType": "fire",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ice",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 2400,
        "ice": 0,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "lilim",
    "name": "Lilim",
    "level": 10,
    "arcana": "Devil",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      4,
      11,
      5,
      9,
      8
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "resist"
    },
    "learnset": [
      {
        "skill": "Zio",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mudo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Enervation",
        "learnedAt": "Innate"
      },
      {
        "skill": "Enervate Boost",
        "learnedAt": 12
      },
      {
        "skill": "Sukukaja",
        "learnedAt": 13
      },
      {
        "skill": "Mamudo",
        "learnedAt": 15
      }
    ],
    "inheritanceType": "dark",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 0,
        "dar": 1950,
        "alm": 100,
        "ail": 200,
        "rec": 0,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "vetala",
    "name": "Vetala",
    "level": 19,
    "arcana": "Devil",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      10,
      14,
      12,
      11
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "resist"
    },
    "learnset": [
      {
        "skill": "Foolish Whisper",
        "learnedAt": "Innate"
      },
      {
        "skill": "Evil Touch",
        "learnedAt": "Innate"
      },
      {
        "skill": "Life Drain",
        "learnedAt": 20
      },
      {
        "skill": "Foul Breath",
        "learnedAt": 21
      },
      {
        "skill": "Brain Shake",
        "learnedAt": 22
      },
      {
        "skill": "Ghastly Wail",
        "learnedAt": 23
      },
      {
        "skill": "Fear Boost",
        "learnedAt": 24
      }
    ],
    "inheritanceType": "ailment",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec"
      ],
      "weights": {
        "phy": 0,
        "fir": 50,
        "ice": 50,
        "ele": 50,
        "win": 50,
        "lig": 0,
        "dar": 150,
        "alm": 80,
        "ail": 530,
        "rec": 0,
        "sup": 100,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "incubus",
    "name": "Incubus",
    "level": 28,
    "arcana": "Devil",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      22,
      16,
      19,
      17
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate"
      },
      {
        "skill": "Evil Smile",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mind Slice",
        "learnedAt": "Innate"
      },
      {
        "skill": "Stagnant Air",
        "learnedAt": 30
      },
      {
        "skill": "Spirit Drain",
        "learnedAt": 32
      },
      {
        "skill": "Ghastly Wail",
        "learnedAt": 33
      }
    ],
    "inheritanceType": "ailment",
    "location": "Marukyu Striptease / Void Quest",
    "editorialNote": "Nulls Fire and Dark; weak to Wind.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec"
      ],
      "weights": {
        "phy": 0,
        "fir": 50,
        "ice": 50,
        "ele": 50,
        "win": 50,
        "lig": 0,
        "dar": 150,
        "alm": 80,
        "ail": 530,
        "rec": 0,
        "sup": 100,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "pazuzu",
    "name": "Pazuzu",
    "level": 37,
    "arcana": "Devil",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      27,
      15,
      28,
      29,
      19
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "repel",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mudoon",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Bufula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Stagnant Air",
        "learnedAt": 39
      },
      {
        "skill": "Ailment Boost",
        "learnedAt": 40
      },
      {
        "skill": "Navas Nebula",
        "learnedAt": 41
      },
      {
        "skill": "Cool Breeze",
        "learnedAt": 42
      }
    ],
    "inheritanceType": "dark",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 0,
        "dar": 1950,
        "alm": 100,
        "ail": 200,
        "rec": 0,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "taotie",
    "name": "Taotie",
    "level": 35,
    "arcana": "Tower",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      20,
      27,
      30,
      22,
      13
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "repel"
    },
    "learnset": [
      {
        "skill": "Megido",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mind Slice",
        "learnedAt": "Innate"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 37
      },
      {
        "skill": "Mind Charge",
        "learnedAt": 38
      },
      {
        "skill": "Null Enervate",
        "learnedAt": 40
      },
      {
        "skill": "Torrent Shot",
        "learnedAt": 41
      }
    ],
    "inheritanceType": "almighty",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "spe"
      ],
      "weights": {
        "phy": 50,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 250,
        "dar": 250,
        "alm": 1980,
        "ail": 130,
        "rec": 50,
        "sup": 50,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "kaiwan",
    "name": "Kaiwan",
    "level": 24,
    "arcana": "Star",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      23,
      14,
      15,
      11
    ],
    "aff": {
      "Physical": "weak",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Tetrakarn",
        "learnedAt": "Innate"
      },
      {
        "skill": "Cell Breaker",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mamudo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Stagnant Air",
        "learnedAt": 26
      },
      {
        "skill": "Resist Light",
        "learnedAt": 27
      },
      {
        "skill": "Life Drain",
        "learnedAt": 28
      },
      {
        "skill": "Spirit Drain",
        "learnedAt": 29
      }
    ],
    "inheritanceType": "support",
    "location": "Marukyu Striptease",
    "editorialNote": "Magic-leaning profile; nulls Dark but has a Physical weakness.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [],
      "weights": {
        "phy": 250,
        "fir": 200,
        "ice": 200,
        "ele": 200,
        "win": 200,
        "lig": 200,
        "dar": 80,
        "alm": 100,
        "ail": 80,
        "rec": 530,
        "sup": 2000,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "neko-shogun",
    "name": "Neko Shogun",
    "level": 32,
    "arcana": "Star",
    "normalFusionEligible": false,
    "specialFusionOnly": true,
    "stats": [
      26,
      20,
      19,
      23,
      15
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "repel",
      "Wind": "weak",
      "Light": "null",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Zionga",
        "learnedAt": "Innate"
      },
      {
        "skill": "Elec Boost",
        "learnedAt": "Innate"
      },
      {
        "skill": "Black Spot",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mediarama",
        "learnedAt": 34
      },
      {
        "skill": "Matarukaja",
        "learnedAt": 35
      },
      {
        "skill": "Evade Wind",
        "learnedAt": 36
      },
      {
        "skill": "Divine Grace",
        "learnedAt": 37
      }
    ],
    "inheritanceType": "support",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "specialIngredients": [
      "ara-mitama",
      "nigi-mitama",
      "kusi-mitama",
      "saki-mitama"
    ],
    "specialRecipeProvenance": {
      "sources": [
        "arcanafuse-persona-profile",
        "megaten-fusion-tool-golden-special-recipes"
      ],
      "verification": "single_source_shared_upstream_not_independent"
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [],
      "weights": {
        "phy": 250,
        "fir": 200,
        "ice": 200,
        "ele": 200,
        "win": 200,
        "lig": 200,
        "dar": 80,
        "alm": 100,
        "ail": 80,
        "rec": 530,
        "sup": 2000,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "andras",
    "name": "Andras",
    "level": 20,
    "arcana": "Moon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      14,
      16,
      13,
      12,
      12
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Media",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mazio",
        "learnedAt": "Innate"
      },
      {
        "skill": "Sukukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Blue Wall",
        "learnedAt": 22
      },
      {
        "skill": "Regenerate 2",
        "learnedAt": 23
      },
      {
        "skill": "Zionga",
        "learnedAt": 24
      },
      {
        "skill": "Dodge Wind",
        "learnedAt": 25
      }
    ],
    "inheritanceType": "recovery",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 300,
        "ice": 300,
        "ele": 300,
        "win": 300,
        "lig": 200,
        "dar": 0,
        "alm": 200,
        "ail": 50,
        "rec": 2000,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "nozuchi",
    "name": "Nozuchi",
    "level": 27,
    "arcana": "Moon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      26,
      13,
      19,
      15,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "repel",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Poison Mist",
        "learnedAt": "Innate"
      },
      {
        "skill": "Enervation",
        "learnedAt": "Innate"
      },
      {
        "skill": "Ailment Boost",
        "learnedAt": "Innate"
      },
      {
        "skill": "Zionga",
        "learnedAt": 29
      },
      {
        "skill": "Rakukaja",
        "learnedAt": 30
      },
      {
        "skill": "Null Poison",
        "learnedAt": 31
      },
      {
        "skill": "Null Enervate",
        "learnedAt": 32
      }
    ],
    "inheritanceType": "ailment",
    "location": "Marukyu Striptease / Void Quest",
    "editorialNote": "Strength-focused; repels Electric but is weak to Ice.",
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec"
      ],
      "weights": {
        "phy": 0,
        "fir": 50,
        "ice": 50,
        "ele": 50,
        "win": 50,
        "lig": 0,
        "dar": 150,
        "alm": 80,
        "ail": 530,
        "rec": 0,
        "sup": 100,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "yamata-no-orochi",
    "name": "Yamata-no-Orochi",
    "level": 34,
    "arcana": "Moon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      29,
      21,
      26,
      18,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mabufula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Garula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Red Wall",
        "learnedAt": "Innate"
      },
      {
        "skill": "Green Wall",
        "learnedAt": 36
      },
      {
        "skill": "Resist Enervate",
        "learnedAt": 38
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 39
      }
    ],
    "inheritanceType": "ice",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 0,
        "ice": 2400,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "cu-sith",
    "name": "Cu Sith",
    "level": 10,
    "arcana": "Sun",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      10,
      5,
      6,
      9,
      7
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garu",
        "learnedAt": "Innate"
      },
      {
        "skill": "Pulinpa",
        "learnedAt": "Innate"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Growth 1",
        "learnedAt": 11
      },
      {
        "skill": "Magaru",
        "learnedAt": 13
      },
      {
        "skill": "White Wall",
        "learnedAt": 14
      },
      {
        "skill": "Traesto",
        "learnedAt": 15
      }
    ],
    "inheritanceType": "wind",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ele",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 0,
        "win": 2400,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "phoenix",
    "name": "Phoenix",
    "level": 20,
    "arcana": "Sun",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      9,
      15,
      9,
      20,
      14
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Maragi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Twin Shot",
        "learnedAt": 22
      },
      {
        "skill": "Growth 1",
        "learnedAt": 23
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 25
      },
      {
        "skill": "Fire Boost",
        "learnedAt": 26
      },
      {
        "skill": "Maragion",
        "learnedAt": 27
      }
    ],
    "inheritanceType": "wind",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ele",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 0,
        "win": 2400,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "gdon",
    "name": "Gdon",
    "level": 31,
    "arcana": "Sun",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      27,
      10,
      23,
      22,
      18
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "drain",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate"
      },
      {
        "skill": "Maragi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Fire Break",
        "learnedAt": "Innate"
      },
      {
        "skill": "Growth 2",
        "learnedAt": 33
      },
      {
        "skill": "Maragion",
        "learnedAt": 34
      },
      {
        "skill": "Fire Boost",
        "learnedAt": 35
      },
      {
        "skill": "Evade Ice",
        "learnedAt": 36
      }
    ],
    "inheritanceType": "fire",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ice",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 2400,
        "ice": 0,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "yatagarasu",
    "name": "Yatagarasu",
    "level": 40,
    "arcana": "Sun",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      28,
      27,
      22,
      31,
      19
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "null",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Masukukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Nervundi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Agilao",
        "learnedAt": "Innate"
      },
      {
        "skill": "Null Fear",
        "learnedAt": 43
      },
      {
        "skill": "Growth 2",
        "learnedAt": 44
      },
      {
        "skill": "Diarahan",
        "learnedAt": 45
      },
      {
        "skill": "Cool Breeze",
        "learnedAt": 46
      }
    ],
    "inheritanceType": "support",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [],
      "weights": {
        "phy": 250,
        "fir": 200,
        "ice": 200,
        "ele": 200,
        "win": 200,
        "lig": 200,
        "dar": 80,
        "alm": 100,
        "ail": 80,
        "rec": 530,
        "sup": 2000,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "ame-no-uzume",
    "name": "Ame-no-Uzume",
    "level": 18,
    "arcana": "Aeon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      9,
      15,
      12,
      10,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "null",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Media",
        "learnedAt": "Innate"
      },
      {
        "skill": "Magaru",
        "learnedAt": "Innate"
      },
      {
        "skill": "Hama",
        "learnedAt": "Innate"
      },
      {
        "skill": "Invigorate 1",
        "learnedAt": 20
      },
      {
        "skill": "Re Patra",
        "learnedAt": 21
      },
      {
        "skill": "Auto-Rakukaja",
        "learnedAt": 23
      },
      {
        "skill": "Trafuri",
        "learnedAt": 24
      }
    ],
    "inheritanceType": "recovery",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "lig",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "dar",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 300,
        "ice": 300,
        "ele": 300,
        "win": 300,
        "lig": 200,
        "dar": 0,
        "alm": 200,
        "ail": 50,
        "rec": 2000,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "narcissus",
    "name": "Narcissus",
    "level": 24,
    "arcana": "Aeon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      13,
      18,
      11,
      16,
      21
    ],
    "aff": {
      "Physical": "weak",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "resist",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Foolish Whisper",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tentarafoo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Magaru",
        "learnedAt": "Innate"
      },
      {
        "skill": "Old One",
        "learnedAt": 25
      },
      {
        "skill": "Resist Fire",
        "learnedAt": 26
      },
      {
        "skill": "Anima Freeze",
        "learnedAt": 27
      },
      {
        "skill": "Ailment Boost",
        "learnedAt": 30
      }
    ],
    "inheritanceType": "ailment",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup",
        "spe"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec"
      ],
      "weights": {
        "phy": 0,
        "fir": 50,
        "ice": 50,
        "ele": 50,
        "win": 50,
        "lig": 0,
        "dar": 150,
        "alm": 80,
        "ail": 530,
        "rec": 0,
        "sup": 100,
        "spe": 100
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "sati",
    "name": "Sati",
    "level": 31,
    "arcana": "Aeon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      19,
      27,
      20,
      17,
      17
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Maragi",
        "learnedAt": "Innate"
      },
      {
        "skill": "Agilao",
        "learnedAt": "Innate"
      },
      {
        "skill": "Energy Shower",
        "learnedAt": "Innate"
      },
      {
        "skill": "Diarama",
        "learnedAt": 33
      },
      {
        "skill": "Trafuri",
        "learnedAt": 34
      },
      {
        "skill": "Maragion",
        "learnedAt": 36
      }
    ],
    "inheritanceType": "fire",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ele",
        "win",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "ice",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 2400,
        "ice": 0,
        "ele": 100,
        "win": 100,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "raja-naga",
    "name": "Raja Naga",
    "level": 37,
    "arcana": "Aeon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      25,
      26,
      24,
      22,
      21
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Fatal End",
        "learnedAt": "Innate"
      },
      {
        "skill": "Tentarafoo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Matarukaja",
        "learnedAt": 38
      },
      {
        "skill": "Torrent Shot",
        "learnedAt": 39
      },
      {
        "skill": "Null Confuse",
        "learnedAt": 40
      },
      {
        "skill": "Mazionga",
        "learnedAt": 42
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 43
      }
    ],
    "inheritanceType": "elec",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "gurr",
    "name": "Gurr",
    "level": 20,
    "arcana": "Jester",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      11,
      14,
      15,
      11
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "resist"
    },
    "learnset": [
      {
        "skill": "Muzzle Shot",
        "learnedAt": "Innate"
      },
      {
        "skill": "Auto-Tarukaja",
        "learnedAt": "Innate"
      },
      {
        "skill": "Growth 1",
        "learnedAt": 21
      },
      {
        "skill": "Swift Strike",
        "learnedAt": 22
      },
      {
        "skill": "Poison Mist",
        "learnedAt": 23
      },
      {
        "skill": "Poison Boost",
        "learnedAt": 25
      },
      {
        "skill": "Resist Physical",
        "learnedAt": 27
      }
    ],
    "inheritanceType": "phys",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "lig",
        "dar",
        "alm",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "ail",
        "spe"
      ],
      "weights": {
        "phy": 2400,
        "fir": 0,
        "ice": 0,
        "ele": 0,
        "win": 0,
        "lig": 100,
        "dar": 100,
        "alm": 130,
        "ail": 0,
        "rec": 200,
        "sup": 370,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "take-minakata",
    "name": "Take-Minakata",
    "level": 27,
    "arcana": "Jester",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      20,
      20,
      22,
      14,
      12
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Mazio",
        "learnedAt": "Innate"
      },
      {
        "skill": "Zionga",
        "learnedAt": "Innate"
      },
      {
        "skill": "Survive Light",
        "learnedAt": 29
      },
      {
        "skill": "Auto-Rakukaja",
        "learnedAt": 30
      },
      {
        "skill": "Dekaja",
        "learnedAt": 31
      },
      {
        "skill": "Dodge Physical",
        "learnedAt": 33
      }
    ],
    "inheritanceType": "elec",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "phy",
        "fir",
        "ice",
        "ele",
        "lig",
        "dar",
        "alm",
        "ail",
        "rec",
        "sup"
      ],
      "zeroWeightCategories": [
        "win",
        "spe"
      ],
      "weights": {
        "phy": 170,
        "fir": 100,
        "ice": 100,
        "ele": 2400,
        "win": 0,
        "lig": 250,
        "dar": 250,
        "alm": 50,
        "ail": 250,
        "rec": 100,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "pale-rider",
    "name": "Pale Rider",
    "level": 34,
    "arcana": "Jester",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      25,
      24,
      21,
      24,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Mamudo",
        "learnedAt": "Innate"
      },
      {
        "skill": "Mind Slice",
        "learnedAt": "Innate"
      },
      {
        "skill": "Garula",
        "learnedAt": "Innate"
      },
      {
        "skill": "Counterstrike",
        "learnedAt": 35
      },
      {
        "skill": "Mudoon",
        "learnedAt": 37
      },
      {
        "skill": "Survive Light",
        "learnedAt": 39
      }
    ],
    "inheritanceType": "dark",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 0,
        "dar": 1950,
        "alm": 100,
        "ail": 200,
        "rec": 0,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  },
  {
    "id": "loa",
    "name": "Loa",
    "level": 40,
    "arcana": "Jester",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      25,
      30,
      28,
      23,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "resist"
    },
    "learnset": [
      {
        "skill": "Mudoon",
        "learnedAt": "Innate"
      },
      {
        "skill": "Life Drain",
        "learnedAt": "Innate"
      },
      {
        "skill": "Matarunda",
        "learnedAt": "Innate"
      },
      {
        "skill": "Survive Light",
        "learnedAt": 42
      },
      {
        "skill": "Ziodyne",
        "learnedAt": 43
      },
      {
        "skill": "Mudo Boost",
        "learnedAt": 45
      },
      {
        "skill": "Tetraja",
        "learnedAt": 46
      }
    ],
    "inheritanceType": "dark",
    "location": null,
    "editorialNote": null,
    "tier": "future",
    "provenance": {
      "roster": {
        "sources": [
          "arcanafuse-persona-list",
          "velvetcalc-compendium"
        ],
        "verification": "cross_checked"
      },
      "statsAndAffinities": {
        "sources": [
          "arcanafuse-persona-list"
        ],
        "verification": "single_source"
      },
      "learnset": {
        "sources": [
          "arcanafuse-persona-profile",
          "megaten-fusion-tool-p4g-golden-data"
        ],
        "verification": "single_source"
      },
      "inheritanceType": {
        "sources": [
          "megaten-fusion-tool-p4g-inheritance-data"
        ],
        "verification": "single_source"
      },
      "availability": {
        "sources": [],
        "verification": "not_researched"
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "fir",
        "ice",
        "ele",
        "win",
        "dar",
        "alm",
        "ail",
        "sup"
      ],
      "zeroWeightCategories": [
        "phy",
        "lig",
        "rec",
        "spe"
      ],
      "weights": {
        "phy": 0,
        "fir": 250,
        "ice": 250,
        "ele": 250,
        "win": 250,
        "lig": 0,
        "dar": 1950,
        "alm": 100,
        "ail": 200,
        "rec": 0,
        "sup": 100,
        "spe": 0
      },
      "status": "source_indexed_pending_in_game_validation"
    }
  }
];
