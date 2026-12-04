const CATEGORIES = {
  "01. Theropod Dinos": [
    { id: "trex", name: "Tyrannosaurus", hp: 290, spd: 0.056, dmg: 1.4, rng: 2.5, c1: 0xb91c1c, c2: 0x7f1d1d, belly: 0xfca5a5, body: "biped", crests: true, scale: 1.25 },
    { id: "giga", name: "Giganotosaurus", hp: 310, spd: 0.054, dmg: 1.45, rng: 2.6, c1: 0x991b1b, c2: 0x450a0a, belly: 0xf87171, body: "biped", spines: true, scale: 1.3 },
    { id: "allo", name: "Allosaurus", hp: 245, spd: 0.064, dmg: 1.25, rng: 2.4, c1: 0xd97706, c2: 0x78350f, belly: 0xfde68a, body: "biped", horn: 2, scale: 1.15 },
    { id: "carno", name: "Carnotaurus", hp: 235, spd: 0.072, dmg: 1.2, rng: 2.3, c1: 0xc2410c, c2: 0x7c2d12, belly: 0xffedd5, body: "biped", horn: 2, scale: 1.12 },
    { id: "raptor", name: "Velociraptor", hp: 170, spd: 0.084, dmg: 0.95, rng: 2.1, c1: 0x65a30d, c2: 0x365314, belly: 0xd9f99d, body: "biped", scale: 0.98 }
  ],
  "02. Armored Dinos": [
    { id: "tricera", name: "Triceratops", hp: 330, spd: 0.052, dmg: 1.35, rng: 2.6, c1: 0x0369a1, c2: 0x0c4a6e, belly: 0x7dd3fc, body: "quad", horn: 3, armor: true, scale: 1.22 },
    { id: "stego", name: "Stegosaurus", hp: 315, spd: 0.045, dmg: 1.25, rng: 2.6, c1: 0x4d7c0f, c2: 0x1a2e05, belly: 0xbef264, body: "quad", spines: true, scale: 1.2 },
    { id: "ankylo", name: "Ankylosaurus", hp: 375, spd: 0.04, dmg: 1.4, rng: 2.5, c1: 0x92400e, c2: 0x451a03, belly: 0xfde68a, body: "quad", armor: true, scale: 1.2 },
    { id: "pachy", name: "Pachycephalosaur", hp: 250, spd: 0.062, dmg: 1.25, rng: 2.3, c1: 0x7e22ce, c2: 0x3b0764, belly: 0xe9d5ff, body: "biped", armor: true, scale: 1.08 },
    { id: "spino", name: "Spinosaurus", hp: 325, spd: 0.052, dmg: 1.45, rng: 2.7, c1: 0x0f766e, c2: 0x115e59, belly: 0x99f6e4, body: "biped", spines: true, scale: 1.28 }
  ],
  "03. Big Cats": [
    { id: "lion", name: "War Lion", hp: 225, spd: 0.072, dmg: 1.15, rng: 2.3, c1: 0xd97706, c2: 0x78350f, belly: 0xfef3c7, body: "quad", mane: true, scale: 1.12 },
    { id: "tiger", name: "Royal Tiger", hp: 220, spd: 0.076, dmg: 1.2, rng: 2.3, c1: 0xea580c, c2: 0x1c1917, belly: 0xffedd5, body: "quad", scale: 1.12 },
    { id: "saber", name: "Sabertooth", hp: 235, spd: 0.075, dmg: 1.3, rng: 2.3, c1: 0xca8a04, c2: 0x422006, belly: 0xfef08a, body: "quad", tusks: true, scale: 1.14 },
    { id: "panther", name: "Shadow Panther", hp: 205, spd: 0.082, dmg: 1.15, rng: 2.2, c1: 0x1e293b, c2: 0x090d16, belly: 0x64748b, body: "quad", scale: 1.08 },
    { id: "jaguar", name: "Jungle Jaguar", hp: 210, spd: 0.078, dmg: 1.15, rng: 2.2, c1: 0xeab308, c2: 0x3f2e09, belly: 0xfef9c3, body: "quad", scale: 1.08 }
  ],
  "04. Heavy Mammals": [
    { id: "rhino", name: "Armored Rhino", hp: 340, spd: 0.062, dmg: 1.3, rng: 2.5, c1: 0x475569, c2: 0x1e293b, belly: 0xcbd5e1, body: "quad", horn: 1, armor: true, scale: 1.22 },
    { id: "hippo", name: "Battle Hippo", hp: 335, spd: 0.052, dmg: 1.35, rng: 2.5, c1: 0x6b21a8, c2: 0x3b0764, belly: 0xe9d5ff, body: "quad", scale: 1.24 },
    { id: "boar", name: "Razor Boar", hp: 240, spd: 0.07, dmg: 1.2, rng: 2.3, c1: 0x57534e, c2: 0x292524, belly: 0xd6d3d1, body: "quad", tusks: true, scale: 1.1 },
    { id: "buffalo", name: "Iron Buffalo", hp: 310, spd: 0.058, dmg: 1.25, rng: 2.5, c1: 0x292524, c2: 0x0c0a09, belly: 0x78716c, body: "quad", horn: 2, scale: 1.18 },
    { id: "camel", name: "War Camel", hp: 255, spd: 0.06, dmg: 1.1, rng: 2.4, c1: 0xc29b61, c2: 0x7c5d32, belly: 0xf5e6c8, body: "quad", crests: true, scale: 1.14 }
  ],
  "05. Apes & Bears": [
    { id: "gorilla", name: "Silverback", hp: 280, spd: 0.058, dmg: 1.3, rng: 2.4, c1: 0x334155, c2: 0x0f172a, belly: 0x94a3b8, body: "ape", scale: 1.18 },
    { id: "grizzly", name: "Grizzly Bear", hp: 295, spd: 0.055, dmg: 1.3, rng: 2.4, c1: 0x78350f, c2: 0x451a03, belly: 0xd6d3d1, body: "ape", scale: 1.2 },
    { id: "polar", name: "Polar Beast", hp: 300, spd: 0.058, dmg: 1.35, rng: 2.4, c1: 0xe2e8f0, c2: 0x94a3b8, belly: 0xffffff, body: "ape", scale: 1.22 },
    { id: "baboon", name: "Mandrill Brute", hp: 215, spd: 0.074, dmg: 1.1, rng: 2.2, c1: 0x0284c7, c2: 0x991b1b, belly: 0xfde047, body: "ape", scale: 1.05 },
    { id: "panda", name: "Armor Panda", hp: 285, spd: 0.05, dmg: 1.25, rng: 2.4, c1: 0xf8fafc, c2: 0x0f172a, belly: 0xe2e8f0, body: "ape", scale: 1.16 }
  ],
  "06. Wolves & Canines": [
    { id: "wolf", name: "Dire Wolf", hp: 185, spd: 0.082, dmg: 1.0, rng: 2.1, c1: 0x64748b, c2: 0x1e293b, belly: 0xe2e8f0, body: "quad", scale: 1.06 },
    { id: "fenrir", name: "Fenrir Hound", hp: 245, spd: 0.084, dmg: 1.25, rng: 2.3, c1: 0x334155, c2: 0x7c2d12, belly: 0xf97316, body: "quad", crests: true, scale: 1.16 },
    { id: "hyena", name: "Laughing Hyena", hp: 190, spd: 0.078, dmg: 1.05, rng: 2.1, c1: 0xa16207, c2: 0x292524, belly: 0xfef08a, body: "quad", scale: 1.04 },
    { id: "jackal", name: "Desert Jackal", hp: 175, spd: 0.085, dmg: 0.95, rng: 2.1, c1: 0xd97706, c2: 0x92400e, belly: 0xfde68a, body: "quad", scale: 1.0 },
    { id: "cerberus", name: "Hellhound", hp: 260, spd: 0.076, dmg: 1.3, rng: 2.4, c1: 0x7f1d1d, c2: 0x1c1917, belly: 0xef4444, body: "quad", horn: 2, scale: 1.18 }
  ],
  "07. Fire Dragons": [
    { id: "firedrag", name: "Inferno Dragon", hp: 240, spd: 0.052, dmg: 1.05, rng: 7.8, ranged: "fire", c1: 0xdc2626, c2: 0x7f1d1d, belly: 0xfbbf24, body: "biped", wings: true, crests: true, scale: 1.2 },
    { id: "magmadrag", name: "Magma Wyrm", hp: 265, spd: 0.05, dmg: 1.15, rng: 7.5, ranged: "fire", c1: 0xea580c, c2: 0x431407, belly: 0xfef08a, body: "biped", wings: true, spines: true, scale: 1.24 },
    { id: "golddrag", name: "Solar Dragon", hp: 280, spd: 0.055, dmg: 1.2, rng: 8.2, ranged: "fire", c1: 0xeab308, c2: 0x854d0e, belly: 0xfef9c3, body: "biped", wings: true, crests: true, scale: 1.26 },
    { id: "ashdrag", name: "Ash Drake", hp: 225, spd: 0.058, dmg: 1.0, rng: 7.4, ranged: "fire", c1: 0x4b5563, c2: 0x111827, belly: 0xf97316, body: "biped", wings: true, scale: 1.15 },
    { id: "phoenix", name: "Flame Phoenix", hp: 215, spd: 0.068, dmg: 1.1, rng: 7.6, ranged: "fire", c1: 0xf97316, c2: 0xb91c1c, belly: 0xfef08a, body: "biped", wings: true, crests: true, scale: 1.12 }
  ],
  "08. Ice & Storm Drakes": [
    { id: "icedrag", name: "Frost Dragon", hp: 240, spd: 0.052, dmg: 1.05, rng: 7.8, ranged: "ice", c1: 0x0284c7, c2: 0x0c4a6e, belly: 0xe0f2fe, body: "biped", wings: true, crests: true, scale: 1.2 },
    { id: "glacier", name: "Glacier Drake", hp: 270, spd: 0.048, dmg: 1.1, rng: 7.6, ranged: "ice", c1: 0x38bdf8, c2: 0x1e3a8a, belly: 0xffffff, body: "biped", wings: true, armor: true, scale: 1.24 },
    { id: "thundrag", name: "Storm Dragon", hp: 250, spd: 0.056, dmg: 1.1, rng: 8.0, ranged: "bolt", c1: 0x7e22ce, c2: 0x3b0764, belly: 0xfef08a, body: "biped", wings: true, crests: true, scale: 1.22 },
    { id: "skywyvern", name: "Sky Wyvern", hp: 220, spd: 0.064, dmg: 1.0, rng: 7.8, ranged: "bolt", c1: 0x6366f1, c2: 0x1e1b4b, belly: 0xe0e7ff, body: "biped", wings: true, scale: 1.16 },
    { id: "darkdrag", name: "Shadow Drake", hp: 260, spd: 0.058, dmg: 1.15, rng: 7.8, ranged: "bolt", c1: 0x1e1b4b, c2: 0x090d16, belly: 0xc084fc, body: "biped", wings: true, spines: true, scale: 1.22 }
  ],
  "09. Swamp & Crocs": [
    { id: "croc", name: "Giant Croc", hp: 265, spd: 0.056, dmg: 1.3, rng: 2.6, c1: 0x15803d, c2: 0x14532d, belly: 0xbbf7d0, body: "croc", spines: true, scale: 1.22 },
    { id: "allig", name: "Swamp Gator", hp: 245, spd: 0.06, dmg: 1.2, rng: 2.5, c1: 0x3f6212, c2: 0x1a2e05, belly: 0xd9f99d, body: "croc", scale: 1.16 },
    { id: "basilisk", name: "Basilisk", hp: 280, spd: 0.062, dmg: 1.1, rng: 7.2, ranged: "venom", c1: 0x166534, c2: 0x052e16, belly: 0x86efac, body: "croc", crests: true, scale: 1.24 },
    { id: "komodo", name: "Komodo Brute", hp: 230, spd: 0.064, dmg: 1.25, rng: 2.4, c1: 0x57534e, c2: 0x1c1917, belly: 0xfef08a, body: "croc", scale: 1.14 },
    { id: "salamander", name: "Cave Salamander", hp: 250, spd: 0.055, dmg: 1.05, rng: 7.0, ranged: "venom", c1: 0x0d9488, c2: 0x134e4a, belly: 0x5eead4, body: "croc", scale: 1.18 }
  ],
  "10. Titans & Giants": [
    { id: "kong", name: "Titan Kong", hp: 390, spd: 0.05, dmg: 1.65, rng: 2.8, c1: 0x4338ca, c2: 0x1e1b4b, belly: 0xa5b4fc, body: "ape", crests: true, scale: 1.38 },
    { id: "mammoth", name: "War Mammoth", hp: 440, spd: 0.036, dmg: 1.7, rng: 3.0, c1: 0x6d4c41, c2: 0x3e2723, belly: 0xbcaaa4, body: "quad", tusks: true, scale: 1.38 },
    { id: "behemoth", name: "Colossus Beast", hp: 460, spd: 0.034, dmg: 1.85, rng: 3.0, c1: 0x57534e, c2: 0x292524, belly: 0xfacc15, body: "quad", armor: true, scale: 1.4 },
    { id: "minotaur", name: "Minotaur King", hp: 330, spd: 0.06, dmg: 1.5, rng: 2.6, c1: 0x991b1b, c2: 0x450a0a, belly: 0xfca5a5, body: "ape", horn: 2, armor: true, scale: 1.28 },
    { id: "troll", name: "Mountain Troll", hp: 350, spd: 0.044, dmg: 1.55, rng: 2.7, c1: 0x4d7c0f, c2: 0x1a2e05, belly: 0xd9f99d, body: "ape", spines: true, scale: 1.3 }
  ],
  "11. Golems & Stone": [
    { id: "golem", name: "Lava Golem", hp: 430, spd: 0.038, dmg: 1.75, rng: 2.8, c1: 0x374151, c2: 0x111827, belly: 0xf97316, body: "ape", armor: true, scale: 1.36 },
    { id: "icegolem", name: "Frost Golem", hp: 410, spd: 0.04, dmg: 1.65, rng: 2.8, c1: 0x38bdf8, c2: 0x0369a1, belly: 0xf0f9ff, body: "ape", armor: true, scale: 1.35 },
    { id: "rockgolem", name: "Granite Titan", hp: 450, spd: 0.035, dmg: 1.7, rng: 2.9, c1: 0x78716c, c2: 0x292524, belly: 0xd6d3d1, body: "ape", armor: true, scale: 1.38 },
    { id: "goldgolem", name: "Sun Golem", hp: 420, spd: 0.042, dmg: 1.75, rng: 2.8, c1: 0xca8a04, c2: 0x713f12, belly: 0xfef08a, body: "ape", armor: true, scale: 1.34 },
    { id: "obsidgolem", name: "Obsidian Brute", hp: 440, spd: 0.036, dmg: 1.8, rng: 2.8, c1: 0x18181b, c2: 0x09090b, belly: 0xef4444, body: "ape", spines: true, scale: 1.36 }
  ],
  "12. Mythic Beasts": [
    { id: "griffin", name: "Royal Griffin", hp: 255, spd: 0.068, dmg: 1.25, rng: 2.5, c1: 0xd97706, c2: 0x451a03, belly: 0xfef3c7, body: "quad", wings: true, scale: 1.2 },
    { id: "manticore", name: "Manticore", hp: 270, spd: 0.064, dmg: 1.3, rng: 7.4, ranged: "venom", c1: 0xb91c1c, c2: 0x450a0a, belly: 0xfde047, body: "quad", wings: true, scale: 1.22 },
    { id: "chimera", name: "Chimera Beast", hp: 295, spd: 0.06, dmg: 1.4, rng: 2.6, c1: 0x7e22ce, c2: 0x3b0764, belly: 0xfbbf24, body: "quad", horn: 2, mane: true, scale: 1.24 },
    { id: "kirin", name: "Storm Kirin", hp: 260, spd: 0.074, dmg: 1.2, rng: 7.8, ranged: "bolt", c1: 0xf8fafc, c2: 0x0284c7, belly: 0xfef08a, body: "quad", horn: 1, crests: true, scale: 1.18 },
    { id: "pegasus", name: "Sky Pegasus", hp: 235, spd: 0.076, dmg: 1.15, rng: 2.4, c1: 0xffffff, c2: 0xcbd5e1, belly: 0xfef9c3, body: "quad", wings: true, scale: 1.15 }
  ],
  "13. Arctic & Ice": [
    { id: "walrus", name: "Tusk Walrus", hp: 310, spd: 0.045, dmg: 1.25, rng: 2.5, c1: 0x7c2d12, c2: 0x431407, belly: 0xfed7aa, body: "croc", tusks: true, scale: 1.2 },
    { id: "yeti", name: "Snow Yeti", hp: 360, spd: 0.048, dmg: 1.55, rng: 2.7, c1: 0xe0f2fe, c2: 0x38bdf8, belly: 0xffffff, body: "ape", crests: true, scale: 1.32 },
    { id: "icewolf", name: "Frost Wolf", hp: 205, spd: 0.082, dmg: 1.1, rng: 2.2, c1: 0x7dd3fc, c2: 0x0369a1, belly: 0xf0f9ff, body: "quad", scale: 1.08 },
    { id: "moose", name: "Antler Moose", hp: 285, spd: 0.062, dmg: 1.25, rng: 2.5, c1: 0x78350f, c2: 0x451a03, belly: 0xd6d3d1, body: "quad", horn: 2, scale: 1.2 },
    { id: "penguin", name: "Giant Penguin", hp: 220, spd: 0.066, dmg: 1.15, rng: 2.2, c1: 0x0f172a, c2: 0x1e293b, belly: 0xffffff, body: "biped", scale: 1.06 }
  ],
  "14. Desert Raiders": [
    { id: "sandwyrm", name: "Dune Stalker", hp: 275, spd: 0.066, dmg: 1.3, rng: 2.5, c1: 0xd97706, c2: 0x92400e, belly: 0xfef3c7, body: "croc", spines: true, scale: 1.22 },
    { id: "scorp", name: "Scorpion Brute", hp: 265, spd: 0.064, dmg: 1.25, rng: 7.2, ranged: "venom", c1: 0xb45309, c2: 0x451a03, belly: 0xfde047, body: "quad", armor: true, scale: 1.18 },
    { id: "hyena2", name: "Sand Hyena", hp: 195, spd: 0.08, dmg: 1.05, rng: 2.2, c1: 0xeab308, c2: 0x713f12, belly: 0xfef9c3, body: "quad", scale: 1.05 },
    { id: "oryx", name: "Horned Oryx", hp: 245, spd: 0.072, dmg: 1.2, rng: 2.4, c1: 0xf5f5f4, c2: 0x57534e, belly: 0xffffff, body: "quad", horn: 2, scale: 1.12 },
    { id: "lizard", name: "Sun Basilisk", hp: 225, spd: 0.07, dmg: 1.15, rng: 2.3, c1: 0xea580c, c2: 0x9a3412, belly: 0xfef08a, body: "croc", crests: true, scale: 1.1 }
  ],
  "15. Shell & Armor": [
    { id: "turtle", name: "Shell Titan", hp: 400, spd: 0.035, dmg: 1.25, rng: 2.5, c1: 0x047857, c2: 0x064e3b, belly: 0x6ee7b7, body: "quad", armor: true, scale: 1.25 },
    { id: "armadillo", name: "War Armadillo", hp: 290, spd: 0.056, dmg: 1.2, rng: 2.4, c1: 0xa16207, c2: 0x422006, belly: 0xfde68a, body: "quad", armor: true, scale: 1.14 },
    { id: "pangolin", name: "Scale Pangolin", hp: 275, spd: 0.054, dmg: 1.2, rng: 2.4, c1: 0x78716c, c2: 0x292524, belly: 0xe7e5e4, body: "quad", armor: true, scale: 1.12 },
    { id: "crab", name: "Claw Crab", hp: 310, spd: 0.048, dmg: 1.35, rng: 2.4, c1: 0xdc2626, c2: 0x7f1d1d, belly: 0xfca5a5, body: "quad", armor: true, scale: 1.16 },
    { id: "beetle", name: "Rhino Beetle", hp: 320, spd: 0.05, dmg: 1.35, rng: 2.5, c1: 0x1e1b4b, c2: 0x090d16, belly: 0x818cf8, body: "quad", horn: 1, armor: true, scale: 1.18 }
  ],
  "16. Venom & Toxic": [
    { id: "venomrex", name: "Toxin Rex", hp: 285, spd: 0.058, dmg: 1.2, rng: 7.4, ranged: "venom", c1: 0x16a34a, c2: 0x14532d, belly: 0xbef264, body: "biped", spines: true, scale: 1.24 },
    { id: "viper", name: "Viper Drake", hp: 210, spd: 0.072, dmg: 1.05, rng: 7.5, ranged: "venom", c1: 0x65a30d, c2: 0x1a2e05, belly: 0xd9f99d, body: "biped", wings: true, scale: 1.12 },
    { id: "toad", name: "Venom Toad", hp: 270, spd: 0.046, dmg: 1.15, rng: 6.8, ranged: "venom", c1: 0x15803d, c2: 0x052e16, belly: 0x86efac, body: "quad", scale: 1.14 },
    { id: "spider", name: "Venom Stalker", hp: 225, spd: 0.078, dmg: 1.2, rng: 2.3, c1: 0x3b0764, c2: 0x090d16, belly: 0xc084fc, body: "quad", scale: 1.1 },
    { id: "hydra", name: "Acid Hydra", hp: 310, spd: 0.05, dmg: 1.2, rng: 7.6, ranged: "venom", c1: 0x0d9488, c2: 0x042f2e, belly: 0x99f6e4, body: "biped", crests: true, scale: 1.26 }
  ],
  "17. Thunder & Shock": [
    { id: "volt", name: "Volt Beast", hp: 235, spd: 0.074, dmg: 1.1, rng: 7.8, ranged: "bolt", c1: 0x2563eb, c2: 0x1e3a8a, belly: 0xfef08a, body: "quad", crests: true, scale: 1.15 },
    { id: "spark", name: "Spark Ape", hp: 280, spd: 0.062, dmg: 1.35, rng: 2.5, c1: 0x4f46e5, c2: 0x1e1b4b, belly: 0xfef08a, body: "ape", crests: true, scale: 1.2 },
    { id: "arc", name: "Arc Raptor", hp: 185, spd: 0.086, dmg: 1.0, rng: 2.2, c1: 0x0284c7, c2: 0x0c4a6e, belly: 0xfef08a, body: "biped", scale: 1.02 },
    { id: "tesla", name: "Tesla Mammoth", hp: 410, spd: 0.04, dmg: 1.45, rng: 7.6, ranged: "bolt", c1: 0x1d4ed8, c2: 0x172554, belly: 0xfef08a, body: "quad", tusks: true, scale: 1.34 },
    { id: "shock", name: "Shock Croc", hp: 255, spd: 0.06, dmg: 1.25, rng: 2.6, c1: 0x0369a1, c2: 0x082f49, belly: 0xfef08a, body: "croc", scale: 1.18 }
  ],
  "18. Shadow & Void": [
    { id: "void", name: "Void Stalker", hp: 250, spd: 0.072, dmg: 1.25, rng: 2.4, c1: 0x18181b, c2: 0x09090b, belly: 0xa855f7, body: "quad", scale: 1.15 },
    { id: "night", name: "Night Rex", hp: 305, spd: 0.058, dmg: 1.45, rng: 2.6, c1: 0x1e1b4b, c2: 0x090d16, belly: 0xc084fc, body: "biped", spines: true, scale: 1.26 },
    { id: "shade", name: "Shade Kong", hp: 340, spd: 0.054, dmg: 1.55, rng: 2.7, c1: 0x2e1065, c2: 0x090d16, belly: 0xe879f9, body: "ape", scale: 1.3 },
    { id: "phantom", name: "Phantom Drake", hp: 245, spd: 0.062, dmg: 1.1, rng: 8.0, ranged: "bolt", c1: 0x312e81, c2: 0x090d16, belly: 0x818cf8, body: "biped", wings: true, scale: 1.2 },
    { id: "eclipse", name: "Eclipse Wolf", hp: 220, spd: 0.08, dmg: 1.15, rng: 2.2, c1: 0x27272a, c2: 0x09090b, belly: 0xf97316, body: "quad", scale: 1.1 }
  ],
  "19. Jungle Predators": [
    { id: "python", name: "Giant Python", hp: 250, spd: 0.058, dmg: 1.25, rng: 2.5, c1: 0x166534, c2: 0x3f2e09, belly: 0xfef08a, body: "croc", scale: 1.18 },
    { id: "tapir", name: "Jungle Tapir", hp: 260, spd: 0.056, dmg: 1.2, rng: 2.4, c1: 0x334155, c2: 0x0f172a, belly: 0xf8fafc, body: "quad", tusks: true, scale: 1.15 },
    { id: "cassowary", name: "Cassowary", hp: 205, spd: 0.082, dmg: 1.15, rng: 2.2, c1: 0x090d16, c2: 0x1e293b, belly: 0x0284c7, body: "biped", crests: true, scale: 1.08 },
    { id: "leopard", name: "Cloud Leopard", hp: 200, spd: 0.08, dmg: 1.1, rng: 2.2, c1: 0xd97706, c2: 0x451a03, belly: 0xfef3c7, body: "quad", scale: 1.06 },
    { id: "sloth", name: "Giant Sloth", hp: 310, spd: 0.042, dmg: 1.35, rng: 2.5, c1: 0x78716c, c2: 0x44403c, belly: 0xd6d3d1, body: "ape", scale: 1.22 }
  ],
  "20. Savanna Herd": [
    { id: "zebra", name: "War Zebra", hp: 225, spd: 0.076, dmg: 1.1, rng: 2.3, c1: 0xf8fafc, c2: 0x0f172a, belly: 0xffffff, body: "quad", scale: 1.1 },
    { id: "gnu", name: "Wildebeest", hp: 275, spd: 0.066, dmg: 1.2, rng: 2.4, c1: 0x475569, c2: 0x1e293b, belly: 0x94a3b8, body: "quad", horn: 2, scale: 1.16 },
    { id: "warthog", name: "Savanna Hog", hp: 230, spd: 0.072, dmg: 1.15, rng: 2.3, c1: 0x78716c, c2: 0x292524, belly: 0xd6d3d1, body: "quad", tusks: true, scale: 1.08 },
    { id: "ostrich", name: "Battle Ostrich", hp: 195, spd: 0.086, dmg: 1.05, rng: 2.2, c1: 0x1e293b, c2: 0x090d16, belly: 0xf8fafc, body: "biped", scale: 1.08 },
    { id: "eland", name: "Giant Eland", hp: 290, spd: 0.06, dmg: 1.2, rng: 2.5, c1: 0xb45309, c2: 0x78350f, belly: 0xfde68a, body: "quad", horn: 2, scale: 1.2 }
  ],
  "21. Ancient Beasts": [
    { id: "smilodon", name: "Smilodon", hp: 240, spd: 0.076, dmg: 1.3, rng: 2.3, c1: 0xca8a04, c2: 0x713f12, belly: 0xfef08a, body: "quad", tusks: true, scale: 1.14 },
    { id: "megatherium", name: "Mega Sloth", hp: 350, spd: 0.042, dmg: 1.45, rng: 2.6, c1: 0x57534e, c2: 0x292524, belly: 0xa8a29e, body: "ape", scale: 1.28 },
    { id: "indri", name: "Indominus Rex", hp: 340, spd: 0.062, dmg: 1.55, rng: 2.7, c1: 0xf1f5f9, c2: 0x94a3b8, belly: 0xffffff, body: "biped", spines: true, scale: 1.32 },
    { id: "elasmotherium", name: "Giant Unicorn", hp: 335, spd: 0.056, dmg: 1.35, rng: 2.6, c1: 0x451a03, c2: 0x1c1917, belly: 0x92400e, body: "quad", horn: 1, scale: 1.25 },
    { id: "direbear", name: "Dire Bear", hp: 325, spd: 0.054, dmg: 1.4, rng: 2.5, c1: 0x451a03, c2: 0x090d16, belly: 0x78350f, body: "ape", scale: 1.26 }
  ],
  "22. Volcanic & Magma": [
    { id: "pyrorex", name: "Pyro Rex", hp: 315, spd: 0.056, dmg: 1.35, rng: 7.4, ranged: "fire", c1: 0xef4444, c2: 0x7f1d1d, belly: 0xfef08a, body: "biped", spines: true, scale: 1.28 },
    { id: "cinder", name: "Cinder Wolf", hp: 215, spd: 0.08, dmg: 1.15, rng: 2.2, c1: 0x292524, c2: 0x9a3412, belly: 0xf97316, body: "quad", scale: 1.1 },
    { id: "molten", name: "Molten Kong", hp: 385, spd: 0.048, dmg: 1.65, rng: 2.8, c1: 0x1c1917, c2: 0x7c2d12, belly: 0xfb923c, body: "ape", armor: true, scale: 1.36 },
    { id: "ember", name: "Ember Drake", hp: 245, spd: 0.056, dmg: 1.1, rng: 7.8, ranged: "fire", c1: 0xf97316, c2: 0x450a0a, belly: 0xfef9c3, body: "biped", wings: true, scale: 1.2 },
    { id: "basalt", name: "Basalt Rhino", hp: 350, spd: 0.056, dmg: 1.35, rng: 2.6, c1: 0x18181b, c2: 0x3f3f46, belly: 0xf97316, body: "quad", horn: 1, armor: true, scale: 1.26 }
  ],
  "23. Royal & Armored": [
    { id: "knight", name: "Plate Gorilla", hp: 330, spd: 0.052, dmg: 1.45, rng: 2.6, c1: 0x94a3b8, c2: 0x334155, belly: 0xe2e8f0, body: "ape", armor: true, scale: 1.25 },
    { id: "paladin", name: "Sun Lion", hp: 265, spd: 0.068, dmg: 1.3, rng: 2.4, c1: 0xfacc15, c2: 0xb45309, belly: 0xfef9c3, body: "quad", mane: true, armor: true, scale: 1.18 },
    { id: "vanguard", name: "Vanguard Tricera", hp: 365, spd: 0.05, dmg: 1.4, rng: 2.7, c1: 0x64748b, c2: 0x1e293b, belly: 0xfde047, body: "quad", horn: 3, armor: true, scale: 1.28 },
    { id: "warden", name: "Warden Bear", hp: 335, spd: 0.05, dmg: 1.4, rng: 2.5, c1: 0x475569, c2: 0x0f172a, belly: 0x38bdf8, body: "ape", armor: true, scale: 1.24 },
    { id: "champion", name: "Champion Drake", hp: 290, spd: 0.056, dmg: 1.2, rng: 8.0, ranged: "bolt", c1: 0xeab308, c2: 0x1e293b, belly: 0xffffff, body: "biped", wings: true, armor: true, scale: 1.26 }
  ],
  "24. Bosses & Legends": [
    { id: "godrex", name: "Omega T-Rex", hp: 480, spd: 0.054, dmg: 1.85, rng: 2.9, c1: 0xdc2626, c2: 0x111827, belly: 0xfef08a, body: "biped", wings: true, spines: true, scale: 1.45 },
    { id: "elderdrag", name: "Elder Dragon", hp: 450, spd: 0.054, dmg: 1.45, rng: 8.5, ranged: "fire", c1: 0xb91c1c, c2: 0x450a0a, belly: 0xfde047, body: "biped", wings: true, crests: true, scale: 1.42 },
    { id: "titankong", name: "Apex Kong", hp: 490, spd: 0.052, dmg: 1.9, rng: 3.0, c1: 0x312e81, c2: 0x090d16, belly: 0xfacc15, body: "ape", armor: true, crests: true, scale: 1.46 },
    { id: "ancientsp", name: "Leviathan Spino", hp: 470, spd: 0.05, dmg: 1.8, rng: 2.9, c1: 0x0284c7, c2: 0x082f49, belly: 0x7dd3fc, body: "biped", spines: true, scale: 1.44 },
    { id: "worldgolem", name: "World Golem", hp: 520, spd: 0.036, dmg: 1.95, rng: 3.1, c1: 0x1e293b, c2: 0x090d16, belly: 0xf97316, body: "ape", armor: true, spines: true, scale: 1.48 }
  ]
};

const ALL_ANIMALS = {};
Object.values(CATEGORIES).flat().forEach