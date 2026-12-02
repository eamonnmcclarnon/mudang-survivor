(function() {
"use strict";

// --- constants.js ---
// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - CONSTANTS & CONFIGURATION
// ============================================================================
const GAME_CONFIG = {
  CANVAS_WIDTH: 1280,
  CANVAS_HEIGHT: 720,
  TARGET_FPS: 60,
  SPATIAL_GRID_CELL_SIZE: 96,
  RUN_TIME_LIMIT_SECONDS: 15 * 60, // 15 minute run
  BASE_XP_TO_LEVEL: 10,
  XP_SCALING: 1.22,
  PICKUP_ATTRACT_SPEED: 520,
};

// ----------------------------------------------------------------------------
// COLOR PALETTES (Authentic Korean Dancheong & Occult Spirit Tones)
// ----------------------------------------------------------------------------
const PALETTE = {
  // Dancheong Core
  VERMILION: '#e63946',
  CRIMSON: '#9e1b23',
  INDIGO: '#1d3557',
  ROYAL_BLUE: '#2a6f97',
  CELADON: '#48cae4',
  JADE_GREEN: '#2d6a4f',
  FOREST_GREEN: '#1b4332',
  GOLD: '#ffb703',
  PALE_GOLD: '#fef08a',
  WHITE: '#f8f9fa',
  PAPER_WHITE: '#f4ede2',
  INK_BLACK: '#111315',
  DARK_WOOD: '#3d2617',
  
  // Spirit Occult
  FOXFIRE_CYAN: '#00f5d4',
  GHOST_PALE: '#d8e2dc',
  PURPLE_HAZE: '#7209b7',
  CURSE_MAGENTA: '#b5179e',
  DOKKAEBI_ORANGE: '#f77f00',
  CINNABAR_YELLOW: '#ffd166',
  BLOOD_RED: '#b7094c',
};

// ----------------------------------------------------------------------------
// CHARACTERS ROSTER (6 Distinct Exorcists / Shamans)
// ----------------------------------------------------------------------------
const CHARACTERS = [
  {
    id: 'aegisshi',
    name: 'Aegisshi Mudang (애기씨 무당)',
    title: 'The Young Shaman',
    desc: 'Blessed by child mountain spirits. Her sacred bells chime with pure harmonic energy that naturally draws soul essence.',
    portrait: 'char_aegisshi',
    startingWeapon: 'spirit_bells',
    stats: {
      maxHp: 100,
      hpRegen: 0.2,
      damageMult: 1.0,
      areaMult: 1.1,
      speedMult: 1.05,
      cooldownMult: 0.95,
      projCount: 0,
      armor: 0,
      dodgeChance: 0.05,
      critChance: 0.08,
      critMult: 1.5,
      magnetMult: 1.35,
      luckMult: 1.2,
      xpMult: 1.15,
    },
    unlocked: true,
    unlockDesc: 'Available from the beginning.',
  },
  {
    id: 'baksu',
    name: 'Baksu Demon-Bane (박수 무당)',
    title: 'Fierce Exorcist Priest',
    desc: 'A martial shaman clad in ritual warrior robes. Slices evil spirits to splinters with his peachwood blade.',
    portrait: 'char_baksu',
    startingWeapon: 'peachwood_blade',
    stats: {
      maxHp: 140,
      hpRegen: 0.4,
      damageMult: 1.3,
      areaMult: 1.15,
      speedMult: 0.92,
      cooldownMult: 1.0,
      projCount: 0,
      armor: 2,
      dodgeChance: 0.0,
      critChance: 0.12,
      critMult: 1.6,
      magnetMult: 1.0,
      luckMult: 1.0,
      xpMult: 1.0,
    },
    unlocked: false,
    unlockType: 'total_kills',
    unlockThreshold: 500,
    unlockDesc: 'Exorcise 500 malicious spirits in total.',
  },
  {
    id: 'talchum',
    name: 'Talchum Dancer (탈춤 광대)',
    title: 'Masked Spirit Acrobat',
    desc: 'Wears the laughing Hahoetal mask. Twirls through swarms with breezy grace, unleashing razor wind fan cuts.',
    portrait: 'char_talchum',
    startingWeapon: 'divine_fan',
    stats: {
      maxHp: 90,
      hpRegen: 0.1,
      damageMult: 0.95,
      areaMult: 1.0,
      speedMult: 1.25,
      cooldownMult: 0.9,
      projCount: 1,
      armor: 0,
      dodgeChance: 0.2,
      critChance: 0.15,
      critMult: 1.7,
      magnetMult: 1.1,
      luckMult: 1.1,
      xpMult: 1.05,
    },
    unlocked: false,
    unlockType: 'reach_level',
    unlockThreshold: 15,
    unlockDesc: 'Reach Player Level 15 in a single run.',
  },
  {
    id: 'pansu',
    name: 'Pansu Diviner (판수 점술사)',
    title: 'Blind Astrologer',
    desc: 'Though blindfolded, he hears the cosmic hum. His reverberating thunder gong shatters evil wards and ruptures spirits.',
    portrait: 'char_pansu',
    startingWeapon: 'thunder_gong',
    stats: {
      maxHp: 80,
      hpRegen: 0.0,
      damageMult: 1.2,
      areaMult: 1.35,
      speedMult: 0.95,
      cooldownMult: 0.82,
      projCount: 0,
      armor: 0,
      dodgeChance: 0.05,
      critChance: 0.1,
      critMult: 1.5,
      magnetMult: 1.2,
      luckMult: 1.0,
      xpMult: 1.1,
    },
    unlocked: false,
    unlockType: 'survival_time',
    unlockThreshold: 480, // 8 minutes
    unlockDesc: 'Survive for at least 8 minutes in a single run.',
  },
  {
    id: 'sanshin_dosa',
    name: 'Sanshin Dosa (산신 도사)',
    title: 'Mountain Hermit',
    desc: 'Communed with ancient tiger spirits on Mount Baekdu. Encircles himself with crackling blue Dokkaebi foxfire.',
    portrait: 'char_dosa',
    startingWeapon: 'dokkaebi_fire',
    stats: {
      maxHp: 120,
      hpRegen: 1.5,
      damageMult: 1.1,
      areaMult: 1.05,
      speedMult: 1.0,
      cooldownMult: 1.0,
      projCount: 1,
      armor: 1,
      dodgeChance: 0.08,
      critChance: 0.1,
      critMult: 1.5,
      magnetMult: 1.0,
      luckMult: 1.15,
      xpMult: 1.0,
    },
    unlocked: false,
    unlockType: 'total_jade',
    unlockThreshold: 1500,
    unlockDesc: 'Gather 1,500 Spirit Jade across all runs.',
  },
  {
    id: 'astronomer',
    name: 'Gwansanggam (관상감 학자)',
    title: 'Royal Astrologer',
    desc: 'Imperial court diviner. Hurls cinnabar constellation talismans that detonate in blazing celestial geometry.',
    portrait: 'char_astronomer',
    startingWeapon: 'cinnabar_talismans',
    stats: {
      maxHp: 100,
      hpRegen: 0.2,
      damageMult: 1.15,
      areaMult: 1.1,
      speedMult: 1.05,
      cooldownMult: 0.92,
      projCount: 1,
      armor: 1,
      dodgeChance: 0.1,
      critChance: 0.25,
      critMult: 2.2,
      magnetMult: 1.15,
      luckMult: 1.3,
      xpMult: 1.1,
    },
    unlocked: false,
    unlockType: 'defeat_grim_reaper',
    unlockThreshold: 1,
    unlockDesc: 'Vanquish the Joseon Grim Reaper (Jeoseung Saja).',
  },
];

// ----------------------------------------------------------------------------
// WEAPONS DEFINITIONS (Base + Supreme Evolutions)
// ----------------------------------------------------------------------------
const WEAPONS = {
  spirit_bells: {
    id: 'spirit_bells',
    name: 'Spirit Bells (령방울)',
    icon: 'icon_bells',
    type: 'nova',
    desc: 'Periodically rings, sending expanding golden chime shockwaves damaging all nearby spirits.',
    evolutionPartner: 'jade_magatama',
    evolutionWeapon: 'nine_divine_chimes',
    baseStats: {
      damage: 18,
      cooldown: 1.8,
      radius: 90,
      speed: 180,
      duration: 0.45,
      projCount: 1,
      knockback: 120,
    },
    levels: [
      { desc: 'Rings out shockwaves damaging nearby enemies.' },
      { damage: 24, radius: 105, desc: '+6 Damage, +15% Radius' },
      { cooldown: 1.5, projCount: 2, desc: '-0.3s Cooldown, +1 Shockwave echo' },
      { damage: 32, radius: 125, knockback: 160, desc: '+8 Damage, +20% Radius, More Knockback' },
      { cooldown: 1.25, projCount: 3, desc: '-0.25s Cooldown, +1 Shockwave echo' },
      { damage: 45, radius: 150, desc: '+13 Damage, +20% Radius' },
      { cooldown: 1.0, projCount: 4, desc: '-0.25s Cooldown, +1 Shockwave echo' },
      { damage: 60, radius: 180, knockback: 220, desc: '+15 Damage, +20% Radius, Stun effect' },
    ],
  },

  peachwood_blade: {
    id: 'peachwood_blade',
    name: 'Peachwood Blade (벽사목검)',
    icon: 'icon_sword',
    type: 'slash',
    desc: 'Slices in front and behind with holy demon-repelling wood, pushing foes back.',
    evolutionPartner: 'tiger_amulet',
    evolutionWeapon: 'seven_star_sword',
    baseStats: {
      damage: 28,
      cooldown: 1.4,
      range: 110,
      arc: Math.PI * 0.75,
      projCount: 1,
      knockback: 200,
      pierce: 999,
    },
    levels: [
      { desc: 'Wide holy slash in facing direction.' },
      { damage: 38, range: 125, desc: '+10 Damage, +15% Reach' },
      { cooldown: 1.2, projCount: 2, desc: '-0.2s Cooldown, Slashes behind too' },
      { damage: 52, range: 140, knockback: 260, desc: '+14 Damage, Heavy knockback' },
      { cooldown: 1.0, projCount: 3, desc: '-0.2s Cooldown, 3 consecutive swings' },
      { damage: 70, range: 160, desc: '+18 Damage, +15% Reach' },
      { cooldown: 0.85, projCount: 4, desc: '-0.15s Cooldown, Quad strike' },
      { damage: 95, range: 185, knockback: 320, desc: '+25 Damage, Inflicts Holy Burn' },
    ],
  },

  divine_fan: {
    id: 'divine_fan',
    name: 'Five-Color Fan (오방선)',
    icon: 'icon_fan',
    type: 'spread_projectile',
    desc: 'Fans out razor-sharp jade wind cutters that pierce multiple spirits.',
    evolutionPartner: 'silk_ribbon',
    evolutionWeapon: 'typhoon_five_gods',
    baseStats: {
      damage: 15,
      cooldown: 1.2,
      speed: 360,
      projCount: 3,
      spreadAngle: 0.45,
      pierce: 2,
      knockback: 70,
    },
    levels: [
      { desc: 'Fires 3 piercing wind cutters.' },
      { damage: 20, projCount: 4, desc: '+5 Damage, +1 Wind cutter' },
      { speed: 420, pierce: 3, desc: '+15% Flight speed, +1 Pierce' },
      { damage: 28, projCount: 5, desc: '+8 Damage, +1 Wind cutter' },
      { cooldown: 0.95, pierce: 4, desc: '-0.25s Cooldown, +1 Pierce' },
      { damage: 38, projCount: 6, desc: '+10 Damage, +1 Wind cutter' },
      { speed: 500, pierce: 5, desc: '+20% Speed, +1 Pierce' },
      { damage: 50, projCount: 8, cooldown: 0.75, desc: '+12 Damage, +2 Wind cutters, -0.2s Cooldown' },
    ],
  },

  cinnabar_talismans: {
    id: 'cinnabar_talismans',
    name: 'Cinnabar Talismans (주사부적)',
    icon: 'icon_talisman',
    type: 'homing_explosive',
    desc: 'Flings yellow talismans inscribed with cinnabar that seek out spirits and burst.',
    evolutionPartner: 'incense_burner',
    evolutionWeapon: 'grand_binding_seal',
    baseStats: {
      damage: 25,
      cooldown: 1.6,
      speed: 280,
      projCount: 2,
      blastRadius: 65,
      knockback: 90,
    },
    levels: [
      { desc: 'Flings 2 homing talismans that burst on impact.' },
      { damage: 34, blastRadius: 75, desc: '+9 Damage, +15% Blast Area' },
      { projCount: 3, cooldown: 1.4, desc: '+1 Talisman, -0.2s Cooldown' },
      { damage: 46, blastRadius: 90, desc: '+12 Damage, +20% Blast Area' },
      { projCount: 4, speed: 330, desc: '+1 Talisman, Faster flight' },
      { damage: 60, cooldown: 1.15, desc: '+14 Damage, -0.25s Cooldown' },
      { projCount: 5, blastRadius: 110, desc: '+1 Talisman, +20% Blast Area' },
      { damage: 85, projCount: 6, cooldown: 0.95, desc: '+25 Damage, +1 Talisman, Cluster explosions' },
    ],
  },

  dokkaebi_fire: {
    id: 'dokkaebi_fire',
    name: 'Dokkaebi Foxfire (도깨비불)',
    icon: 'icon_foxfire',
    type: 'orbital',
    desc: 'Orbits cyan ghost fire orbs around you, incinerating spirits on contact.',
    evolutionPartner: 'ginseng_root',
    evolutionWeapon: 'azure_inferno_urn',
    baseStats: {
      damage: 16,
      orbitCount: 2,
      orbitRadius: 95,
      orbitSpeed: 3.2,
      burnRate: 0.4,
    },
    levels: [
      { desc: '2 cyan fireballs orbit the shaman.' },
      { damage: 22, orbitRadius: 105, desc: '+6 Damage, +10% Orbit Radius' },
      { orbitCount: 3, orbitSpeed: 3.8, desc: '+1 Orbiting Fireball, Faster spin' },
      { damage: 30, burnRate: 0.3, desc: '+8 Damage, Faster hit tick rate' },
      { orbitCount: 4, orbitRadius: 115, desc: '+1 Orbiting Fireball, +10% Orbit Radius' },
      { damage: 40, orbitSpeed: 4.5, desc: '+10 Damage, Faster spin' },
      { orbitCount: 5, desc: '+1 Orbiting Fireball' },
      { damage: 55, orbitCount: 6, orbitSpeed: 5.5, desc: '+15 Damage, +1 Fireball, Dense fire barrier' },
    ],
  },

  thunder_gong: {
    id: 'thunder_gong',
    name: 'Thunder Gong (벽력징)',
    icon: 'icon_gong',
    type: 'screen_quake',
    desc: 'Strikes a massive brass gong, calling heavenly thunder down on random clusters of enemies.',
    evolutionPartner: 'prayer_beads',
    evolutionWeapon: 'dragon_thunder_wrath',
    baseStats: {
      damage: 40,
      cooldown: 2.2,
      strikeCount: 2,
      strikeRadius: 75,
      stunDuration: 0.6,
    },
    levels: [
      { desc: 'Calls 2 thunder strikes that stun spirits.' },
      { damage: 55, strikeRadius: 85, desc: '+15 Damage, +15% Strike Radius' },
      { cooldown: 1.9, strikeCount: 3, desc: '-0.3s Cooldown, +1 Strike' },
      { damage: 75, stunDuration: 0.8, desc: '+20 Damage, +0.2s Stun time' },
      { strikeCount: 4, strikeRadius: 100, desc: '+1 Strike, +15% Strike Radius' },
      { damage: 105, cooldown: 1.6, desc: '+30 Damage, -0.3s Cooldown' },
      { strikeCount: 5, stunDuration: 1.0, desc: '+1 Strike, Longer Stun' },
      { damage: 150, strikeCount: 7, cooldown: 1.3, desc: '+45 Damage, +2 Strikes, Cataclysmic Lightning' },
    ],
  },

  sacred_salt: {
    id: 'sacred_salt',
    name: 'Purifying Salt (소금 뿌리기)',
    icon: 'icon_salt',
    type: 'ground_hazard',
    desc: 'Tosses handfuls of blessed sea salt that form burning consecrated zones on the ground.',
    evolutionPartner: 'turtle_shield',
    evolutionWeapon: 'purifying_salt_barrier',
    baseStats: {
      damage: 12,
      cooldown: 1.8,
      puddleCount: 2,
      puddleRadius: 60,
      duration: 3.5,
      slowMult: 0.6,
    },
    levels: [
      { desc: 'Creates 2 purifying salt zones that burn and slow spirits.' },
      { damage: 17, puddleRadius: 70, desc: '+5 Damage, +15% Salt Zone Size' },
      { puddleCount: 3, duration: 4.2, desc: '+1 Salt Pile, +0.7s Duration' },
      { damage: 24, puddleRadius: 80, desc: '+7 Damage, +15% Salt Zone Size' },
      { cooldown: 1.4, puddleCount: 4, desc: '-0.4s Cooldown, +1 Salt Pile' },
      { damage: 32, duration: 5.0, desc: '+8 Damage, Longer Duration' },
      { puddleCount: 5, puddleRadius: 95, desc: '+1 Salt Pile, +20% Salt Zone Size' },
      { damage: 45, puddleCount: 6, slowMult: 0.4, desc: '+13 Damage, 60% Spirit Slowdown' },
    ],
  },

  celestial_mirror: {
    id: 'celestial_mirror',
    name: 'Celestial Mirror (명도경)',
    icon: 'icon_mirror',
    type: 'beam_laser',
    desc: 'Reflects sacred sunlight beam directly into the strongest spirits on screen.',
    evolutionPartner: 'brass_coin',
    evolutionWeapon: 'sun_moon_death_ray',
    baseStats: {
      damage: 35,
      cooldown: 2.0,
      beamCount: 1,
      duration: 0.8,
      width: 18,
    },
    levels: [
      { desc: 'Fires 1 piercing sun beam at nearest enemy.' },
      { damage: 48, width: 22, desc: '+13 Damage, Wider Beam' },
      { cooldown: 1.6, beamCount: 2, desc: '-0.4s Cooldown, +1 Sun Beam' },
      { damage: 65, duration: 1.0, desc: '+17 Damage, Longer Beam Duration' },
      { beamCount: 3, width: 26, desc: '+1 Sun Beam, Wider Beam' },
      { damage: 88, cooldown: 1.3, desc: '+23 Damage, -0.3s Cooldown' },
      { beamCount: 4, duration: 1.2, desc: '+1 Sun Beam, Longer Duration' },
      { damage: 120, beamCount: 5, width: 34, desc: '+32 Damage, +1 Beam, Incinerates everything' },
    ],
  },

  // --------------------------------------------------------------------------
  // SUPREME EVOLUTIONS (Evolved Weapons - unlocked at Lv 8 weapon + passive)
  // --------------------------------------------------------------------------
  nine_divine_chimes: {
    id: 'nine_divine_chimes',
    name: 'Nine Divine Chimes (구령방울)',
    icon: 'icon_nine_chimes',
    isEvolved: true,
    type: 'permanent_aura',
    desc: 'SUPREME RELIC: Constant resonance of nine celestial bells. Continuously stuns and vaporizes all surrounding spirits.',
    baseStats: {
      damage: 90,
      tickRate: 0.25,
      radius: 240,
      knockback: 180,
    },
  },

  seven_star_sword: {
    id: 'seven_star_sword',
    name: 'Seven-Star Sword (칠성검)',
    icon: 'icon_seven_star_sword',
    isEvolved: true,
    type: 'blade_vortex',
    desc: 'SUPREME RELIC: An impenetrable 360-degree whirlwind of celestial peachwood blades orbiting and slashing continuously.',
    baseStats: {
      damage: 130,
      cooldown: 0.5,
      range: 220,
      knockback: 350,
      pierce: 999,
    },
  },

  typhoon_five_gods: {
    id: 'typhoon_five_gods',
    name: 'Typhoon of Five Gods (오방신풍)',
    icon: 'icon_typhoon_fan',
    isEvolved: true,
    type: 'persistent_cyclone',
    desc: 'SUPREME RELIC: Summons 4 massive piercing elemental typhoons that wander the battlefield sucking in and shredding spirits.',
    baseStats: {
      damage: 75,
      cooldown: 1.5,
      speed: 180,
      cycloneCount: 4,
      radius: 120,
      duration: 6.0,
      pierce: 999,
    },
  },

  grand_binding_seal: {
    id: 'grand_binding_seal',
    name: 'Grand Binding Seal (천지결계부)',
    icon: 'icon_grand_seal',
    isEvolved: true,
    type: 'chain_explosion',
    desc: 'SUPREME RELIC: Carpet bombs the battlefield with holy seals that trigger devastating chain-reaction nuclear holy blasts.',
    baseStats: {
      damage: 140,
      cooldown: 1.0,
      projCount: 8,
      blastRadius: 140,
      chainExplosion: true,
    },
  },

  azure_inferno_urn: {
    id: 'azure_inferno_urn',
    name: 'Azure Inferno Urn (청화 도깨비로)',
    icon: 'icon_azure_urn',
    isEvolved: true,
    type: 'dense_inferno',
    desc: 'SUPREME RELIC: Dual rotating rings of 10 intense blue dokkaebi flames that unleash homing spirit dragon comets.',
    baseStats: {
      damage: 85,
      orbitCount: 10,
      orbitRadius: 130,
      orbitSpeed: 6.5,
      cometInterval: 0.6,
      cometDamage: 120,
    },
  },

  dragon_thunder_wrath: {
    id: 'dragon_thunder_wrath',
    name: 'Dragon King’s Thunder (용왕 뇌전)',
    icon: 'icon_dragon_gong',
    isEvolved: true,
    type: 'cataclysm_lightning',
    desc: 'SUPREME RELIC: Non-stop apocalyptic dragon lightning strikes rain from the heavens, electrifying the entire screen.',
    baseStats: {
      damage: 220,
      cooldown: 0.6,
      strikeCount: 6,
      strikeRadius: 110,
      stunDuration: 1.2,
    },
  },

  purifying_salt_barrier: {
    id: 'purifying_salt_barrier',
    name: 'Purifying Barrier (금줄 결계)',
    icon: 'icon_salt_barrier',
    isEvolved: true,
    type: 'sacred_barrier',
    desc: 'SUPREME RELIC: A permanent sacred Geumjul rope & salt ring around the Shaman. Foes entering take massive continuous damage.',
    baseStats: {
      damage: 80,
      tickRate: 0.2,
      radius: 160,
      slowMult: 0.2,
    },
  },

  sun_moon_death_ray: {
    id: 'sun_moon_death_ray',
    name: 'Sun & Moon Mirror (태양일월경)',
    icon: 'icon_sun_moon_mirror',
    isEvolved: true,
    type: 'orbital_death_ray',
    desc: 'SUPREME RELIC: Twin colossal orbital beams of pure solar and lunar wrath sweep across the battlefield, instantly disintegrating spirits.',
    baseStats: {
      damage: 240,
      cooldown: 0.8,
      beamCount: 3,
      duration: 1.5,
      width: 45,
    },
  },
};

// ----------------------------------------------------------------------------
// PASSIVE RELICS (In-Run level up perks, 5 ranks each)
// ----------------------------------------------------------------------------
const PASSIVES = {
  jade_magatama: {
    id: 'jade_magatama',
    name: 'Jade Magatama (곡옥)',
    icon: 'icon_magatama',
    desc: 'Ancient Korean curved jade. Increases spirit orb pickup attraction distance by 15% per rank.',
    maxLevel: 5,
    statBonus: { magnetMult: 0.15 },
  },
  silk_ribbon: {
    id: 'silk_ribbon',
    name: 'Five-Color Ribbon (오색천)',
    icon: 'icon_ribbon',
    desc: 'Flowing shamanic silk ribbons. Increases movement speed by 8% per rank.',
    maxLevel: 5,
    statBonus: { speedMult: 0.08 },
  },
  tiger_amulet: {
    id: 'tiger_amulet',
    name: 'Tiger Tooth Amulet (호랑이 부적)',
    icon: 'icon_tiger',
    desc: 'Imbued with mountain tiger spirit. Increases all attack damage by 12% per rank.',
    maxLevel: 5,
    statBonus: { damageMult: 0.12 },
  },
  incense_burner: {
    id: 'incense_burner',
    name: 'Sacred Incense Burner (청동 향로)',
    icon: 'icon_burner',
    desc: 'Aromatic sandalwood smoke expands the area of all attacks and spells by 10% per rank.',
    maxLevel: 5,
    statBonus: { areaMult: 0.10 },
  },
  prayer_beads: {
    id: 'prayer_beads',
    name: 'Peachwood Rosary (벽사 염주)',
    icon: 'icon_rosary',
    desc: 'Blessed prayer beads. Reduces weapon cooldowns by 7% per rank.',
    maxLevel: 5,
    statBonus: { cooldownMult: -0.07 },
  },
  turtle_shield: {
    id: 'turtle_shield',
    name: 'Black Tortoise Shell (현무갑)',
    icon: 'icon_turtle',
    desc: 'Shell of the mythical guardian of the North. Adds +1 Armor and 5% damage mitigation per rank.',
    maxLevel: 5,
    statBonus: { armor: 1 },
  },
  ginseng_root: {
    id: 'ginseng_root',
    name: 'Thousand-Year Ginseng (천년 산삼)',
    icon: 'icon_ginseng',
    desc: 'Miraculous wild ginseng root. Increases Max HP by +25 and grants +0.5 HP regen/sec per rank.',
    maxLevel: 5,
    statBonus: { maxHp: 25, hpRegen: 0.5 },
  },
  brass_coin: {
    id: 'brass_coin',
    name: 'Sangpyeong Tongbo (상평통보)',
    icon: 'icon_coin',
    desc: 'Joseon dynasty brass currency. Increases Spirit Jade and Gold discovery by 25% per rank.',
    maxLevel: 5,
    statBonus: { luckMult: 0.1, jadeMult: 0.25 },
  },
};

// ----------------------------------------------------------------------------
// CODEX META-UPGRADES (4 Tabs, 24 Multi-Rank Persistent Upgrades)
// ----------------------------------------------------------------------------
const CODEX_UPGRADES = [
  // --------------------------------------------------------------------------
  // TAB 1: 신구전 (Armory of Sacred Implements)
  // --------------------------------------------------------------------------
  {
    id: 'armory_might',
    tab: 'armory',
    name: 'Sacred Smite (신성한 일격)',
    desc: 'Infuse weapons with holy spiritual power. Increases overall weapon damage by +6% per rank.',
    maxRank: 10,
    baseCost: 100,
    costScaling: 1.45,
    statKey: 'damageMult',
    bonusPerRank: 0.06,
    icon: 'icon_upgrade_might',
  },
  {
    id: 'armory_scope',
    tab: 'armory',
    name: 'Spiritual Resonance (영적 공명)',
    desc: 'Expands the strike area and blast radius of all exorcism tools by +6% per rank.',
    maxRank: 10,
    baseCost: 120,
    costScaling: 1.4,
    statKey: 'areaMult',
    bonusPerRank: 0.06,
    icon: 'icon_upgrade_scope',
  },
  {
    id: 'armory_velocity',
    tab: 'armory',
    name: 'East Wind Flight (동풍의 가속)',
    desc: 'Talismans and wind blades fly +8% faster per rank.',
    maxRank: 8,
    baseCost: 80,
    costScaling: 1.35,
    statKey: 'projSpeedMult',
    bonusPerRank: 0.08,
    icon: 'icon_upgrade_velocity',
  },
  {
    id: 'armory_multicast',
    tab: 'armory',
    name: 'Multi-Invocation (분신 다중 투척)',
    desc: 'Grants +1 additional projectile to all projectile and multi-spawn weapons.',
    maxRank: 3,
    baseCost: 800,
    costScaling: 2.5,
    statKey: 'projCount',
    bonusPerRank: 1,
    icon: 'icon_upgrade_multicast',
  },
  {
    id: 'armory_repel',
    tab: 'armory',
    name: 'Banishment Wave (벽사 척력)',
    desc: 'Pushes evil spirits back with +15% stronger knockback force per rank.',
    maxRank: 5,
    baseCost: 150,
    costScaling: 1.4,
    statKey: 'knockbackMult',
    bonusPerRank: 0.15,
    icon: 'icon_upgrade_repel',
  },
  {
    id: 'armory_crit_rate',
    tab: 'armory',
    name: 'Third Eye Gaze (심안 개안)',
    desc: 'Discerns the vital spiritual weak points. +3% Critical Hit Chance per rank.',
    maxRank: 10,
    baseCost: 180,
    costScaling: 1.5,
    statKey: 'critChance',
    bonusPerRank: 0.03,
    icon: 'icon_upgrade_crit_rate',
  },
  {
    id: 'armory_crit_dmg',
    tab: 'armory',
    name: 'Rending Strike (파사의 일격)',
    desc: 'Critical strikes deal +25% increased damage multiplier per rank.',
    maxRank: 5,
    baseCost: 250,
    costScaling: 1.6,
    statKey: 'critMult',
    bonusPerRank: 0.25,
    icon: 'icon_upgrade_crit_dmg',
  },

  // --------------------------------------------------------------------------
  // TAB 2: 신체단련 (Spiritual Vessel & Ki Cultivation)
  // --------------------------------------------------------------------------
  {
    id: 'vessel_vitality',
    tab: 'vessel',
    name: 'Primordial Danjeon (단전 강화)',
    desc: 'Deepens the lower spiritual reservoir. Increases Max Health by +15 per rank.',
    maxRank: 10,
    baseCost: 100,
    costScaling: 1.35,
    statKey: 'maxHp',
    bonusPerRank: 15,
    icon: 'icon_upgrade_vitality',
  },
  {
    id: 'vessel_regen',
    tab: 'vessel',
    name: 'Pine Tree Breath (솔바람 조식법)',
    desc: 'Meditative breathing regenerates +0.3 HP per second per rank.',
    maxRank: 10,
    baseCost: 160,
    costScaling: 1.45,
    statKey: 'hpRegen',
    bonusPerRank: 0.3,
    icon: 'icon_upgrade_regen',
  },
  {
    id: 'vessel_iron_body',
    tab: 'vessel',
    name: 'Golden Bell Armor (금종조신)',
    desc: 'Hardens skin against spiritual claws. Grants +1 base Armor per rank.',
    maxRank: 8,
    baseCost: 220,
    costScaling: 1.55,
    statKey: 'armor',
    bonusPerRank: 1,
    icon: 'icon_upgrade_iron_body',
  },
  {
    id: 'vessel_swift_step',
    tab: 'vessel',
    name: 'Cloud Walking (축지법)',
    desc: 'Mastery of earth-folding footwork. Increases movement speed by +4% per rank.',
    maxRank: 8,
    baseCost: 90,
    costScaling: 1.35,
    statKey: 'speedMult',
    bonusPerRank: 0.04,
    icon: 'icon_upgrade_swift_step',
  },
  {
    id: 'vessel_evasion',
    tab: 'vessel',
    name: 'Ghostly Slip (귀신 흘리기)',
    desc: 'Phase through incoming physical spirit strikes. +3% Dodge chance per rank.',
    maxRank: 5,
    baseCost: 300,
    costScaling: 1.7,
    statKey: 'dodgeChance',
    bonusPerRank: 0.03,
    icon: 'icon_upgrade_evasion',
  },
  {
    id: 'vessel_grace_period',
    tab: 'vessel',
    name: 'Aegis of the Sun (일월 수호령)',
    desc: 'Increases invulnerability duration after taking damage by +0.15s per rank.',
    maxRank: 5,
    baseCost: 200,
    costScaling: 1.5,
    statKey: 'invulnTime',
    bonusPerRank: 0.15,
    icon: 'icon_upgrade_grace_period',
  },

  // --------------------------------------------------------------------------
  // TAB 3: 강신 & 신력 (Divine Rites & Incantations)
  // --------------------------------------------------------------------------
  {
    id: 'rites_haste',
    tab: 'rites',
    name: 'Trance Cadence (신명 굿가락)',
    desc: 'Accelerates ritual pace. Reduces weapon cooldowns by 3.5% per rank.',
    maxRank: 10,
    baseCost: 150,
    costScaling: 1.45,
    statKey: 'cooldownMult',
    bonusPerRank: -0.035,
    icon: 'icon_upgrade_haste',
  },
  {
    id: 'rites_lingering',
    tab: 'rites',
    name: 'Lingering Incense (향연 지속)',
    desc: 'Extends ground hazard and spell active durations by +10% per rank.',
    maxRank: 8,
    baseCost: 110,
    costScaling: 1.35,
    statKey: 'durationMult',
    bonusPerRank: 0.10,
    icon: 'icon_upgrade_lingering',
  },
  {
    id: 'rites_thorns',
    tab: 'rites',
    name: 'Spike of the Thorn Bush (엄나무 가시)',
    desc: 'Spirits that dare touch you suffer 25 holy retaliation damage per rank.',
    maxRank: 5,
    baseCost: 140,
    costScaling: 1.4,
    statKey: 'thornsDmg',
    bonusPerRank: 25,
    icon: 'icon_upgrade_thorns',
  },
  {
    id: 'rites_harvest',
    tab: 'rites',
    name: 'Soul Communion (영혼 천도)',
    desc: 'Reaping departed souls grants +6% bonus XP from all orbs per rank.',
    maxRank: 10,
    baseCost: 130,
    costScaling: 1.4,
    statKey: 'xpMult',
    bonusPerRank: 0.06,
    icon: 'icon_upgrade_harvest',
  },
  {
    id: 'rites_magnetism',
    tab: 'rites',
    name: 'Celestial Attraction (천기 인력)',
    desc: 'Expands the spirit soul magnet pickup distance by +12% per rank.',
    maxRank: 10,
    baseCost: 90,
    costScaling: 1.35,
    statKey: 'magnetMult',
    bonusPerRank: 0.12,
    icon: 'icon_upgrade_magnetism',
  },
  {
    id: 'rites_curse',
    tab: 'rites',
    name: 'Curse of Sins (원혼의 낙인)',
    desc: 'Burns and slows inflict +15% more continuous damage per rank.',
    maxRank: 5,
    baseCost: 200,
    costScaling: 1.5,
    statKey: 'burnDmgMult',
    bonusPerRank: 0.15,
    icon: 'icon_upgrade_curse',
  },

  // --------------------------------------------------------------------------
  // TAB 4: 운명 & 벽사 (Karma, Fortune & Exorcism Masteries)
  // --------------------------------------------------------------------------
  {
    id: 'karma_jade_bounty',
    tab: 'karma',
    name: 'Prosperity Charm (재물 복채 부적)',
    desc: 'Defeated spirits yield +10% more Spirit Jade per rank for permanent upgrades.',
    maxRank: 10,
    baseCost: 120,
    costScaling: 1.4,
    statKey: 'jadeMult',
    bonusPerRank: 0.10,
    icon: 'icon_upgrade_jade_bounty',
  },
  {
    id: 'karma_auspice',
    tab: 'karma',
    name: 'Heaven’s Auspice (천운 가호)',
    desc: 'Increases luck by +6% per rank, boosting rare drops and chest quality.',
    maxRank: 8,
    baseCost: 150,
    costScaling: 1.45,
    statKey: 'luckMult',
    bonusPerRank: 0.06,
    icon: 'icon_upgrade_auspice',
  },
  {
    id: 'karma_divination',
    tab: 'karma',
    name: 'Divination Peach Toss (산가지 점괘)',
    desc: 'Grants +1 Reroll during level-up choices per run (per rank).',
    maxRank: 5,
    baseCost: 400,
    costScaling: 2.0,
    statKey: 'rerollCount',
    bonusPerRank: 1,
    icon: 'icon_upgrade_divination',
  },
  {
    id: 'karma_banishment',
    tab: 'karma',
    name: 'Exorcism Banishment (벽사 파사봉인)',
    desc: 'Grants +1 Banish to eliminate unwanted items from level-up pool (per rank).',
    maxRank: 5,
    baseCost: 350,
    costScaling: 2.0,
    statKey: 'banishCount',
    bonusPerRank: 1,
    icon: 'icon_upgrade_banishment',
  },
  {
    id: 'karma_rebirth',
    tab: 'karma',
    name: 'Rite of Rebirth (환생 천도재)',
    desc: 'Upon suffering fatal defeat, revive once with 60% HP and a holy blast! (+1 Revive per rank).',
    maxRank: 3,
    baseCost: 1500,
    costScaling: 3.0,
    statKey: 'revives',
    bonusPerRank: 1,
    icon: 'icon_upgrade_rebirth',
  },
  {
    id: 'karma_dokkaebi_bag',
    tab: 'karma',
    name: 'Dokkaebi Treasure Pouch (도깨비 재물포)',
    desc: 'Treasure chests drop +25% additional Spirit Jade and healing rice cakes per rank.',
    maxRank: 5,
    baseCost: 280,
    costScaling: 1.6,
    statKey: 'chestBonusMult',
    bonusPerRank: 0.25,
    icon: 'icon_upgrade_dokkaebi_bag',
  },
];

// ----------------------------------------------------------------------------
// ENEMY BESTIARY (Korean Folklore Spirits & Daemons)
// ----------------------------------------------------------------------------
const ENEMIES = {
  mulgwisin: {
    id: 'mulgwisin',
    name: 'Mulgwisin (물귀신)',
    title: 'Drowned Spirit',
    hp: 22,
    speed: 65,
    damage: 8,
    xp: 1,
    jade: 1,
    color: '#38b000',
    sprite: 'enemy_mulgwisin',
    size: 20,
  },
  dalgyal: {
    id: 'dalgyal',
    name: 'Dalgyal Gwisin (달걀귀신)',
    title: 'Faceless Egg Ghost',
    hp: 55,
    speed: 55,
    damage: 12,
    xp: 2,
    jade: 2,
    color: '#e9ecef',
    sprite: 'enemy_dalgyal',
    size: 22,
  },
  cheonyeo: {
    id: 'cheonyeo',
    name: 'Cheonyeo Gwisin (처녀귀신)',
    title: 'White Mourning Maiden Ghost',
    hp: 42,
    speed: 110,
    damage: 14,
    xp: 3,
    jade: 2,
    color: '#f8f9fa',
    sprite: 'enemy_cheonyeo',
    size: 22,
  },
  dokkaebi_grunt: {
    id: 'dokkaebi_grunt',
    name: 'Dokkaebi Clubber (도깨비 졸개)',
    title: 'Spiked Horned Goblin',
    hp: 95,
    speed: 75,
    damage: 18,
    xp: 4,
    jade: 4,
    color: '#e76f51',
    sprite: 'enemy_dokkaebi',
    size: 26,
  },
  gangsi: {
    id: 'gangsi',
    name: 'Joseon Gangsi (강시)',
    title: 'Hopping Sealed Corpse',
    hp: 180,
    speed: 50,
    jumpSpeed: 170,
    damage: 24,
    xp: 6,
    jade: 5,
    color: '#457b9d',
    sprite: 'enemy_gangsi',
    size: 28,
  },
  changui: {
    id: 'changui',
    name: 'Changui (창귀)',
    title: 'Tiger Thrall Ghost',
    hp: 120,
    speed: 135,
    damage: 22,
    xp: 6,
    jade: 6,
    color: '#f4a261',
    sprite: 'enemy_changui',
    size: 24,
  },
  dokkaebi_fire_caster: {
    id: 'dokkaebi_fire_caster',
    name: 'Dokkaebi Shaman (화염 도깨비)',
    title: 'Blue Flame Caster',
    hp: 210,
    speed: 70,
    damage: 26,
    xp: 8,
    jade: 8,
    color: '#00b4d8',
    sprite: 'enemy_fire_caster',
    size: 28,
    canCast: true,
  },

  // --------------------------------------------------------------------------
  // BOSSES
  // --------------------------------------------------------------------------
  boss_dokkaebi_king: {
    id: 'boss_dokkaebi_king',
    name: 'Great Dokkaebi King (도깨비 대왕)',
    title: 'Minute 3 Overlord',
    isBoss: true,
    hp: 3200,
    speed: 80,
    damage: 32,
    xp: 80,
    jade: 150,
    color: '#e63946',
    sprite: 'boss_dokkaebi_king',
    size: 52,
    chestType: 'gold',
  },
  boss_grim_reaper: {
    id: 'boss_grim_reaper',
    name: 'Jeoseung Saja (저승사자)',
    title: 'Minute 7 Emissary of the Netherworld',
    isBoss: true,
    hp: 8500,
    speed: 95,
    damage: 45,
    xp: 200,
    jade: 350,
    color: '#111315',
    sprite: 'boss_grim_reaper',
    size: 56,
    chestType: 'divine',
  },
  boss_gumiho: {
    id: 'boss_gumiho',
    name: 'Thousand-Year Gumiho (천년구미호)',
    title: 'Minute 12 Nine-Tailed Fox Empress',
    isBoss: true,
    hp: 24000,
    speed: 105,
    damage: 55,
    xp: 600,
    jade: 1000,
    color: '#f72585',
    sprite: 'boss_gumiho',
    size: 64,
    chestType: 'celestial',
  },
};


// --- sprites.js ---
// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - PROCEDURAL PIXEL ART GENERATOR
// Generates crisp, retro 16x16 / 24x24 / 32x32 pixel sprites into cached canvases
// ============================================================================
class SpriteManager {
  constructor() {
    this.cache = new Map();
    this.initAllSprites();
  }

  // Helper to create an offscreen pixel canvas
  createPixelCanvas(width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    return { canvas, ctx };
  }

  // Draw a grid of pixels from a palette and 2D array of string color keys
  drawPixelGrid(ctx, xOffset, yOffset, pixelSize, grid, colorMap) {
    for (let r = 0; r < grid.length; r++) {
      const row = grid[r];
      for (let c = 0; c < row.length; c++) {
        const key = row[c];
        if (key && key !== ' ' && key !== '.') {
          const color = colorMap[key];
          if (color) {
            ctx.fillStyle = color;
            ctx.fillRect(
              xOffset + c * pixelSize,
              yOffset + r * pixelSize,
              pixelSize,
              pixelSize
            );
          }
        }
      }
    }
  }

  // Get cached sprite by id
  get(id) {
    if (!id) return null;
    if (this.cache.has(id)) return this.cache.get(id);

    // Try with 'char_' prefix
    if (this.cache.has(`char_${id}`)) return this.cache.get(`char_${id}`);

    // Try stripping 'char_' prefix
    if (id.startsWith('char_') && this.cache.has(id.substring(5))) {
      return this.cache.get(id.substring(5));
    }

    // Try frame suffix fallbacks (_f1, _f2)
    if (this.cache.has(`${id}_f1`)) return this.cache.get(`${id}_f1`);
    if (this.cache.has(`char_${id}_f1`)) return this.cache.get(`char_${id}_f1`);

    if (id.endsWith('_f1') || id.endsWith('_f2')) {
      const base = id.substring(0, id.length - 3);
      if (this.cache.has(base)) return this.cache.get(base);
      if (this.cache.has(`char_${base}`)) return this.cache.get(`char_${base}`);
      if (this.cache.has(`char_${id}`)) return this.cache.get(`char_${id}`);
    }

    // Handle aliases: sanshin_dosa <-> dosa
    if (id.includes('sanshin_dosa')) {
      const alt = id.replace('sanshin_dosa', 'dosa');
      const res = this.get(alt);
      if (res) return res;
    }
    if (id.includes('dosa') && !id.includes('sanshin')) {
      const alt = id.replace('dosa', 'sanshin_dosa');
      const res = this.get(alt);
      if (res) return res;
    }

    return null;
  }

  initAllSprites() {
    this.createCharacterSprites();
    this.createEnemySprites();
    this.createBossSprites();
    this.createWeaponAndItemSprites();
    this.createWorldProps();
    this.loadExternalAssetsManifest();
  }

  // Load a custom image or sprite sheet from assets folder
  loadCustomAsset(id, url, frameCount = 1) {
    if (typeof Image === 'undefined') return;
    const img = new Image();
    img.src = url;
    img.onload = () => {
      if (frameCount > 1 && img.width > img.height) {
        // Sprite sheet (horizontal strip)
        const frameWidth = Math.floor(img.width / frameCount);
        const frameHeight = img.height;
        const aliases = [id];
        if (id.startsWith('char_')) aliases.push(id.substring(5));
        else aliases.push(`char_${id}`);
        if (id.includes('dosa')) {
          aliases.push('dosa', 'char_dosa', 'sanshin_dosa', 'char_sanshin_dosa');
        }
        const uniqueAliases = Array.from(new Set(aliases));

        for (let i = 0; i < frameCount; i++) {
          const { canvas, ctx } = this.createPixelCanvas(frameWidth, frameHeight);
          ctx.drawImage(img, i * frameWidth, 0, frameWidth, frameHeight, 0, 0, frameWidth, frameHeight);
          uniqueAliases.forEach(alias => {
            this.cache.set(`${alias}_f${i + 1}`, canvas);
            if (i === 0) this.cache.set(alias, canvas);
          });
        }
      } else {
        // Single static image
        this.cache.set(id, img);
        this.cache.set(`${id}_f1`, img);
        this.cache.set(`${id}_f2`, img);
        if (id.startsWith('char_')) {
          const stripped = id.substring(5);
          this.cache.set(stripped, img);
          this.cache.set(`${stripped}_f1`, img);
          this.cache.set(`${stripped}_f2`, img);
        } else {
          this.cache.set(`char_${id}`, img);
          this.cache.set(`char_${id}_f1`, img);
          this.cache.set(`char_${id}_f2`, img);
        }
      }
    };
    img.onerror = () => {
      // Ignored: procedural pixel art is already safely active in cache!
    };
  }

  // Asynchronously scan for user-created custom PNG assets in assets/
  loadExternalAssetsManifest() {
    const manifest = [
      // Characters
      { id: 'char_aegisshi', path: 'assets/characters/aegisshi.png', frames: 2 },
      { id: 'char_baksu', path: 'assets/characters/baksu.png', frames: 2 },
      { id: 'char_talchum', path: 'assets/characters/talchum.png', frames: 2 },
      { id: 'char_pansu', path: 'assets/characters/pansu.png', frames: 2 },
      { id: 'char_dosa', path: 'assets/characters/sanshin_dosa.png', frames: 2 },
      { id: 'char_dosa', path: 'assets/characters/dosa.png', frames: 2 },
      { id: 'char_astronomer', path: 'assets/characters/astronomer.png', frames: 2 },

      // Enemies
      { id: 'enemy_mulgwisin', path: 'assets/enemies/mulgwisin.png', frames: 1 },
      { id: 'enemy_dalgyal', path: 'assets/enemies/dalgyal.png', frames: 1 },
      { id: 'enemy_cheonyeo', path: 'assets/enemies/cheonyeo.png', frames: 1 },
      { id: 'enemy_dokkaebi', path: 'assets/enemies/dokkaebi.png', frames: 1 },
      { id: 'enemy_gangsi', path: 'assets/enemies/gangsi.png', frames: 1 },
      { id: 'enemy_changui', path: 'assets/enemies/changui.png', frames: 1 },
      { id: 'enemy_fire_caster', path: 'assets/enemies/fire_caster.png', frames: 1 },

      // Bosses
      { id: 'boss_dokkaebi_king', path: 'assets/bosses/dokkaebi_king.png', frames: 1 },
      { id: 'boss_grim_reaper', path: 'assets/bosses/grim_reaper.png', frames: 1 },
      { id: 'boss_gumiho', path: 'assets/bosses/gumiho.png', frames: 1 },

      // Base Weapons
      { id: 'icon_bells', path: 'assets/weapons/bells.png', frames: 1 },
      { id: 'icon_sword', path: 'assets/weapons/sword.png', frames: 1 },
      { id: 'icon_fan', path: 'assets/weapons/fan.png', frames: 1 },
      { id: 'icon_talisman', path: 'assets/weapons/talisman.png', frames: 1 },
      { id: 'icon_foxfire', path: 'assets/weapons/foxfire.png', frames: 1 },
      { id: 'icon_gong', path: 'assets/weapons/gong.png', frames: 1 },
      { id: 'icon_salt', path: 'assets/weapons/salt.png', frames: 1 },
      { id: 'icon_mirror', path: 'assets/weapons/mirror.png', frames: 1 },

      // Supreme Evolved Weapons
      { id: 'icon_nine_chimes', path: 'assets/weapons/nine_divine_chimes.png', frames: 1 },
      { id: 'icon_seven_star_sword', path: 'assets/weapons/seven_star_sword.png', frames: 1 },
      { id: 'icon_typhoon_fan', path: 'assets/weapons/typhoon_five_gods.png', frames: 1 },
      { id: 'icon_grand_seal', path: 'assets/weapons/grand_binding_seal.png', frames: 1 },
      { id: 'icon_azure_urn', path: 'assets/weapons/azure_inferno_urn.png', frames: 1 },
      { id: 'icon_dragon_gong', path: 'assets/weapons/dragon_thunder.png', frames: 1 },
      { id: 'icon_salt_barrier', path: 'assets/weapons/purifying_barrier.png', frames: 1 },
      { id: 'icon_sun_moon_mirror', path: 'assets/weapons/sun_moon_mirror.png', frames: 1 },

      // Relics
      { id: 'icon_magatama', path: 'assets/relics/magatama.png', frames: 1 },
      { id: 'icon_ribbon', path: 'assets/relics/silk_ribbon.png', frames: 1 },
      { id: 'icon_tiger', path: 'assets/relics/tiger_amulet.png', frames: 1 },
      { id: 'icon_burner', path: 'assets/relics/incense_burner.png', frames: 1 },
      { id: 'icon_rosary', path: 'assets/relics/rosary_beads.png', frames: 1 },
      { id: 'icon_turtle', path: 'assets/relics/turtle_shield.png', frames: 1 },
      { id: 'icon_ginseng', path: 'assets/relics/ginseng_root.png', frames: 1 },
      { id: 'icon_coin', path: 'assets/relics/brass_coin.png', frames: 1 },

      // Environment & Props
      { id: 'tile_ground', path: 'assets/environment/ground.png', frames: 1 },
      { id: 'tile_ground_moss', path: 'assets/environment/ground_moss.png', frames: 1 },
      { id: 'tile_ground_blossom', path: 'assets/environment/ground_blossom.png', frames: 1 },
      { id: 'prop_jangseung', path: 'assets/environment/jangseung.png', frames: 1 },
      { id: 'prop_lantern', path: 'assets/environment/lantern.png', frames: 1 },
      { id: 'chest_gold', path: 'assets/environment/chest_gold.png', frames: 1 },
      { id: 'chest_celestial', path: 'assets/environment/chest_celestial.png', frames: 1 },
    ];

    manifest.forEach(item => {
      this.loadCustomAsset(item.id, item.path, item.frames);
    });
  }

  // --------------------------------------------------------------------------
  // CHARACTERS (16x16 pixel matrix rendered at 32x32, 2 walk frames each)
  // --------------------------------------------------------------------------
  createCharacterSprites() {
    const P = {
      K: '#111315', // Hair / outline
      S: '#ffdfba', // Skin
      R: '#e63946', // Red Hanbok
      Y: '#ffd166', // Yellow Jeogori
      B: '#1d3557', // Indigo
      W: '#f8f9fa', // White
      G: '#ffb703', // Gold
      C: '#48cae4', // Cyan
      O: '#2d6a4f', // Jade Green
      D: '#3d2617', // Dark wood
      F: '#e76f51', // Orange/flame
      P: '#b5179e', // Purple
      H: '#9e1b23', // Dark Red
    };

    // 1. Aegisshi Mudang (애기씨 무당) - Red Chima, Yellow Jeogori, Floral Hairpin
    const aegisshi_f1 = [
      "....KKKKKK......",
      "...KKKKKKKK.....",
      "..KKGSSSSGKK....",
      "..KKSSSSSSKK....",
      "...KKSKKSSK.....",
      "...KKSSSSKK.....",
      "....YYYYYY......",
      "...YYYYYYYYG....",
      "..WYYYYYYYYG....",
      "..WRRRRRRRRW....",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "....WW..WW......",
      "....KK..KK......"
    ];
    const aegisshi_f2 = [
      "....KKKKKK......",
      "...KKKKKKKK.....",
      "..KKGSSSSGKK....",
      "..KKSSSSSSKK....",
      "...KKSKKSSK.....",
      "...KKSSSSKK.....",
      "....YYYYYYG.....",
      "...YYYYYYYY.....",
      "..YYYYYYYYWW....",
      "..WRRRRRRRRW....",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "...WW....WW.....",
      "...KK....KK....."
    ];
    this.register2FrameSprite('char_aegisshi', 32, 32, aegisshi_f1, aegisshi_f2, P);

    // 2. Baksu Demon-Bane (박수 무당) - Black Gat hat, White/Blue Robe, Peachwood Blade
    const baksu_f1 = [
      "...KKKKKKKKK....",
      "..KKKKKKKKKKK...",
      ".....KKKKK......",
      ".....KSSSK......",
      ".....SSSSS......",
      "....WWSSSWW.....",
      "...WWWWWWWWW....",
      "..WWBBBBBBWWG...",
      "..WWBBBBBBWWDD..",
      "..WWBBBBBBWW.DD.",
      "...WBBBBBBW...D.",
      "...WBBBBBBW.....",
      "...WBBBBBBW.....",
      "...WBBBBBBW.....",
      "....WW..WW......",
      "....KK..KK......"
    ];
    const baksu_f2 = [
      "...KKKKKKKKK....",
      "..KKKKKKKKKKK...",
      ".....KKKKK......",
      ".....KSSSK......",
      ".....SSSSS......",
      "....WWSSSWW.....",
      "...WWWWWWWWW....",
      "..WWBBBBBBWW....",
      "..WWBBBBBBWWDD..",
      "..WWBBBBBBW.DD..",
      "...WBBBBBBW..D..",
      "...WBBBBBBW.....",
      "...WBBBBBBW.....",
      "...WBBBBBBW.....",
      "...WW....WW.....",
      "...KK....KK....."
    ];
    this.register2FrameSprite('char_baksu', 32, 32, baksu_f1, baksu_f2, P);

    // 3. Talchum Dancer (탈춤 광대) - Hahoetal Mask, Multi-Color Sleeves, Fan
    const talchum_f1 = [
      "....KKKKKK......",
      "...KKWWWWKK.....",
      "..KKWKKKKWKK....",
      "..KKWSSSSWKK....",
      "...KWKKKKWK.....",
      "...KWWWWWWK.....",
      "....YYYYYY......",
      "..RRYYYYYYBB....",
      ".RRRYYYYYYBBB...",
      ".RRRRRRRRRBBB...",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "....WW..WW......",
      "....KK..KK......"
    ];
    const talchum_f2 = [
      "....KKKKKK......",
      "...KKWWWWKK.....",
      "..KKWKKKKWKK....",
      "..KKWSSSSWKK....",
      "...KWKKKKWK.....",
      "...KWWWWWWK.....",
      "....YYYYYY......",
      ".R.RRYYYYYYBB...",
      "..RRRYYYYYYBBB..",
      "...RRRRRRRRBBB..",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "...RRRRRRRR.....",
      "...WW....WW.....",
      "...KK....KK....."
    ];
    this.register2FrameSprite('char_talchum', 32, 32, talchum_f1, talchum_f2, P);

    // 4. Pansu Diviner (판수 점술사) - Blindfold, Dark Robe, Brass Gong
    const pansu_f1 = [
      "....KKKKKK......",
      "...KKKKKKKK.....",
      "..KKKSSSSKKK....",
      "..KKWWWWWWKK....",
      "...KKSSSSKK.....",
      "...KKSSSSKK.....",
      "....BBBBBB......",
      "...BBBBBBBBG....",
      "..WBBBBBBBBGG...",
      "..WBBBBBBBBGG...",
      "...BBBBBBBB.G...",
      "...BBBBBBBB.....",
      "...BBBBBBBB.....",
      "...BBBBBBBB.....",
      "....WW..WW......",
      "....KK..KK......"
    ];
    const pansu_f2 = [
      "....KKKKKK......",
      "...KKKKKKKK.....",
      "..KKKSSSSKKK....",
      "..KKWWWWWWKK....",
      "...KKSSSSKK.....",
      "...KKSSSSKK.....",
      "....BBBBBB......",
      "...BBBBBBBB.....",
      "..WBBBBBBBBGG...",
      "..WBBBBBBBBGG...",
      "...BBBBBBBB.G...",
      "...BBBBBBBB.....",
      "...BBBBBBBB.....",
      "...BBBBBBBB.....",
      "...WW....WW.....",
      "...KK....KK....."
    ];
    this.register2FrameSprite('char_pansu', 32, 32, pansu_f1, pansu_f2, P);

    // 5. Sanshin Dosa (산신 도사) - Tiger shawl, White hair, Dokkaebi fire
    const dosa_f1 = [
      "....WWWWWW......",
      "...WWWWWWWW.....",
      "..WWKSSSSKWW....",
      "..WWSSSSSSWW....",
      "...WWSSSSWW.....",
      "....WWWWWW......",
      "...FFFFFFFF.....",
      "..FFKFFFFKFF....",
      "..FFKFFFFKFFC...",
      "..FFFFFFFFFFCC..",
      "...OOOOOOOO.C...",
      "...OOOOOOOO.....",
      "...OOOOOOOO.....",
      "...OOOOOOOO.....",
      "....WW..WW......",
      "....KK..KK......"
    ];
    const dosa_f2 = [
      "....WWWWWW......",
      "...WWWWWWWW.....",
      "..WWKSSSSKWW....",
      "..WWSSSSSSWW....",
      "...WWSSSSWW.....",
      "....WWWWWW......",
      "...FFFFFFFF.....",
      "..FFKFFFFKFFC...",
      "..FFKFFFFKFFCC..",
      "..FFFFFFFFFF.C..",
      "...OOOOOOOO.....",
      "...OOOOOOOO.....",
      "...OOOOOOOO.....",
      "...OOOOOOOO.....",
      "...WW....WW.....",
      "...KK....KK....."
    ];
    this.register2FrameSprite('char_dosa', 32, 32, dosa_f1, dosa_f2, P);

    // 6. Gwansanggam Royal Astrologer (관상감 학자) - Samo Hat, Crimson Robe, Compass
    const astro_f1 = [
      "..KK.KKKK.KK....",
      "..KKKKKKKKKK....",
      "....KKKKKK......",
      "....KSSSSK......",
      "....SSSSSS......",
      "....KSSSK.......",
      "....HHHHHH......",
      "...HHHHHHHHG....",
      "..WHHHHHHHHGG...",
      "..WHHYYYYYHGG...",
      "...HHHHHHHH.....",
      "...HHHHHHHH.....",
      "...HHHHHHHH.....",
      "...HHHHHHHH.....",
      "....WW..WW......",
      "....KK..KK......"
    ];
    const astro_f2 = [
      "..KK.KKKK.KK....",
      "..KKKKKKKKKK....",
      "....KKKKKK......",
      "....KSSSSK......",
      "....SSSSSS......",
      "....KSSSK.......",
      "....HHHHHH......",
      "...HHHHHHHH.....",
      "..WHHHHHHHHGG...",
      "..WHHYYYYYHGG...",
      "...HHHHHHHH.....",
      "...HHHHHHHH.....",
      "...HHHHHHHH.....",
      "...HHHHHHHH.....",
      "...WW....WW.....",
      "...KK....KK....."
    ];
    this.register2FrameSprite('char_astronomer', 32, 32, astro_f1, astro_f2, P);
  }

  // --------------------------------------------------------------------------
  // ENEMIES (Korean Folklore Spirits)
  // --------------------------------------------------------------------------
  createEnemySprites() {
    const P = {
      K: '#090a0f',
      W: '#e9ecef',
      R: '#e63946',
      B: '#1d3557',
      C: '#00f5d4', // Ghostly cyan
      G: '#2d6a4f', // Water green
      O: '#f77f00', // Dokkaebi orange
      D: '#3d2617', // Dark wood
      Y: '#ffd166', // Talisman yellow
      P: '#7209b7', // Purple
      S: '#ffdfba',
    };

    // 1. Mulgwisin (물귀신) - Drowned Water Ghost
    const mulgwisin = [
      "....GGGGGG......",
      "...GGGGGGGG.....",
      "..GGKGGGKGKK....",
      "..GGCGCCGCCC....",
      "..GGKGGGKGKK....",
      "...GGGGGGGG.....",
      "....CCCCCC......",
      "...CCCCCCCC.....",
      "..CCCCCCCCCC....",
      "..CCCCCCCCCC....",
      "...CCCCCCCC.....",
      "...CC..CCCC.....",
      "..CCC...CCC.....",
      "..CC.....CC.....",
      "..C.......C.....",
      "................"
    ];
    this.registerSprite('enemy_mulgwisin', 32, 32, mulgwisin, P);

    // 2. Dalgyal Gwisin (달걀귀신) - Faceless Egg Ghost
    const dalgyal = [
      ".....WWWW.......",
      "...WWWWWWWW.....",
      "..WWWWWWWWWW....",
      ".WWWWWWWWWWWW...",
      ".WWWWWWWWWWWW...",
      "WWWWWWWWWWWWWW..",
      "WWWWWWWWWWWWWW..",
      "WWWWWWWWWWWWWW..",
      "WWWWWWWWWWWWWW..",
      ".WWWWWWWWWWWW...",
      ".WWWWWWWWWWWW...",
      "..WWWWWWWWWW....",
      "...WWWWWWWW.....",
      "....WWWWWW......",
      ".....W..W.......",
      "................"
    ];
    this.registerSprite('enemy_dalgyal', 32, 32, dalgyal, P);

    // 3. Cheonyeo Gwisin (처녀귀신) - Maiden Ghost in White mourning clothes
    const cheonyeo = [
      "....KKKKKK......",
      "...KKKKKKKK.....",
      "..KKKKKKKKKK....",
      "..KKWKKKKWKK....",
      "..KKWWKKWWKK....",
      "..KKWWRRWWKK....",
      "...KKWWWWKK.....",
      "....WWWWWW......",
      "...WWWWWWWW.....",
      "..WWWWWWWWWW....",
      "..WWWWWWWWWW....",
      "...WWWWWWWW.....",
      "...WWWWWWWW.....",
      "....WW..WW......",
      "....WW..WW......",
      "................"
    ];
    this.registerSprite('enemy_cheonyeo', 32, 32, cheonyeo, P);

    // 4. Dokkaebi Clubber (도깨비 졸개) - Horned Goblin with Spiked Club
    const dokkaebi = [
      "...Y......Y.....",
      "...YY....YY.....",
      "....OOOOOO......",
      "...OOKOOKOO.....",
      "...OORRRROO.....",
      "...OOWWWWOO.....",
      "....OOOOOO......",
      "...OOOOOOOO.D...",
      "..OOOOOOOOODDD..",
      "..OODDDDDDOODD..",
      "...ODDDDDDO.D...",
      "...OOOOOOOO.D...",
      "...OOOOOOOO.....",
      "....OO..OO......",
      "....KK..KK......",
      "................"
    ];
    this.registerSprite('enemy_dokkaebi', 32, 32, dokkaebi, P);

    // 5. Gangsi (강시) - Hopping Talisman Undead
    const gangsi = [
      "....KKKKKK......",
      "...KKKKKKKK.....",
      "..KKKYYYYKKK....",
      "..KKKYRRYKKK....",
      "..KKKYYYYKKK....",
      "...KKSSSSKK.....",
      "....BBBBBB......",
      "..WWBBBBBBWW....",
      "..WWBBBBBBWW....",
      "...WBBBBBBW.....",
      "...WBBBBBBW.....",
      "...WBBBBBBW.....",
      "....BBBBBB......",
      "....BB..BB......",
      "....KK..KK......",
      "................"
    ];
    this.registerSprite('enemy_gangsi', 32, 32, gangsi, P);

    // 6. Changui (창귀) - Tiger Thrall Ghost
    const changui = [
      "..O.O....O.O....",
      "..OKO....OKO....",
      "...OOOOOOOO.....",
      "..OOKOOKOOKO....",
      "..OOOOOOOOOO....",
      "...OORRRROO.....",
      "....OOOOOO......",
      "...OOKKKOOO.....",
      "..OOOOOOOOOO....",
      "..OOKKOOKKOO....",
      "...OOOOOOOO.....",
      "...OOKKKOOO.....",
      "....OO..OO......",
      "....OO..OO......",
      "....KK..KK......",
      "................"
    ];
    this.registerSprite('enemy_changui', 32, 32, changui, P);

    // 7. Dokkaebi Shaman (화염 도깨비) - Blue flame caster
    const fire_caster = [
      "...C......C.....",
      "...CC....CC.....",
      "....CCCCCC......",
      "...CCKCCKCC.....",
      "...CCRRRRCC.....",
      "...CCWWWWCC.....",
      "....CCCCCC......",
      "...CCCCCCCC.C...",
      "..CCCCCCCCC.CC..",
      "..CCPPPPPPC.CC..",
      "...CPPPPPPCC.C..",
      "...CCCCCCCC.....",
      "...CCCCCCCC.....",
      "....CC..CC......",
      "....KK..KK......",
      "................"
    ];
    this.registerSprite('enemy_fire_caster', 32, 32, fire_caster, P);
  }

  // --------------------------------------------------------------------------
  // BOSSES (Larger 24x24 pixel matrices rendered at 64x64 or 72x72)
  // --------------------------------------------------------------------------
  createBossSprites() {
    const P = {
      K: '#090a0f',
      W: '#f8f9fa',
      R: '#e63946',
      G: '#ffb703', // Gold
      O: '#d90429', // Crimson
      D: '#3d2617', // Wood/Metal kanabo
      C: '#00f5d4', // Cyan
      M: '#f72585', // Fox pink/magenta
      S: '#ffdfba', // Skin
      B: '#111315', // Pitch black
    };

    // Boss 1: Great Dokkaebi King (도깨비 대왕) - 24x24
    const dokkaebi_king = [
      "....GG........GG........",
      "...GGG........GGG.......",
      "....GGGGGGGGGGGG........",
      "....GGRRRRRRRRGG........",
      "...RRRRRRRRRRRRRR.......",
      "..RRRRKRRRRKRRRRR.......",
      "..RRRKKKRRKKKRRRR.......",
      "..RRRWWKRRKWWKRRR.......",
      "...RRRRRRRRRRRRRR.......",
      "...RRRWWWWWWWWRRR...D...",
      "....RRRRRRRRRRRR...DDD..",
      "...RRRRRRRRRRRRRR.DDDD..",
      "..RRRROOOOOOOORRR.DDDD..",
      "..RRRROOOOOOOORRR.DDDD..",
      "..RRRRRRRRRRRRRRR.DDDD..",
      "...RRRRRRRRRRRRR...DDD..",
      "...RRRRRRRRRRRRR....D...",
      "...RRRRRRRRRRRRR....D...",
      "....OOOO....OOOO....D...",
      "....OOOO....OOOO....D...",
      "....OOOO....OOOO....D...",
      "....KKKK....KKKK........",
      "....KKKK....KKKK........",
      "........................"
    ];
    this.registerSprite('boss_dokkaebi_king', 64, 64, dokkaebi_king, P);

    // Boss 2: Jeoseung Saja (저승사자 - Grim Reaper of Joseon) - 24x24
    const grim_reaper = [
      ".....BBBBBBBBBBBB.......",
      "...BBBBBBBBBBBBBBBB.....",
      "......BBBBBBBBBB........",
      "......BBBBBBBBBB........",
      "......BBSSSSSSBB........",
      "......BBKSSSSKBB........",
      "......BBKKSSKKBB........",
      "......BBSSSSSSBB........",
      "......BBBBBBBBBB........",
      ".....BBBBBBBBBBBB.......",
      "....BBBBBBBBBBBBBB..W...",
      "...BBBBBBBBBBBBBBBW.WW..",
      "...BBBBBWBBBWBBBBBW..W..",
      "...BBBBBWBBBWBBBBBW..W..",
      "...BBBBBBBBBBBBBBBW.....",
      "...BBBBBBBBBBBBBBBW.....",
      "...BBBBBBBBBBBBBBBW.....",
      "...BBBBBBBBBBBBBBBW.....",
      "...BBBBBBBBBBBBBBBW.....",
      "...BBBBBBBBBBBBBBBW.....",
      "....BBBB....BBBB........",
      "....BBBB....BBBB........",
      "....WWWW....WWWW........",
      "........................"
    ];
    this.registerSprite('boss_grim_reaper', 64, 64, grim_reaper, P);

    // Boss 3: Thousand-Year Gumiho (천년구미호) - 24x24 with 9 tails
    const gumiho = [
      "...M.M............M.M...",
      "...MMM............MMM...",
      "..MMMMMM........MMMMMM..",
      "..MMMMMMMMMMMMMMMMMMMM..",
      "...MMMMWSSSSSSSSWMMMM...",
      "....MMWSSSSSSSSSSWMM....",
      "....MWWKKSSSSKKSSWWM....",
      "....MWWMMSSSSMMSSWWM....",
      ".....WWSSSSSSSSSSWW.....",
      ".....WWWWMMMMMWWWWW.....",
      "....WWWWMMMMMMMMWWWW....",
      "M..WWWWWWMMMMMWWWWWWW..M",
      "MM.WWWWWWMMMMMWWWWWWW.MM",
      "MMMWWWWWWWWWWWWWWWWWMMMM",
      "MMMMMWWWWWWWWWWWWWMMMMMM",
      "MMMMMMWWWWWWWWWWWMMMMMMM",
      ".MMMMMMWWWWWWWWWMMMMMMM.",
      "..MMMMMMWWWWWWWMMMMMMM..",
      "...MMMMMMWWWWWMMMMMMM...",
      "....MMMM.......MMMM.....",
      ".....MMM.......MMM......",
      "......MM.......MM.......",
      "........................",
      "........................"
    ];
    this.registerSprite('boss_gumiho', 72, 72, gumiho, P);
  }

  // --------------------------------------------------------------------------
  // WEAPONS, RELICS & PICKUP SPRITES (16x16)
  // --------------------------------------------------------------------------
  createWeaponAndItemSprites() {
    const P = {
      G: '#ffb703', // Gold
      Y: '#ffd166', // Bright Yellow
      D: '#7f4f24', // Wood
      R: '#e63946', // Red
      B: '#1d3557', // Blue
      C: '#00f5d4', // Cyan
      W: '#f8f9fa', // White
      K: '#111315', // Black
      P: '#b5179e', // Purple
      J: '#2d6a4f', // Jade Green
      S: '#ffdfba', // Skin/light
      T: '#d8e2dc', // Gray/stone
    };

    // Shaman Bells (방울)
    const icon_bells = [
      ".......GG.......",
      "......GGGG......",
      ".....GYYYYG.....",
      ".....GYYYYG.....",
      "....GGGGGGGG....",
      "....GYYYYYYG....",
      "....GYYYYYYG....",
      "....GGGGGGGG....",
      ".....GG..GG.....",
      ".....GG..GG.....",
      "....GYY..YYG....",
      "....GYY..YYG....",
      ".....GG..GG.....",
      "......R..R......",
      "......RR.RR.....",
      "................"
    ];
    this.registerSprite('icon_bells', 24, 24, icon_bells, P);

    // Peachwood Sword (복숭아 나무 신검)
    const icon_sword = [
      "..............D.",
      ".............DD.",
      "............DD..",
      "...........DD...",
      "..........DD....",
      ".........DD.....",
      "........DD......",
      ".......DD.......",
      "......DD........",
      ".....DD.........",
      "....GG..........",
      "...GGGG.........",
      "....GG..........",
      "...D............",
      "..R.............",
      ".R.............."
    ];
    this.registerSprite('icon_sword', 24, 24, icon_sword, P);

    // Shaman Fan (오방선)
    const icon_fan = [
      "....RRGGYYBB....",
      "...RRRGGYYBBB...",
      "..RRRRGGYYBBBB..",
      ".RRRRRGGYYBBBBB.",
      ".RRRRRGGYYBBBBB.",
      "..RRRRGGYYBBBB..",
      "...RRRGGYYBBB...",
      "....RRGGYYBB....",
      ".....RGGYYB.....",
      "......D..D......",
      ".......DD.......",
      ".......DD.......",
      ".......DD.......",
      ".......RR.......",
      "......RRRR......",
      "................"
    ];
    this.registerSprite('icon_fan', 24, 24, icon_fan, P);

    // Cinnabar Talisman (부적)
    const icon_talisman = [
      "...YYYYYYYYYY...",
      "...YYYYYYYYYY...",
      "...YYRRRRRRYY...",
      "...YYRKKKKRYY...",
      "...YYRRRRRRYY...",
      "...YYRKKKKRYY...",
      "...YYRKKKKRYY...",
      "...YYRRRRRRYY...",
      "...YY..KK..YY...",
      "...YYRKKKKRYY...",
      "...YYRRRRRRYY...",
      "...YYRKKKKRYY...",
      "...YYYYYYYYYY...",
      "...YYYYYYYYYY...",
      "....YYYYYYYY....",
      "................"
    ];
    this.registerSprite('icon_talisman', 24, 24, icon_talisman, P);

    // Dokkaebi Foxfire (도깨비불)
    const icon_foxfire = [
      ".......CC.......",
      "......CCCC......",
      ".....CCCCCC.....",
      "....CCCCCCCC....",
      "...CCCCCCCCCC...",
      "..CCCCCCCCCCCC..",
      "..CCCCCCCCCCCC..",
      ".CCCCCCCCCCCCCC.",
      ".CCCCWWWWCCCCCC.",
      ".CCCWWWWWWCCCCC.",
      "..CCWWWWWWCCCC..",
      "..CCCCCCCCCCCC..",
      "...CCCCCCCCCC...",
      "....CCCCCCCC....",
      "......CCCC......",
      "................"
    ];
    this.registerSprite('icon_foxfire', 24, 24, icon_foxfire, P);

    // Thunder Gong (벽력징)
    const icon_gong = [
      ".....GGGGGG.....",
      "...GGYYYYYYGG...",
      "..GGYYYYYYYYGG..",
      ".GGYYYYYYYYYYGG.",
      ".GGYYGGGGGGYYGG.",
      "GGYYGGYYYYGGYYGG",
      "GGYYGGYYYYGGYYGG",
      "GGYYGGYYYYGGYYGG",
      "GGYYGGYYYYGGYYGG",
      "GGYYGGGGGGYYGGGG",
      ".GGYYYYYYYYYYGG.",
      ".GGYYYYYYYYYYGG.",
      "..GGYYYYYYYYGG..",
      "...GGYYYYYYGG...",
      ".....GGGGGG.....",
      "................"
    ];
    this.registerSprite('icon_gong', 24, 24, icon_gong, P);

    // Sacred Salt (소금)
    const icon_salt = [
      "......WWWW......",
      ".....WWWWWW.....",
      "....WWWWWWWW....",
      "...WWWWWWWWWW...",
      "...WWWWWWWWWW...",
      "....WWWWWWWW....",
      ".....WWWWWW.....",
      "......WWWW......",
      "......DDDD......",
      ".....DDDDDD.....",
      "....DDDDDDDD....",
      "...DDDDDDDDDD...",
      "...DDDDDDDDDD...",
      "....DDDDDDDD....",
      ".....DDDDDD.....",
      "................"
    ];
    this.registerSprite('icon_salt', 24, 24, icon_salt, P);

    // Celestial Mirror (명도경)
    const icon_mirror = [
      ".....GGGGGG.....",
      "...GGYYYYYYGG...",
      "..GGYYYYYYYYGG..",
      ".GGYYWWWWWWYYGG.",
      ".GGYYWWWWWWYYGG.",
      "GGYYWWWWWWWWYYGG",
      "GGYYWWWWWWWWYYGG",
      "GGYYWWWWWWWWYYGG",
      "GGYYWWWWWWWWYYGG",
      ".GGYYWWWWWWYYGG.",
      ".GGYYWWWWWWYYGG.",
      "..GGYYYYYYYYGG..",
      "...GGYYYYYYGG...",
      ".....GGGGGG.....",
      ".......DD.......",
      "......DDDD......"
    ];
    this.registerSprite('icon_mirror', 24, 24, icon_mirror, P);

    // Relic: Jade Magatama (곡옥)
    const icon_magatama = [
      "....JJJJJJ......",
      "...JJJJJJJJ.....",
      "..JJJJJJJJJJ....",
      "..JJJKKJJJJJ....",
      "..JJJKKJJJJJ....",
      "..JJJJJJJJJJ....",
      "...JJJJJJJJ.....",
      "....JJJJJJ......",
      ".....JJJJ.......",
      ".....JJJJ.......",
      "......JJJ.......",
      "......JJJ.......",
      "......JJ........",
      ".....JJ.........",
      "....JJ..........",
      "................"
    ];
    this.registerSprite('icon_magatama', 24, 24, icon_magatama, P);

    // Relic: Five-Color Ribbon (오색천)
    const icon_ribbon = [
      "..RR..GG..YY..BB",
      ".RRR.GGG.YYY.BBB",
      "RRRRGGGGYYYYBBBB",
      ".RRR.GGG.YYY.BBB",
      "..RR..GG..YY..BB",
      "....RR..GG..YY..",
      ".....RR..GG..YY.",
      "......RR..GG..YY",
      ".......RR..GG..Y",
      "......RR..GG..YY",
      ".....RR..GG..YY.",
      "....RR..GG..YY..",
      "...RR..GG..YY...",
      "..RR..GG..YY....",
      ".RR..GG..YY.....",
      "................"
    ];
    this.registerSprite('icon_ribbon', 24, 24, icon_ribbon, P);

    // Relic: Tiger Amulet (호랑이 부적)
    const icon_tiger = [
      "..O.O....O.O....",
      "..OKO....OKO....",
      "...OOOOOOOO.....",
      "..OOKOOKOOKO....",
      "..OOKKOKKOKO....",
      "..OOOOOOOOOO....",
      "...OOWWWWOO.....",
      "....OWWWWO......",
      "....WW..WW......",
      "....WW..WW......",
      "....W....W......",
      "................",
      "................",
      "................",
      "................",
      "................"
    ];
    this.registerSprite('icon_tiger', 24, 24, icon_tiger, P);

    // Relic: Incense Burner (향로)
    const icon_burner = [
      ".......TT.......",
      "......TTTT......",
      ".....T.TT.T.....",
      "......TTTT......",
      "....GGGGGGGG....",
      "...GGGGGGGGGG...",
      "..GGYYYYYYYYGG..",
      "..GGYYYYYYYYGG..",
      "..GGGGGGGGGGGG..",
      "...GGGGGGGGGG...",
      "....GGGGGGGG....",
      ".....GG..GG.....",
      "....GG....GG....",
      "...GG......GG...",
      "..GG........GG..",
      "................"
    ];
    this.registerSprite('icon_burner', 24, 24, icon_burner, P);

    // Relic: Rosary Beads (염주)
    const icon_rosary = [
      ".....DDDDDD.....",
      "...DD......DD...",
      "..DD........DD..",
      ".DD..........DD.",
      ".DD..........DD.",
      "DD............DD",
      "DD............DD",
      "DD............DD",
      "DD............DD",
      ".DD..........DD.",
      ".DD..........DD.",
      "..DD........DD..",
      "...DD......DD...",
      ".....DDDDDD.....",
      ".......RR.......",
      "......RRRR......"
    ];
    this.registerSprite('icon_rosary', 24, 24, icon_rosary, P);

    // Relic: Turtle Shell (현무갑)
    const icon_turtle = [
      ".....JJJJJJ.....",
      "...JJJJJJJJJJ...",
      "..JJJJJJJJJJJJ..",
      ".JJJJJKKJKKJJJJ.",
      ".JJJJKKKKKKKJJJ.",
      "JJJJJKKJKKJJJJJJ",
      "JJJJJJJJJJJJJJJJ",
      "JJJJJKKJKKJJJJJJ",
      "JJJJKKKKKKKJJJJJ",
      "JJJJJKKJKKJJJJJJ",
      ".JJJJJJJJJJJJJJ.",
      ".JJJJJKKJKKJJJJ.",
      "..JJJJJJJJJJJJ..",
      "...JJJJJJJJJJ...",
      ".....JJJJJJ.....",
      "................"
    ];
    this.registerSprite('icon_turtle', 24, 24, icon_turtle, P);

    // Relic: Ginseng Root (천년 산삼)
    const icon_ginseng = [
      ".......JJ.......",
      "......JJJJ......",
      ".....JJJJJJ.....",
      "......JJJJ......",
      ".......DD.......",
      "......DDDD......",
      ".....DDSSDD.....",
      "....DDSSSSDD....",
      "....DDSSSSDD....",
      ".....DDSSDD.....",
      ".....DDDDDD.....",
      "....DD....DD....",
      "...DD......DD...",
      "..DD........DD..",
      ".DD..........DD.",
      "................"
    ];
    this.registerSprite('icon_ginseng', 24, 24, icon_ginseng, P);

    // Relic: Brass Coin (상평통보)
    const icon_coin = [
      ".....GGGGGG.....",
      "...GGYYYYYYGG...",
      "..GGYYYYYYYYGG..",
      ".GGYYYYYYYYYYGG.",
      ".GGYYKKKKKKYYGG.",
      "GGYYKK....KKYYGG",
      "GGYYKK....KKYYGG",
      "GGYYKK....KKYYGG",
      "GGYYKK....KKYYGG",
      ".GGYYKKKKKKYYGG.",
      ".GGYYYYYYYYYYGG.",
      "..GGYYYYYYYYGG..",
      "...GGYYYYYYGG...",
      ".....GGGGGG.....",
      "................",
      "................"
    ];
    this.registerSprite('icon_coin', 24, 24, icon_coin, P);

    // ------------------------------------------------------------------------
    // SUPREME EVOLVED WEAPON ICONS (24x24)
    // ------------------------------------------------------------------------
    // 1. Nine Divine Chimes (구령방울)
    const icon_nine_chimes = [
      "...GG..GG..GG...",
      "..GYYGGYYGGYYG..",
      "..GYYGGYYGGYYG..",
      "...GG..GG..GG...",
      "...GG..GG..GG...",
      "..GYYGGYYGGYYG..",
      "..GYYGGYYGGYYG..",
      "...GG..GG..GG...",
      "...GG..GG..GG...",
      "..GYYGGYYGGYYG..",
      "..GYYGGYYGGYYG..",
      "...GG..GG..GG...",
      ".....RR..RR.....",
      "....RRRRRRRR....",
      ".....RR..RR.....",
      "................"
    ];
    this.registerSprite('icon_nine_chimes', 24, 24, icon_nine_chimes, P);

    // 2. Seven-Star Sword (칠성검)
    const icon_seven_star_sword = [
      ".............DD.",
      "............DDG.",
      "...........DDGG.",
      "..........DD....",
      ".........DD.GG..",
      "........DD.GG...",
      ".......DD.......",
      "......DD...GG...",
      ".....DD...GG....",
      "....DD..........",
      "...GGGG.........",
      "..GGCCGG........",
      "...GGGG.........",
      "....DD..........",
      "...RR...........",
      "..R............."
    ];
    this.registerSprite('icon_seven_star_sword', 24, 24, icon_seven_star_sword, P);

    // 3. Typhoon of Five Gods (오방신풍)
    const icon_typhoon_fan = [
      "....JJJJCCCC....",
      "...JJJJJCCCCC...",
      "..JJCCJJCCCCCC..",
      ".JJCCCCJCCCCCCJ.",
      ".CCCCCCCCCCCCCC.",
      "..CCCCCCCCCCCC..",
      "...JJJJCCCCCCCC.",
      "....JJJJJCCCCCC.",
      ".....JJJCCCC....",
      "......D..D......",
      ".......DD.......",
      ".......DD.......",
      ".......DD.......",
      ".......JJ.......",
      "......JJJJ......",
      "................"
    ];
    this.registerSprite('icon_typhoon_fan', 24, 24, icon_typhoon_fan, P);

    // 4. Grand Binding Seal (천지결계부)
    const icon_grand_seal = [
      "..YYYYYYYYYYYY..",
      "..YYYYYYYYYYYY..",
      "..YYRRRRRRRRYY..",
      "..YYRRKRRK RYY..",
      "..YYRRKKKK RYY..",
      "..YYRRKRRK RYY..",
      "..YYRRRRRRRRYY..",
      "..YYGGYYYYGGYY..",
      "..YYGGYYYYGGYY..",
      "..YYRRRRRRRRYY..",
      "..YYRRKKKK RYY..",
      "..YYRRRRRRRRYY..",
      "..YYYYYYYYYYYY..",
      "..YYYYYYYYYYYY..",
      "...YYYYYYYYYY...",
      "................"
    ];
    this.registerSprite('icon_grand_seal', 24, 24, icon_grand_seal, P);

    // 5. Azure Inferno Urn (청화 도깨비로)
    const icon_azure_urn = [
      ".......CC.......",
      "......CCCC......",
      ".....CCCCCC.....",
      "....CCCCCCCC....",
      "...CCCCWWCCCC...",
      "..CCCCWWWWCCCC..",
      "..CCCCCCCCCCCC..",
      "....GGGGGGGG....",
      "...GGYYYYYYGG...",
      "..GGYYYYYYYYGG..",
      "..GGYYYYYYYYGG..",
      "...GGGGGGGGGG...",
      "....GGGGGGGG....",
      ".....GG..GG.....",
      "....GG....GG....",
      "................"
    ];
    this.registerSprite('icon_azure_urn', 24, 24, icon_azure_urn, P);

    // 6. Dragon King's Thunder (용왕 뇌전)
    const icon_dragon_gong = [
      ".....GGGGGG.....",
      "...GGYYYYYYGG...",
      "..GGYYYYYYYYGG..",
      ".GGYYYYWWYYYYGG.",
      ".GGYYWWWWWWYYGG.",
      "GGYYWWWWWWWWYYGG",
      "GGYYWWWWWWWWYYGG",
      "GGYYWWWWWWWWYYGG",
      "GGYYWWWWWWWWYYGG",
      "GGYYGGWWWWGGYYGG",
      ".GGYYWWWWWWYYGG.",
      ".GGYYYYWWYYYYGG.",
      "..GGYYYYYYYYGG..",
      "...GGYYYYYYGG...",
      ".....GGGGGG.....",
      "................"
    ];
    this.registerSprite('icon_dragon_gong', 24, 24, icon_dragon_gong, P);

    // 7. Purifying Barrier (금줄 결계)
    const icon_salt_barrier = [
      ".....DDDDDD.....",
      "...DDYYYYYYDD...",
      "..DDYYYYYYYYDD..",
      ".DDYYWWWWWWYYDD.",
      ".DDYYWWWWWWYYDD.",
      "DDYYWWWWWWWWYYDD",
      "DDYYWWWWWWWWYYDD",
      "DDYYWWWWWWWWYYDD",
      "DDYYWWWWWWWWYYDD",
      ".DDYYWWWWWWYYDD.",
      ".DDYYWWWWWWYYDD.",
      "..DDYYYYYYYYDD..",
      "...DDYYYYYYDD...",
      ".....DDDDDD.....",
      "......WWWW......",
      "................"
    ];
    this.registerSprite('icon_salt_barrier', 24, 24, icon_salt_barrier, P);

    // 8. Sun & Moon Mirror (태양일월경)
    const icon_sun_moon_mirror = [
      ".....GGGGGG.....",
      "...GGYYYYYYGG...",
      "..GGYYYYYYYYGG..",
      ".GGYYWWYYYYYYGG.",
      ".GGYYWWWWYYYYGG.",
      "GGYYWWWWWWYYYYGG",
      "GGYYWWWWWWYYYYGG",
      "GGYYWWWWWWYYYYGG",
      "GGYYWWWWWWYYYYGG",
      ".GGYYWWWWYYYYGG.",
      ".GGYYWWYYYYYYGG.",
      "..GGYYYYYYYYGG..",
      "...GGYYYYYYGG...",
      ".....GGGGGG.....",
      ".......DD.......",
      "......DDDD......"
    ];
    this.registerSprite('icon_sun_moon_mirror', 24, 24, icon_sun_moon_mirror, P);

    // Treasure Chests
    this.createChestSprites();

    // Pickups (Soul gems, Spirit jade, rice cakes)
    this.createPickupSprites();
  }

  createChestSprites() {
    const P = {
      K: '#111315',
      D: '#582f0e',
      G: '#ffb703',
      Y: '#ffe6a7',
      W: '#f8f9fa',
      C: '#00f5d4',
      M: '#f72585',
    };

    // Standard Gold Chest
    const chest_gold = [
      "....GGGGGGGG....",
      "...GYYYYYYYYG...",
      "..GYYDDDDDDYYG..",
      "..GYDDDDDDDDYG..",
      ".GGDDDDDDDDDDGG.",
      ".GGGGGGGGGGGGGG.",
      ".GGGGYYGGYYGGGG.",
      ".GGGGYYGGYYGGGG.",
      ".GDDDDDDDDDDDDG.",
      ".GDDDDGGGGDDDDG.",
      ".GDDDDGGGGDDDDG.",
      ".GDDDDDDDDDDDDG.",
      ".GGGGGGGGGGGGGG.",
      "..GGGGGGGGGGGG..",
      "...GGGGGGGGGG...",
      "................"
    ];
    this.registerSprite('chest_gold', 32, 32, chest_gold, P);

    // Divine / Celestial Chest
    const chest_celestial = [
      "....MMMMMMMM....",
      "...MYYYYYYYYM...",
      "..MYYCCCCCCCYYM..",
      "..MYCCCCCCCCYYM..",
      ".MMCCCCCCCCCCMM.",
      ".MMMMMMMMMMMMMM.",
      ".MMMMYYMMYYMMMM.",
      ".MMMMYYMMYYMMMM.",
      ".MCCCCCCCCCCCCM.",
      ".MCCCCGGGGCCCCM.",
      ".MCCCCGGGGCCCCM.",
      ".MCCCCCCCCCCCCM.",
      ".MMMMMMMMMMMMMM.",
      "..MMMMMMMMMMMM..",
      "...MMMMMMMMMM...",
      "................"
    ];
    this.registerSprite('chest_celestial', 32, 32, chest_celestial, P);
  }

  createPickupSprites() {
    // XP Orbs (Soul Wisps)
    const createSoul = (colorHex, glowHex) => {
      const { canvas, ctx } = this.createPixelCanvas(16, 16);
      ctx.fillStyle = glowHex;
      ctx.beginPath();
      ctx.arc(8, 8, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = colorHex;
      ctx.beginPath();
      ctx.arc(8, 8, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(7, 7, 1.5, 0, Math.PI * 2);
      ctx.fill();
      return canvas;
    };

    this.cache.set('soul_blue', createSoul('#48cae4', 'rgba(0, 245, 212, 0.4)'));
    this.cache.set('soul_green', createSoul('#2d6a4f', 'rgba(74, 222, 128, 0.4)'));
    this.cache.set('soul_purple', createSoul('#7209b7', 'rgba(181, 23, 158, 0.4)'));
    this.cache.set('soul_red', createSoul('#e63946', 'rgba(255, 183, 3, 0.5)'));

    // Spirit Jade Currency (영옥)
    const { canvas: jadeCanvas, ctx: jadeCtx } = this.createPixelCanvas(16, 16);
    jadeCtx.fillStyle = '#52b788';
    jadeCtx.beginPath();
    jadeCtx.arc(8, 8, 5, 0, Math.PI * 2);
    jadeCtx.fill();
    jadeCtx.fillStyle = '#74c69d';
    jadeCtx.fillRect(6, 6, 4, 4);
    jadeCtx.fillStyle = '#1b4332';
    jadeCtx.fillRect(7, 7, 2, 2);
    this.cache.set('pickup_jade', jadeCanvas);

    // Rice Cake / Healing Food (송편)
    const { canvas: cakeCanvas, ctx: cakeCtx } = this.createPixelCanvas(16, 16);
    cakeCtx.fillStyle = '#d8f3dc';
    cakeCtx.beginPath();
    cakeCtx.ellipse(8, 8, 6, 4, 0, 0, Math.PI * 2);
    cakeCtx.fill();
    cakeCtx.fillStyle = '#b7e4c7';
    cakeCtx.fillRect(6, 7, 4, 2);
    this.cache.set('pickup_ricecake', cakeCanvas);
  }

  // --------------------------------------------------------------------------
  // WORLD PROPS & TILES
  // --------------------------------------------------------------------------
  createWorldProps() {
    // 1. Ground Tile: Shrine Stone Flagstones (64x64)
    const { canvas: groundCanvas, ctx: groundCtx } = this.createPixelCanvas(64, 64);
    groundCtx.fillStyle = '#1a1d20';
    groundCtx.fillRect(0, 0, 64, 64);

    // Stone block outlines
    groundCtx.strokeStyle = '#272b30';
    groundCtx.lineWidth = 2;
    groundCtx.strokeRect(2, 2, 28, 28);
    groundCtx.strokeRect(34, 2, 28, 28);
    groundCtx.strokeRect(2, 34, 28, 28);
    groundCtx.strokeRect(34, 34, 28, 28);

    // Subtle moss speckles
    groundCtx.fillStyle = '#1b4332';
    groundCtx.fillRect(6, 10, 4, 2);
    groundCtx.fillRect(38, 45, 3, 3);
    groundCtx.fillRect(20, 40, 2, 2);

    // Fallen cherry blossom petal
    groundCtx.fillStyle = '#ff758f';
    groundCtx.fillRect(14, 22, 3, 2);
    groundCtx.fillRect(48, 12, 2, 3);

    this.cache.set('tile_ground', groundCanvas);

    // 2. Korean Stone Totem (Jangseung - 천하대장군) - 32x48
    const { canvas: totemCanvas, ctx: totemCtx } = this.createPixelCanvas(32, 48);
    totemCtx.fillStyle = '#495057';
    totemCtx.fillRect(8, 6, 16, 38);
    // Face
    totemCtx.fillStyle = '#f8f9fa';
    totemCtx.fillRect(10, 10, 4, 4); // Left eye
    totemCtx.fillRect(18, 10, 4, 4); // Right eye
    totemCtx.fillStyle = '#111315';
    totemCtx.fillRect(11, 11, 2, 2);
    totemCtx.fillRect(19, 11, 2, 2);
    // Big grin with carved teeth
    totemCtx.fillStyle = '#e63946';
    totemCtx.fillRect(11, 18, 10, 4);
    totemCtx.fillStyle = '#f8f9fa';
    totemCtx.fillRect(12, 18, 2, 2);
    totemCtx.fillRect(15, 18, 2, 2);
    totemCtx.fillRect(18, 18, 2, 2);
    // Korean Calligraphy characters down post (천하대장군)
    totemCtx.fillStyle = '#f8f9fa';
    totemCtx.fillRect(14, 26, 4, 2);
    totemCtx.fillRect(15, 30, 2, 3);
    totemCtx.fillRect(14, 35, 4, 2);
    totemCtx.fillRect(15, 39, 2, 3);
    this.cache.set('prop_jangseung', totemCanvas);

    // 3. Stone Lantern (석등) - 32x40
    const { canvas: lanternCanvas, ctx: lanternCtx } = this.createPixelCanvas(32, 40);
    lanternCtx.fillStyle = '#343a40';
    lanternCtx.fillRect(10, 30, 12, 8); // base
    lanternCtx.fillRect(13, 22, 6, 8);  // pillar
    lanternCtx.fillRect(8, 14, 16, 8);  // lantern chamber
    lanternCtx.fillRect(6, 10, 20, 4);  // roof
    lanternCtx.fillRect(12, 6, 8, 4);   // top jewel
    // Glowing cyan ghost fire inside lantern
    lanternCtx.fillStyle = '#00f5d4';
    lanternCtx.fillRect(12, 16, 8, 4);
    lanternCtx.fillStyle = '#ffffff';
    lanternCtx.fillRect(14, 17, 4, 2);
    this.cache.set('prop_lantern', lanternCanvas);
  }

  // Register a static sprite
  registerSprite(id, width, height, grid, colorMap) {
    const { canvas, ctx } = this.createPixelCanvas(width, height);
    const pixelSize = Math.floor(width / grid[0].length);
    this.drawPixelGrid(ctx, 0, 0, pixelSize, grid, colorMap);
    this.cache.set(id, canvas);
  }

  // Register 2-frame walking sprite animation
  register2FrameSprite(id, width, height, grid1, grid2, colorMap) {
    const p1 = this.createPixelCanvas(width, height);
    const p2 = this.createPixelCanvas(width, height);
    const pixelSize = Math.floor(width / grid1[0].length);
    this.drawPixelGrid(p1.ctx, 0, 0, pixelSize, grid1, colorMap);
    this.drawPixelGrid(p2.ctx, 0, 0, pixelSize, grid2, colorMap);

    // Register full id
    this.cache.set(`${id}_f1`, p1.canvas);
    this.cache.set(`${id}_f2`, p2.canvas);
    this.cache.set(id, p1.canvas);

    // Register stripped and prefixed versions
    if (id.startsWith('char_')) {
      const stripped = id.substring(5);
      this.cache.set(`${stripped}_f1`, p1.canvas);
      this.cache.set(`${stripped}_f2`, p2.canvas);
      this.cache.set(stripped, p1.canvas);
    } else {
      this.cache.set(`char_${id}_f1`, p1.canvas);
      this.cache.set(`char_${id}_f2`, p2.canvas);
      this.cache.set(`char_${id}`, p1.canvas);
    }

    // Register dosa aliases
    if (id.includes('dosa')) {
      ['dosa', 'sanshin_dosa', 'char_dosa', 'char_sanshin_dosa'].forEach(alias => {
        this.cache.set(alias, p1.canvas);
        this.cache.set(`${alias}_f1`, p1.canvas);
        this.cache.set(`${alias}_f2`, p2.canvas);
      });
    }
  }
}


// --- audio.js ---
// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - WEB AUDIO SYNTHESIZER
// Generates Korean traditional occult sound effects & procedural pentatonic BGM
// ============================================================================
class SoundManager {
  constructor() {
    this.ctx = null;
    this.sfxVolume = 0.7;
    this.bgmVolume = 0.4;
    this.muted = false;
    this.gemPitchChain = 0;
    this.lastGemTime = 0;
    this.bgmInterval = null;
    this.bgmStep = 0;
    this.isBgmPlaying = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted && this.bgmGain) {
      this.bgmGain.gain.setValueAtTime(0, this.ctx.currentTime);
    } else if (!muted && this.bgmGain) {
      this.bgmGain.gain.setValueAtTime(this.bgmVolume, this.ctx.currentTime);
    }
  }

  // --------------------------------------------------------------------------
  // SOUND EFFECTS
  // --------------------------------------------------------------------------

  // Spirit Bells (Chime & Harmonics)
  playBell() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const freqs = [1046.5, 1318.5, 1567.9, 2093.0]; // High resonant chimes
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f + (Math.random() * 20 - 10), now);

      const amp = (0.2 / (idx + 1)) * this.sfxVolume;
      gain.gain.setValueAtTime(amp, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6 + idx * 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.9);
    });
  }

  // Peachwood Sword Slash (Sharp whoosh + wooden impact)
  playSlash() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    // White noise swoosh
    const bufferSize = this.ctx.sampleRate * 0.15;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, now);
    filter.frequency.exponentialRampToValueAtTime(150, now + 0.15);
    filter.Q.setValueAtTime(3.0, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.4 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  }

  // Wind Fan Cutter (Whistling flutter)
  playFanWind() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(450, now);
    osc.frequency.exponentialRampToValueAtTime(1800, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.2);

    gain.gain.setValueAtTime(0.25 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  // Cinnabar Talisman Detonation (Crackle & Pop)
  playTalismanExplode() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.25);

    gain.gain.setValueAtTime(0.45 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  // Thunder Gong (Deep metallic gong rumble + thunder crack)
  playThunderGong() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    // Low gong resonance
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 1.2);

    gain.gain.setValueAtTime(0.7 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 1.25);

    // High metal shimmer
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(440, now);
    osc2.frequency.exponentialRampToValueAtTime(220, now + 0.8);
    gain2.gain.setValueAtTime(0.3 * this.sfxVolume, now);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    osc2.connect(gain2);
    gain2.connect(this.ctx.destination);
    osc2.start(now);
    osc2.stop(now + 0.85);
  }

  // Dokkaebi Foxfire Burn / Laser Beam
  playFlameLaser() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(700, now);
    osc.frequency.linearRampToValueAtTime(1400, now + 0.15);

    gain.gain.setValueAtTime(0.2 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  // XP Soul Orb Pickup (Ascending pitch combo)
  playSoulPickup() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastGemTime < 0.25) {
      this.gemPitchChain = Math.min(this.gemPitchChain + 1, 16);
    } else {
      this.gemPitchChain = 0;
    }
    this.lastGemTime = now;

    // Korean pentatonic notes
    const baseFreq = 440; // A4
    const scale = [1, 9/8, 5/4, 3/2, 5/3, 2, 9/4, 5/2];
    const noteRatio = scale[this.gemPitchChain % scale.length];
    const octave = Math.floor(this.gemPitchChain / scale.length);
    const freq = baseFreq * noteRatio * Math.pow(1.5, octave);

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.18 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  // Spirit Jade Coin Pickup
  playJadePickup() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1318.5, now); // E6
    osc.frequency.setValueAtTime(1760.0, now + 0.05); // A6

    gain.gain.setValueAtTime(0.25 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  // Enemy Hit / Exorcism Burst
  playEnemyDeath() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.1);

    gain.gain.setValueAtTime(0.18 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  // Player Damage Taken
  playPlayerHurt() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(50, now + 0.18);

    gain.gain.setValueAtTime(0.35 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  // Level Up Fanfare
  playLevelUp() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const melody = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    melody.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + i * 0.08);

      gain.gain.setValueAtTime(0.3 * this.sfxVolume, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.4);
    });
  }

  // Chest Open Golden Jingle
  playChestOpen() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const chord = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66];
    chord.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.06);

      gain.gain.setValueAtTime(0.28 * this.sfxVolume, now + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.65);
    });
  }

  // --------------------------------------------------------------------------
  // PROCEDURAL KOREAN RITUAL BGM (Buk drum rhythm + Daegum flute drone)
  // --------------------------------------------------------------------------
  startBGM() {
    if (this.isBgmPlaying) return;
    this.init();
    this.isBgmPlaying = true;
    this.bgmStep = 0;

    // Tempo: 120 BPM -> 16th note = 125ms
    this.bgmInterval = setInterval(() => {
      if (this.muted || !this.ctx) return;
      this.tickBGM();
    }, 125);
  }

  stopBGM() {
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
    this.isBgmPlaying = false;
  }

  tickBGM() {
    const step = this.bgmStep % 32;
    const now = this.ctx.currentTime;

    // Korean traditional drum (Buk - 북) on steps 0, 8, 14, 18, 24
    if (step === 0 || step === 8 || step === 14 || step === 18 || step === 24) {
      this.playBukBeat(now, step === 0 ? 0.4 : 0.25);
    }

    // Janggu stick tap on syncopated 16th notes
    if (step % 4 === 2 || step === 15 || step === 31) {
      this.playJangguTap(now, 0.15);
    }

    // Traditional Pentatonic Flute Melody (Gung, Sang, Gak, Chi, U: D, F, G, A, C)
    const melodyPattern = [
      293.66, 0, 349.23, 0, 392.00, 0, 440.00, 0,
      523.25, 0, 440.00, 0, 392.00, 349.23, 293.66, 0,
      0, 392.00, 0, 440.00, 523.25, 0, 587.33, 0,
      523.25, 0, 440.00, 392.00, 349.23, 0, 293.66, 0
    ];

    const freq = melodyPattern[step];
    if (freq > 0) {
      this.playFluteNote(now, freq);
    }

    this.bgmStep++;
  }

  playBukBeat(time, volume) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(80, time);
    osc.frequency.exponentialRampToValueAtTime(32, time + 0.2);

    gain.gain.setValueAtTime(volume * this.bgmVolume, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  playJangguTap(time, volume) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(380, time);
    osc.frequency.exponentialRampToValueAtTime(140, time + 0.06);

    gain.gain.setValueAtTime(volume * this.bgmVolume, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(time);
    osc.stop(time + 0.07);
  }

  playFluteNote(time, freq) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    // Subtle pitch vibrato
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(5.5, time);
    lfoGain.gain.setValueAtTime(6.0, time);
    lfo.connect(osc.frequency);
    lfo.start(time);
    lfo.stop(time + 0.35);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.16 * this.bgmVolume, time + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.35);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(time);
    osc.stop(time + 0.36);
  }
}


// --- weapons.js ---
// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - WEAPONS & COMBAT ENGINE
// ============================================================================
class WeaponInstance {
  constructor(id, level = 1, isEvolved = false) {
    this.id = id;
    this.level = level;
    this.isEvolved = isEvolved;
    this.cooldownTimer = 0;
    this.orbitAngle = 0;
    this.vortexAngle = 0;
  }

  getDef() {
    return WEAPONS[this.id];
  }

  // Calculate current weapon properties with level scaling and player stat modifiers
  getStats(player) {
    const def = this.getDef();
    if (!def) return null;

    let stats = { ...def.baseStats };

    if (!this.isEvolved && def.levels) {
      for (let i = 1; i < this.level; i++) {
        const lvlBonus = def.levels[i];
        if (lvlBonus) {
          Object.keys(lvlBonus).forEach(k => {
            if (k !== 'desc') {
              if (typeof lvlBonus[k] === 'number') {
                stats[k] = lvlBonus[k];
              }
            }
          });
        }
      }
    }

    // Apply player global stat multipliers
    const finalDamage = Math.round(stats.damage * (player.stats.damageMult || 1.0));
    const finalCooldown = Math.max(0.12, (stats.cooldown || 1.0) * (player.stats.cooldownMult || 1.0));
    const finalArea = (player.stats.areaMult || 1.0);
    const finalProjCount = (stats.projCount || 1) + (player.stats.projCount || 0);
    const finalProjSpeed = (stats.speed || 300) * (player.stats.projSpeedMult || 1.0);
    const finalKnockback = (stats.knockback || 100) * (player.stats.knockbackMult || 1.0);

    return {
      ...stats,
      damage: finalDamage,
      cooldown: finalCooldown,
      areaMult: finalArea,
      projCount: Math.max(1, finalProjCount),
      speed: finalProjSpeed,
      knockback: finalKnockback,
    };
  }

  update(dt, player, engine) {
    const stats = this.getStats(player);
    if (!stats) return;

    // Orbit angle progression
    if (this.id === 'dokkaebi_fire' || this.id === 'azure_inferno_urn') {
      const speed = stats.orbitSpeed || 3.5;
      this.orbitAngle = (this.orbitAngle + speed * dt) % (Math.PI * 2);
    }
    if (this.id === 'seven_star_sword') {
      this.vortexAngle = (this.vortexAngle + 6.0 * dt) % (Math.PI * 2);
    }

    this.cooldownTimer -= dt;
    if (this.cooldownTimer <= 0) {
      this.fire(player, engine, stats);
      this.cooldownTimer = stats.cooldown || 1.0;
    }
  }

  fire(player, engine, stats) {
    const px = player.x;
    const py = player.y;

    switch (this.id) {
      case 'spirit_bells': {
        // Expanding holy chimes
        engine.sound.playBell();
        const shockRadius = (stats.radius || 90) * stats.areaMult;
        engine.addShockwave(px, py, shockRadius, stats.damage, stats.knockback, '#ffd166');
        // Echo shockwaves if projCount > 1
        for (let i = 1; i < stats.projCount; i++) {
          setTimeout(() => {
            if (engine.state === 'playing') {
              engine.sound.playBell();
              engine.addShockwave(px, py, shockRadius * (1 + i * 0.15), stats.damage * 0.8, stats.knockback, '#ffd166');
            }
          }, i * 180);
        }
        break;
      }

      case 'peachwood_blade': {
        // Slashes in facing direction
        engine.sound.playSlash();
        const baseAngle = player.facingRight ? 0 : Math.PI;
        for (let i = 0; i < stats.projCount; i++) {
          const angle = baseAngle + (i % 2 === 1 ? Math.PI : 0) + (i >= 2 ? (Math.random() - 0.5) * 0.6 : 0);
          engine.addSlash(px, py, angle, stats.range * stats.areaMult, stats.damage, stats.knockback, '#d4a373');
        }
        break;
      }

      case 'divine_fan': {
        // Spread razor wind cutters
        engine.sound.playFanWind();
        const count = stats.projCount;
        const baseAngle = player.facingRight ? 0 : Math.PI;
        const spread = stats.spreadAngle || 0.45;
        const startAngle = baseAngle - (spread * (count - 1)) / 2;

        for (let i = 0; i < count; i++) {
          const angle = startAngle + i * spread;
          engine.projectiles.push({
            type: 'fan_blade',
            x: px,
            y: py,
            vx: Math.cos(angle) * stats.speed,
            vy: Math.sin(angle) * stats.speed,
            radius: 12 * stats.areaMult,
            damage: stats.damage,
            knockback: stats.knockback,
            pierce: stats.pierce || 2,
            lifetime: 1.8,
            color: '#48cae4',
          });
        }
        break;
      }

      case 'cinnabar_talismans': {
        // Homing yellow talismans
        const count = stats.projCount;
        for (let i = 0; i < count; i++) {
          const randomAngle = Math.random() * Math.PI * 2;
          engine.projectiles.push({
            type: 'talisman',
            x: px,
            y: py,
            vx: Math.cos(randomAngle) * (stats.speed * 0.5),
            vy: Math.sin(randomAngle) * (stats.speed * 0.5),
            radius: 12 * stats.areaMult,
            speed: stats.speed,
            blastRadius: stats.blastRadius * stats.areaMult,
            damage: stats.damage,
            knockback: stats.knockback,
            target: null,
            lifetime: 3.5,
            color: '#ffd166',
          });
        }
        break;
      }

      case 'thunder_gong': {
        // Strikes lightning on enemy clusters
        engine.sound.playThunderGong();
        const targets = engine.getRandomEnemies(stats.strikeCount || 2);
        if (targets.length === 0) {
          // Strike random positions around player
          for (let i = 0; i < stats.strikeCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const dist = 60 + Math.random() * 200;
            engine.addThunderStrike(px + Math.cos(angle) * dist, py + Math.sin(angle) * dist, stats.strikeRadius * stats.areaMult, stats.damage, stats.stunDuration);
          }
        } else {
          targets.forEach(t => {
            engine.addThunderStrike(t.x, t.y, stats.strikeRadius * stats.areaMult, stats.damage, stats.stunDuration);
          });
        }
        break;
      }

      case 'sacred_salt': {
        // Ground burning salt zones
        for (let i = 0; i < stats.puddleCount; i++) {
          const angle = Math.random() * Math.PI * 2;
          const dist = 40 + Math.random() * 160;
          engine.groundHazards.push({
            type: 'salt_pile',
            x: px + Math.cos(angle) * dist,
            y: py + Math.sin(angle) * dist,
            radius: stats.puddleRadius * stats.areaMult,
            damage: stats.damage,
            duration: stats.duration,
            tickTimer: 0,
            slowMult: stats.slowMult,
          });
        }
        break;
      }

      case 'celestial_mirror': {
        // Sun laser beam to nearest enemy
        const nearest = engine.getNearestEnemy(px, py);
        if (nearest) {
          engine.sound.playFlameLaser();
          engine.addLaserBeam(px, py, nearest.x, nearest.y, stats.damage, stats.width * stats.areaMult, stats.duration);
        }
        break;
      }

      // ----------------------------------------------------------------------
      // SUPREME EVOLVED WEAPONS
      // ----------------------------------------------------------------------
      case 'nine_divine_chimes': {
        // Permanent continuous shockwave aura
        engine.sound.playBell();
        engine.addShockwave(px, py, stats.radius * stats.areaMult, stats.damage, stats.knockback, '#ffb703', true);
        break;
      }

      case 'seven_star_sword': {
        // High frequency 360 whirlwind
        engine.sound.playSlash();
        for (let i = 0; i < 4; i++) {
          const angle = this.vortexAngle + (i * Math.PI) / 2;
          engine.addSlash(px, py, angle, stats.range * stats.areaMult, stats.damage, stats.knockback, '#00f5d4');
        }
        break;
      }

      case 'typhoon_five_gods': {
        // Massive traveling typhoons
        engine.sound.playFanWind();
        for (let i = 0; i < (stats.cycloneCount || 4); i++) {
          const angle = (i * Math.PI * 2) / stats.cycloneCount + (Math.random() - 0.5) * 0.3;
          engine.projectiles.push({
            type: 'typhoon',
            x: px,
            y: py,
            vx: Math.cos(angle) * stats.speed,
            vy: Math.sin(angle) * stats.speed,
            radius: stats.radius * stats.areaMult,
            damage: stats.damage,
            lifetime: stats.duration,
            tickTimer: 0,
            color: '#52b788',
          });
        }
        break;
      }

      case 'grand_binding_seal': {
        // Massive carpet bomb explosions
        engine.sound.playTalismanExplode();
        for (let i = 0; i < 8; i++) {
          const angle = Math.random() * Math.PI * 2;
          const dist = 50 + Math.random() * 280;
          engine.addExplosion(px + Math.cos(angle) * dist, py + Math.sin(angle) * dist, stats.blastRadius * stats.areaMult, stats.damage, '#ffd166');
        }
        break;
      }

      case 'azure_inferno_urn': {
        // Blue dragon fire comets
        engine.sound.playFlameLaser();
        const nearest = engine.getNearestEnemy(px, py);
        if (nearest) {
          const angle = Math.atan2(nearest.y - py, nearest.x - px);
          engine.projectiles.push({
            type: 'dragon_comet',
            x: px,
            y: py,
            vx: Math.cos(angle) * 450,
            vy: Math.sin(angle) * 450,
            radius: 20 * stats.areaMult,
            damage: stats.cometDamage || 120,
            knockback: 250,
            lifetime: 2.5,
            color: '#00f5d4',
          });
        }
        break;
      }

      case 'dragon_thunder_wrath': {
        // Apocalyptic lightning rain
        engine.sound.playThunderGong();
        for (let i = 0; i < stats.strikeCount; i++) {
          const rx = px + (Math.random() - 0.5) * 800;
          const ry = py + (Math.random() - 0.5) * 600;
          engine.addThunderStrike(rx, ry, stats.strikeRadius * stats.areaMult, stats.damage, stats.stunDuration);
        }
        break;
      }

      case 'purifying_salt_barrier': {
        // Permanent barrier tick handled in render/collision
        break;
      }

      case 'sun_moon_death_ray': {
        // Twin huge orbital laser sweeps
        engine.sound.playFlameLaser();
        const enemies = engine.getRandomEnemies(stats.beamCount || 3);
        enemies.forEach(e => {
          engine.addLaserBeam(px, py, e.x, e.y, stats.damage, stats.width * stats.areaMult, stats.duration);
        });
        break;
      }
    }
  }
}


// --- enemies.js ---
// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - ENEMY SPAWNER & BESTIARY AI
// ============================================================================
class EnemyInstance {
  constructor(defId, x, y, hpMultiplier = 1.0, damageMultiplier = 1.0) {
    const def = ENEMIES[defId];
    this.defId = defId;
    this.name = def.name;
    this.isBoss = !!def.isBoss;
    this.maxHp = Math.round(def.hp * hpMultiplier);
    this.hp = this.maxHp;
    this.speed = def.speed;
    this.damage = Math.round(def.damage * damageMultiplier);
    this.xp = def.xp;
    this.jade = def.jade;
    this.color = def.color;
    this.sprite = def.sprite;
    this.radius = def.size / 2;
    this.chestType = def.chestType || null;

    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.hitFlashTimer = 0;
    this.stunTimer = 0;
    this.burnTimer = 0;
    this.burnDamage = 0;
    this.slowTimer = 0;
    this.slowMult = 1.0;
    this.animTimer = Math.random() * 10;
    this.isDead = false;

    // Special AI traits
    this.canCast = !!def.canCast;
    this.castCooldown = 3.0 + Math.random() * 2.0;
    this.jumpTimer = def.jumpSpeed ? 1.5 + Math.random() : 0;
    this.isJumping = false;
    this.bossAbilityTimer = 4.0;
  }

  takeDamage(amount, isCrit = false, knockback = 0, angle = 0, engine) {
    if (this.isDead) return true;
    this.hp -= amount;
    this.hitFlashTimer = 0.12;

    // Knockback
    if (!this.isBoss && knockback > 0) {
      this.vx += Math.cos(angle) * knockback;
      this.vy += Math.sin(angle) * knockback;
    }

    // Floating combat text
    engine.addDamageNumber(this.x, this.y - 12, amount, isCrit);

    if (this.hp <= 0) {
      this.die(engine);
      return true; // dead
    }
    return false;
  }

  applyBurn(duration, dps) {
    if (this.isDead) return;
    this.burnTimer = Math.max(this.burnTimer, duration);
    this.burnDamage = Math.max(this.burnDamage, dps);
  }

  applyStun(duration) {
    if (this.isDead) return;
    this.stunTimer = Math.max(this.stunTimer, duration);
  }

  applySlow(duration, mult) {
    if (this.isDead) return;
    this.slowTimer = Math.max(this.slowTimer, duration);
    this.slowMult = Math.min(this.slowMult, mult);
  }

  die(engine) {
    if (this.isDead) return;
    this.isDead = true;
    this.hp = 0;
    engine.removeEnemy(this);
    engine.sound.playEnemyDeath();
    engine.addKill(this);

    // Spawn death particles
    engine.addDeathParticles(this.x, this.y, this.color);

    // Drop XP Soul Orb
    let soulType = 'soul_blue';
    if (this.xp >= 80) soulType = 'soul_red';
    else if (this.xp >= 15) soulType = 'soul_purple';
    else if (this.xp >= 4) soulType = 'soul_green';

    engine.pickups.push({
      type: 'xp',
      soulType,
      value: this.xp,
      x: this.x,
      y: this.y,
      radius: 8,
    });

    // Chance to drop Spirit Jade
    const jadeDropChance = 0.35 + (engine.player.stats.luckMult - 1.0) * 0.2;
    if (this.isBoss || Math.random() < jadeDropChance) {
      const jadeAmount = Math.max(1, Math.round(this.jade * (engine.player.stats.jadeMult || 1.0)));
      engine.pickups.push({
        type: 'jade',
        value: jadeAmount,
        x: this.x + (Math.random() - 0.5) * 12,
        y: this.y + (Math.random() - 0.5) * 12,
        radius: 8,
      });
    }

    // Rare chance to drop healing rice cake (Songpyeon)
    if (!this.isBoss && Math.random() < 0.02) {
      engine.pickups.push({
        type: 'ricecake',
        value: 30, // 30% heal
        x: this.x,
        y: this.y,
        radius: 10,
      });
    }

    // Boss drops Treasure Chest!
    if (this.isBoss && this.chestType) {
      engine.pickups.push({
        type: 'chest',
        chestType: this.chestType,
        x: this.x,
        y: this.y,
        radius: 16,
      });
      engine.sound.playThunderGong();
    }
  }

  update(dt, player, engine) {
    if (this.isDead || this.hp <= 0) {
      this.die(engine);
      return;
    }
    this.animTimer += dt;
    if (this.hitFlashTimer > 0) this.hitFlashTimer -= dt;

    // Handle stun
    if (this.stunTimer > 0) {
      this.stunTimer -= dt;
      this.vx *= 0.85;
      this.vy *= 0.85;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      return;
    }

    // Handle burn damage over time
    if (this.burnTimer > 0) {
      this.burnTimer -= dt;
      const tick = this.burnDamage * dt;
      this.hp -= tick;
      if (Math.random() < 0.2) {
        engine.addDamageNumber(this.x, this.y - 8, Math.ceil(tick * 5), false);
      }
      if (this.hp <= 0) {
        this.die(engine);
        return;
      }
    }

    // Handle slow
    let currentSpeed = this.speed;
    if (this.slowTimer > 0) {
      this.slowTimer -= dt;
      currentSpeed *= this.slowMult;
    } else {
      this.slowMult = 1.0;
    }

    // Direction toward player
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    const dist = Math.hypot(dx, dy);

    if (dist > 0.1) {
      let nx = dx / dist;
      let ny = dy / dist;

      // Gangsi hopping burst movement
      if (this.defId === 'gangsi') {
        this.jumpTimer -= dt;
        if (this.jumpTimer <= 0) {
          this.isJumping = true;
          this.vx = nx * 180;
          this.vy = ny * 180;
          this.jumpTimer = 1.6;
        }
        if (this.isJumping) {
          this.vx *= 0.94;
          this.vy *= 0.94;
          if (Math.hypot(this.vx, this.vy) < 20) {
            this.isJumping = false;
          }
        } else {
          this.vx = nx * currentSpeed * 0.4;
          this.vy = ny * currentSpeed * 0.4;
        }
      } else {
        // Standard chase with inertia damping
        this.vx += (nx * currentSpeed - this.vx) * 0.15;
        this.vy += (ny * currentSpeed - this.vy) * 0.15;
      }
    }

    // Move
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Dokkaebi Shaman spell casting
    if (this.canCast && dist < 450) {
      this.castCooldown -= dt;
      if (this.castCooldown <= 0) {
        this.castCooldown = 3.5 + Math.random() * 2.0;
        const angle = Math.atan2(player.y - this.y, player.x - this.x);
        engine.enemyProjectiles.push({
          x: this.x,
          y: this.y,
          vx: Math.cos(angle) * 160,
          vy: Math.sin(angle) * 160,
          radius: 9,
          damage: this.damage,
          lifetime: 4.0,
          color: '#00f5d4',
        });
      }
    }

    // Boss special abilities
    if (this.isBoss) {
      this.bossAbilityTimer -= dt;
      if (this.bossAbilityTimer <= 0) {
        this.executeBossAbility(player, engine);
        this.bossAbilityTimer = 5.0;
      }
    }
  }

  executeBossAbility(player, engine) {
    if (this.defId === 'boss_dokkaebi_king') {
      // Earth-shattering club shockwave + summon minions
      engine.addShockwave(this.x, this.y, 160, this.damage, 300, '#e63946');
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const minion = new EnemyInstance('dokkaebi_grunt', this.x + Math.cos(angle) * 60, this.y + Math.sin(angle) * 60);
        engine.enemies.push(minion);
      }
    } else if (this.defId === 'boss_grim_reaper') {
      // Death sickle projectile sweep + shadow blink
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI * 2) / 8;
        engine.enemyProjectiles.push({
          x: this.x,
          y: this.y,
          vx: Math.cos(angle) * 180,
          vy: Math.sin(angle) * 180,
          radius: 12,
          damage: this.damage,
          lifetime: 3.5,
          color: '#9e1b23',
        });
      }
    } else if (this.defId === 'boss_gumiho') {
      // Nine-Tailed Foxfire barrage
      for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI * 2) / 12;
        engine.enemyProjectiles.push({
          x: this.x,
          y: this.y,
          vx: Math.cos(angle) * 210,
          vy: Math.sin(angle) * 210,
          radius: 14,
          damage: this.damage,
          lifetime: 4.0,
          color: '#f72585',
        });
      }
    }
  }
}

// ----------------------------------------------------------------------------
// WAVE DIRECTOR (15-Minute Survival Progression)
// ----------------------------------------------------------------------------
class WaveDirector {
  constructor() {
    this.spawnTimer = 0;
    this.bossesSpawned = new Set();
  }

  update(dt, elapsedSeconds, player, engine) {
    this.spawnTimer -= dt;

    // Check boss spawn times
    if (elapsedSeconds >= 180 && !this.bossesSpawned.has('boss_dokkaebi_king')) {
      this.spawnBoss('boss_dokkaebi_king', player, engine);
      this.bossesSpawned.add('boss_dokkaebi_king');
    }
    if (elapsedSeconds >= 420 && !this.bossesSpawned.has('boss_grim_reaper')) {
      this.spawnBoss('boss_grim_reaper', player, engine);
      this.bossesSpawned.add('boss_grim_reaper');
    }
    if (elapsedSeconds >= 720 && !this.bossesSpawned.has('boss_gumiho')) {
      this.spawnBoss('boss_gumiho', player, engine);
      this.bossesSpawned.add('boss_gumiho');
    }

    // Normal wave spawns
    if (this.spawnTimer <= 0) {
      this.spawnRegularWave(elapsedSeconds, player, engine);
      // Spawn interval gets faster as time goes on (from 1.2s down to 0.25s)
      const interval = Math.max(0.22, 1.2 - (elapsedSeconds / 900) * 0.95);
      this.spawnTimer = interval;
    }
  }

  spawnRegularWave(elapsedSeconds, player, engine) {
    // Current enemy count cap (scales from 100 up to 450)
    const maxEnemies = Math.min(450, 100 + Math.floor((elapsedSeconds / 60) * 35));
    if (engine.enemies.length >= maxEnemies) return;

    // Determine available enemy types based on elapsed minutes
    const pool = [];
    pool.push('mulgwisin'); // Minute 0+

    if (elapsedSeconds >= 90) pool.push('dalgyal');
    if (elapsedSeconds >= 180) pool.push('cheonyeo');
    if (elapsedSeconds >= 270) pool.push('dokkaebi_grunt');
    if (elapsedSeconds >= 390) pool.push('gangsi');
    if (elapsedSeconds >= 540) pool.push('changui');
    if (elapsedSeconds >= 660) pool.push('dokkaebi_fire_caster');

    // Number of enemies to spawn in this burst (1 to 8)
    const burstSize = 1 + Math.floor(Math.random() * (1 + elapsedSeconds / 120));
    const hpMult = 1.0 + (elapsedSeconds / 60) * 0.18; // HP scales +18% per minute
    const dmgMult = 1.0 + (elapsedSeconds / 60) * 0.08;

    for (let i = 0; i < burstSize; i++) {
      const type = pool[Math.floor(Math.random() * pool.length)];
      // Spawn just outside viewport (radius 600 - 800)
      const angle = Math.random() * Math.PI * 2;
      const dist = 650 + Math.random() * 200;
      const x = player.x + Math.cos(angle) * dist;
      const y = player.y + Math.sin(angle) * dist;

      const enemy = new EnemyInstance(type, x, y, hpMult, dmgMult);
      engine.enemies.push(enemy);
    }
  }

  spawnBoss(bossId, player, engine) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 550;
    const x = player.x + Math.cos(angle) * dist;
    const y = player.y + Math.sin(angle) * dist;

    const boss = new EnemyInstance(bossId, x, y);
    engine.enemies.push(boss);
    engine.activeBoss = boss;
    engine.showBossWarning(boss.name);
  }
}


// --- upgrades.js ---
// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - META UPGRADES & PROGRESSION SYSTEM
// ============================================================================

const SAVE_KEY = 'k_shaman_survivors_save_v1';
class ProgressionManager {
  constructor() {
    this.saveData = this.loadSaveData();
    this.syncWithServer();
  }

  getDefaultSaveData() {
    const codexRanks = {};
    CODEX_UPGRADES.forEach(u => {
      codexRanks[u.id] = 0;
    });

    return {
      spiritJade: 0,
      totalKills: 0,
      highestLevel: 1,
      longestSurvivalSeconds: 0,
      bossesDefeated: {},
      unlockedCharacters: ['aegisshi'],
      codexRanks,
      totalRuns: 0,
      totalWins: 0,
    };
  }

  loadSaveData() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return this.getDefaultSaveData();
      const data = JSON.parse(raw);
      // Merge in any new codex upgrades or characters if schema expanded
      const defaultData = this.getDefaultSaveData();
      const mergedRanks = { ...defaultData.codexRanks, ...data.codexRanks };
      const mergedUnlocked = Array.from(new Set([...defaultData.unlockedCharacters, ...(data.unlockedCharacters || [])]));
      return {
        ...defaultData,
        ...data,
        codexRanks: mergedRanks,
        unlockedCharacters: mergedUnlocked,
      };
    } catch (e) {
      console.warn('Failed to load save data, resetting to default', e);
      return this.getDefaultSaveData();
    }
  }

  save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.saveData));
    } catch (e) {
      console.error('Failed to write to localStorage', e);
    }
    this.saveToServer();
  }

  saveToServer() {
    if (typeof fetch === 'function' && typeof window !== 'undefined' && window.location && window.location.protocol.startsWith('http')) {
      fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.saveData)
      }).catch(() => {});
    }
  }

  async syncWithServer() {
    if (typeof fetch !== 'function' || typeof window === 'undefined' || !window.location || !window.location.protocol.startsWith('http')) return;
    try {
      const res = await fetch('/api/save');
      if (res.ok) {
        const diskData = await res.json();
        if (diskData && typeof diskData === 'object') {
          this.mergeData(diskData);
        }
      } else if (res.status === 404) {
        this.saveToServer();
      }
    } catch (e) {
      // Offline / non-http mode fallback
    }
  }

  mergeData(diskData) {
    const defaultData = this.getDefaultSaveData();
    const mergedRanks = { ...defaultData.codexRanks };
    CODEX_UPGRADES.forEach(u => {
      const localRank = this.saveData.codexRanks[u.id] || 0;
      const diskRank = (diskData.codexRanks && diskData.codexRanks[u.id]) || 0;
      mergedRanks[u.id] = Math.max(localRank, diskRank);
    });

    const localUnlocked = this.saveData.unlockedCharacters || ['aegisshi'];
    const diskUnlocked = diskData.unlockedCharacters || ['aegisshi'];
    const mergedUnlocked = Array.from(new Set([...localUnlocked, ...diskUnlocked]));

    const localBosses = this.saveData.bossesDefeated || {};
    const diskBosses = diskData.bossesDefeated || {};
    const mergedBosses = { ...localBosses, ...diskBosses };

    this.saveData = {
      ...defaultData,
      spiritJade: Math.max(this.saveData.spiritJade || 0, diskData.spiritJade || 0),
      totalKills: Math.max(this.saveData.totalKills || 0, diskData.totalKills || 0),
      highestLevel: Math.max(this.saveData.highestLevel || 1, diskData.highestLevel || 1),
      longestSurvivalSeconds: Math.max(this.saveData.longestSurvivalSeconds || 0, diskData.longestSurvivalSeconds || 0),
      totalRuns: Math.max(this.saveData.totalRuns || 0, diskData.totalRuns || 0),
      totalWins: Math.max(this.saveData.totalWins || 0, diskData.totalWins || 0),
      bossesDefeated: mergedBosses,
      unlockedCharacters: mergedUnlocked,
      codexRanks: mergedRanks,
    };

    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.saveData));
    } catch (e) {}

    this.checkUnlockConditions();

    if (typeof window !== 'undefined' && window.app) {
      if (typeof window.app.updateJadeDisplays === 'function') {
        window.app.updateJadeDisplays();
      }
      if (typeof window.app.renderCharacterSelect === 'function') {
        window.app.renderCharacterSelect();
      }
      if (typeof window.app.renderCodexUpgrades === 'function') {
        window.app.renderCodexUpgrades();
      }
    }

    this.saveToServer();
  }

  // --------------------------------------------------------------------------
  // CHARACTER UNLOCK CHECKS
  // --------------------------------------------------------------------------
  checkUnlockConditions() {
    const newlyUnlocked = [];

    CHARACTERS.forEach(char => {
      if (this.saveData.unlockedCharacters.includes(char.id)) return;

      let unlocked = false;
      if (char.unlockType === 'total_kills' && this.saveData.totalKills >= char.unlockThreshold) {
        unlocked = true;
      } else if (char.unlockType === 'reach_level' && this.saveData.highestLevel >= char.unlockThreshold) {
        unlocked = true;
      } else if (char.unlockType === 'survival_time' && this.saveData.longestSurvivalSeconds >= char.unlockThreshold) {
        unlocked = true;
      } else if (char.unlockType === 'total_jade' && this.saveData.spiritJade >= char.unlockThreshold) {
        unlocked = true;
      } else if (char.unlockType === 'defeat_grim_reaper' && this.saveData.bossesDefeated['boss_grim_reaper']) {
        unlocked = true;
      }

      if (unlocked) {
        this.saveData.unlockedCharacters.push(char.id);
        newlyUnlocked.push(char);
      }
    });

    if (newlyUnlocked.length > 0) {
      this.save();
    }
    return newlyUnlocked;
  }

  // Record end-of-run stats
  recordRunResults({ kills, level, survivalSeconds, jadeCollected, bossesDefeated, victory }) {
    this.saveData.totalRuns++;
    if (victory) this.saveData.totalWins++;
    this.saveData.totalKills += kills;
    this.saveData.spiritJade += jadeCollected;

    if (level > this.saveData.highestLevel) {
      this.saveData.highestLevel = level;
    }
    if (survivalSeconds > this.saveData.longestSurvivalSeconds) {
      this.saveData.longestSurvivalSeconds = survivalSeconds;
    }

    if (bossesDefeated && bossesDefeated.length > 0) {
      bossesDefeated.forEach(bossId => {
        this.saveData.bossesDefeated[bossId] = true;
      });
    }

    const newlyUnlocked = this.checkUnlockConditions();
    this.save();
    return newlyUnlocked;
  }

  // --------------------------------------------------------------------------
  // CODEX PURCHASE & STAT CALCULATIONS
  // --------------------------------------------------------------------------
  getUpgradeCost(upgrade) {
    const currentRank = this.saveData.codexRanks[upgrade.id] || 0;
    if (currentRank >= upgrade.maxRank) return null;
    return Math.floor(upgrade.baseCost * Math.pow(upgrade.costScaling, currentRank));
  }

  canAffordUpgrade(upgrade) {
    const cost = this.getUpgradeCost(upgrade);
    return cost !== null && this.saveData.spiritJade >= cost;
  }

  purchaseUpgrade(upgradeId) {
    const upgrade = CODEX_UPGRADES.find(u => u.id === upgradeId);
    if (!upgrade) return false;
    const cost = this.getUpgradeCost(upgrade);
    if (cost === null || this.saveData.spiritJade < cost) return false;

    this.saveData.spiritJade -= cost;
    this.saveData.codexRanks[upgrade.id] = (this.saveData.codexRanks[upgrade.id] || 0) + 1;
    this.save();
    return true;
  }

  // Refund all codex upgrades and return full Spirit Jade
  refundAllUpgrades() {
    let refundTotal = 0;
    CODEX_UPGRADES.forEach(upgrade => {
      const rank = this.saveData.codexRanks[upgrade.id] || 0;
      for (let r = 0; r < rank; r++) {
        refundTotal += Math.floor(upgrade.baseCost * Math.pow(upgrade.costScaling, r));
      }
      this.saveData.codexRanks[upgrade.id] = 0;
    });

    this.saveData.spiritJade += refundTotal;
    this.save();
    return refundTotal;
  }

  // Compute final base stats for a chosen character after applying Codex upgrades
  getEffectiveCharacterStats(character) {
    const stats = { ...character.stats };
    // Defaults for Codex-only stats
    stats.projSpeedMult = 1.0;
    stats.knockbackMult = 1.0;
    stats.invulnTime = 0.5;
    stats.durationMult = 1.0;
    stats.thornsDmg = 0;
    stats.burnDmgMult = 1.0;
    stats.jadeMult = 1.0;
    stats.rerollCount = 0;
    stats.banishCount = 0;
    stats.revives = 0;
    stats.chestBonusMult = 1.0;

    CODEX_UPGRADES.forEach(upgrade => {
      const rank = this.saveData.codexRanks[upgrade.id] || 0;
      if (rank > 0) {
        const bonus = upgrade.bonusPerRank * rank;
        if (typeof stats[upgrade.statKey] === 'number') {
          if (upgrade.statKey.endsWith('Mult') || upgrade.statKey === 'critChance' || upgrade.statKey === 'dodgeChance') {
            stats[upgrade.statKey] += bonus;
          } else {
            stats[upgrade.statKey] += bonus;
          }
        }
      }
    });

    return stats;
  }

  // --------------------------------------------------------------------------
  // LEVEL-UP CARD POOL GENERATOR
  // --------------------------------------------------------------------------
  generateLevelUpChoices(player, banishedIds = new Set(), count = 3) {
    const choices = [];

    // 1. Check for Supreme Weapon Evolutions first!
    // Condition: Player has a Level 8 base weapon AND holds the evolution partner passive relic
    player.weapons.forEach(w => {
      if (!w.isEvolved && w.level >= 8) {
        const def = WEAPONS[w.id];
        if (def && def.evolutionPartner && def.evolutionWeapon) {
          const hasPartner = player.passives.some(p => p.id === def.evolutionPartner);
          if (hasPartner && !player.weapons.some(weap => weap.id === def.evolutionWeapon)) {
            const evoDef = WEAPONS[def.evolutionWeapon];
            choices.push({
              type: 'evolution',
              id: evoDef.id,
              name: evoDef.name,
              icon: evoDef.icon,
              desc: evoDef.desc,
              sourceWeaponId: w.id,
              rarity: 'supreme',
            });
          }
        }
      }
    });

    // 2. Existing weapon upgrades (if level < 8)
    player.weapons.forEach(w => {
      if (!w.isEvolved && w.level < 8) {
        const def = WEAPONS[w.id];
        const nextLvl = def.levels[w.level]; // 0-indexed: level 1 currently has w.level = 1, so index 1 is next
        if (nextLvl && !banishedIds.has(w.id)) {
          choices.push({
            type: 'weapon_upgrade',
            id: w.id,
            name: def.name,
            icon: def.icon,
            level: w.level + 1,
            desc: nextLvl.desc,
            rarity: 'rare',
          });
        }
      }
    });

    // 3. New weapon options (if player has < 6 weapons)
    if (player.weapons.length < 6) {
      Object.keys(WEAPONS).forEach(weapId => {
        const def = WEAPONS[weapId];
        if (def.isEvolved) return;
        const alreadyHas = player.weapons.some(w => w.id === weapId);
        if (!alreadyHas && !banishedIds.has(weapId)) {
          choices.push({
            type: 'new_weapon',
            id: weapId,
            name: def.name,
            icon: def.icon,
            level: 1,
            desc: `NEW WEAPON: ${def.desc}`,
            rarity: 'common',
          });
        }
      });
    }

    // 4. Existing passive relic upgrades (if level < maxLevel)
    player.passives.forEach(p => {
      const def = PASSIVES[p.id];
      if (p.level < def.maxLevel && !banishedIds.has(p.id)) {
        choices.push({
          type: 'passive_upgrade',
          id: p.id,
          name: def.name,
          icon: def.icon,
          level: p.level + 1,
          desc: `Rank ${p.level + 1}: ${def.desc}`,
          rarity: 'common',
        });
      }
    });

    // 5. New passive relics (if player has < 6 passives)
    if (player.passives.length < 6) {
      Object.keys(PASSIVES).forEach(pasId => {
        const def = PASSIVES[pasId];
        const alreadyHas = player.passives.some(p => p.id === pasId);
        if (!alreadyHas && !banishedIds.has(pasId)) {
          choices.push({
            type: 'new_passive',
            id: pasId,
            name: def.name,
            icon: def.icon,
            level: 1,
            desc: `NEW RELIC: ${def.desc}`,
            rarity: 'common',
          });
        }
      });
    }

    // Fallback: If pool is exhausted, offer Rice Cake feast (HP heal + Jade)
    if (choices.length === 0) {
      return [{
        type: 'feast',
        id: 'shaman_feast',
        name: 'Sacred Rice Cake Feast (신령의 떡)',
        icon: 'pickup_ricecake',
        desc: 'Restores 40% Max HP and grants 50 Spirit Jade.',
        rarity: 'common',
      }];
    }

    // Shuffle and pick
    this.shuffleArray(choices);
    return choices.slice(0, count);
  }

  shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }
}


// --- engine.js ---
// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - CORE GAME ENGINE & RENDERING
// ============================================================================
class GameEngine {
  constructor(canvas, sprites, sound, progression) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;

    this.sprites = sprites;
    this.sound = sound;
    this.progression = progression;

    // Viewport & Camera
    this.camera = { x: 0, y: 0, targetX: 0, targetY: 0, shakeTime: 0, shakeIntensity: 0 };

    // Game state
    this.state = 'title'; // 'title', 'playing', 'paused', 'levelup', 'chest', 'gameover', 'victory'
    this.elapsedTime = 0;
    this.kills = 0;
    this.jadeCollectedThisRun = 0;
    this.bossesDefeatedThisRun = [];
    this.activeBoss = null;
    this.bossWarningTimer = 0;
    this.bossWarningText = '';

    // Entities
    this.player = null;
    this.enemies = [];
    this.projectiles = [];
    this.enemyProjectiles = [];
    this.groundHazards = [];
    this.effects = []; // shockwaves, slashes, lightning, lasers
    this.particles = [];
    this.floatingTexts = [];
    this.pickups = [];

    // Ambient floating petals/mist
    this.ambientPetals = [];
    for (let i = 0; i < 40; i++) {
      this.ambientPetals.push({
        x: (Math.random() - 0.5) * 2000,
        y: (Math.random() - 0.5) * 2000,
        vx: 30 + Math.random() * 40,
        vy: 20 + Math.random() * 25,
        size: 3 + Math.random() * 3,
        color: Math.random() < 0.7 ? '#ff758f' : '#00f5d4',
      });
    }

    // Fixed decorative world props (Jangseung totems, stone lanterns)
    this.props = [];
    for (let i = 0; i < 60; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 300 + Math.random() * 2500;
      this.props.push({
        type: Math.random() < 0.5 ? 'prop_jangseung' : 'prop_lantern',
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
      });
    }

    // Spatial hash grid for high-speed enemy collision
    this.spatialGrid = new Map();

    // Wave director
    this.waveDirector = new WaveDirector();

    // Input state
    this.keys = {};
    this.virtualJoystick = { active: false, startX: 0, startY: 0, currX: 0, currY: 0, dx: 0, dy: 0 };
    this.mousePos = { x: 0, y: 0 };
    this.setupInputs();

    // Resize handling
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.ctx.imageSmoothingEnabled = false;
  }

  setupInputs() {
    window.addEventListener('keydown', e => {
      this.keys[e.key.toLowerCase()] = true;
      if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
        if (this.state === 'playing') this.pauseGame();
        else if (this.state === 'paused') this.resumeGame();
      }
    });

    window.addEventListener('keyup', e => {
      this.keys[e.key.toLowerCase()] = false;
    });

    // Mouse / Touch Virtual Joystick
    const onPointerDown = e => {
      if (this.state !== 'playing') return;
      this.sound.init();
      this.virtualJoystick.active = true;
      this.virtualJoystick.startX = e.clientX;
      this.virtualJoystick.startY = e.clientY;
      this.virtualJoystick.currX = e.clientX;
      this.virtualJoystick.currY = e.clientY;
      this.virtualJoystick.dx = 0;
      this.virtualJoystick.dy = 0;
    };

    const onPointerMove = e => {
      this.mousePos.x = e.clientX;
      this.mousePos.y = e.clientY;
      if (this.virtualJoystick.active) {
        this.virtualJoystick.currX = e.clientX;
        this.virtualJoystick.currY = e.clientY;
        const rawDx = e.clientX - this.virtualJoystick.startX;
        const rawDy = e.clientY - this.virtualJoystick.startY;
        const dist = Math.hypot(rawDx, rawDy);
        const maxRadius = 60;
        if (dist > 5) {
          const clamped = Math.min(dist, maxRadius);
          this.virtualJoystick.dx = (rawDx / dist) * (clamped / maxRadius);
          this.virtualJoystick.dy = (rawDy / dist) * (clamped / maxRadius);
        } else {
          this.virtualJoystick.dx = 0;
          this.virtualJoystick.dy = 0;
        }
      }
    };

    const onPointerUp = () => {
      this.virtualJoystick.active = false;
      this.virtualJoystick.dx = 0;
      this.virtualJoystick.dy = 0;
    };

    this.canvas.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    this.canvas.addEventListener('touchstart', e => {
      if (e.touches.length > 0) onPointerDown(e.touches[0]);
    }, { passive: false });

    window.addEventListener('touchmove', e => {
      if (e.touches.length > 0) onPointerMove(e.touches[0]);
    }, { passive: false });

    window.addEventListener('touchend', onPointerUp);
  }

  // Poll Gamepad API (Mac compatible with Xbox, DualSense, Switch controllers)
  getGamepadInput() {
    const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (let i = 0; i < gamepads.length; i++) {
      const gp = gamepads[i];
      if (gp && gp.connected) {
        const ax0 = gp.axes[0] || 0;
        const ax1 = gp.axes[1] || 0;
        const deadzone = 0.2;
        let gx = Math.abs(ax0) > deadzone ? ax0 : 0;
        let gy = Math.abs(ax1) > deadzone ? ax1 : 0;
        if (gx !== 0 || gy !== 0) {
          return { x: gx, y: gy };
        }
      }
    }
    return null;
  }

  // --------------------------------------------------------------------------
  // GAME START & INITIALIZATION
  // --------------------------------------------------------------------------
  startRun(characterId) {
    const charDef = CHARACTERS.find(c => c.id === characterId) || CHARACTERS[0];
    const effectiveStats = this.progression.getEffectiveCharacterStats(charDef);

    this.player = {
      charId: charDef.id,
      name: charDef.name,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      facingRight: true,
      walkFrameTimer: 0,
      walkFrame: 1,
      stats: effectiveStats,
      maxHp: effectiveStats.maxHp,
      hp: effectiveStats.maxHp,
      level: 1,
      xp: 0,
      xpNeeded: GAME_CONFIG.BASE_XP_TO_LEVEL,
      invulnTimer: 0,
      revivesRemaining: effectiveStats.revives || 0,
      rerollsRemaining: effectiveStats.rerollCount || 0,
      banishesRemaining: effectiveStats.banishCount || 0,
      banishedIds: new Set(),
      weapons: [new WeaponInstance(charDef.startingWeapon, 1)],
      passives: [],
    };

    this.enemies = [];
    this.projectiles = [];
    this.enemyProjectiles = [];
    this.groundHazards = [];
    this.effects = [];
    this.particles = [];
    this.floatingTexts = [];
    this.pickups = [];

    this.elapsedTime = 0;
    this.kills = 0;
    this.jadeCollectedThisRun = 0;
    this.bossesDefeatedThisRun = [];
    this.activeBoss = null;
    this.bossWarningTimer = 0;

    this.waveDirector = new WaveDirector();
    this.state = 'playing';

    this.camera.x = 0;
    this.camera.y = 0;
    this.camera.targetX = 0;
    this.camera.targetY = 0;

    this.sound.startBGM();
    this.onStateChange('playing');
  }

  pauseGame() {
    if (this.state === 'playing') {
      this.state = 'paused';
      this.onStateChange('paused');
    }
  }

  resumeGame() {
    if (this.state === 'paused') {
      this.state = 'playing';
      this.onStateChange('playing');
    }
  }

  removeEnemy(enemy) {
    if (!enemy) return;
    const idx = this.enemies.indexOf(enemy);
    if (idx !== -1) {
      this.enemies.splice(idx, 1);
    }
  }

  // --------------------------------------------------------------------------
  // SPATIAL HASH GRID
  // --------------------------------------------------------------------------
  rebuildSpatialGrid() {
    this.spatialGrid.clear();
    const cellSize = GAME_CONFIG.SPATIAL_GRID_CELL_SIZE;

    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      if (e.isDead || e.hp <= 0) continue;
      const cx = Math.floor(e.x / cellSize);
      const cy = Math.floor(e.y / cellSize);
      const key = `${cx},${cy}`;
      let cell = this.spatialGrid.get(key);
      if (!cell) {
        cell = [];
        this.spatialGrid.set(key, cell);
      }
      cell.push(e);
    }
  }

  getNearbyEnemies(x, y, radius) {
    const cellSize = GAME_CONFIG.SPATIAL_GRID_CELL_SIZE;
    const minCx = Math.floor((x - radius) / cellSize);
    const maxCx = Math.floor((x + radius) / cellSize);
    const minCy = Math.floor((y - radius) / cellSize);
    const maxCy = Math.floor((y + radius) / cellSize);

    const result = [];
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cy = minCy; cy <= maxCy; cy++) {
        const cell = this.spatialGrid.get(`${cx},${cy}`);
        if (cell) {
          for (let i = 0; i < cell.length; i++) {
            const e = cell[i];
            if (e.isDead || e.hp <= 0) continue;
            const dx = e.x - x;
            const dy = e.y - y;
            if (dx * dx + dy * dy <= radius * radius) {
              result.push(e);
            }
          }
        }
      }
    }
    return result;
  }

  getNearestEnemy(x, y) {
    let nearest = null;
    let minDistSq = Infinity;
    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      if (e.isDead || e.hp <= 0) continue;
      const dx = e.x - x;
      const dy = e.y - y;
      const dSq = dx * dx + dy * dy;
      if (dSq < minDistSq) {
        minDistSq = dSq;
        nearest = e;
      }
    }
    return nearest;
  }

  getRandomEnemies(count) {
    const active = this.enemies.filter(e => !e.isDead && e.hp > 0);
    if (active.length <= count) return [...active];
    const picked = [];
    const copy = [...active];
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * copy.length);
      picked.push(copy[idx]);
      copy.splice(idx, 1);
    }
    return picked;
  }

  // --------------------------------------------------------------------------
  // MAIN TICK UPDATE (60 FPS)
  // --------------------------------------------------------------------------
  update(dt) {
    if (this.state !== 'playing') return;

    this.elapsedTime += dt;

    // Check 15-Minute Run limit for Victory!
    if (this.elapsedTime >= GAME_CONFIG.RUN_TIME_LIMIT_SECONDS) {
      this.triggerVictory();
      return;
    }

    // Update Player Movement & Input
    this.updatePlayer(dt);

    // Update Wave Spawner
    this.waveDirector.update(dt, this.elapsedTime, this.player, this);

    // Update Weapons
    this.player.weapons.forEach(w => w.update(dt, this.player, this));

    // Rebuild spatial grid for fast collision
    this.rebuildSpatialGrid();

    // Update Enemies (cleanly despawn dead enemies)
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.isDead || e.hp <= 0) {
        this.enemies.splice(i, 1);
        continue;
      }
      e.update(dt, this.player, this);
      if (e.isDead || e.hp <= 0) {
        this.enemies.splice(i, 1);
      }
    }

    // Check Enemy vs Player Melee Collisions
    this.checkEnemyPlayerCollisions(dt);

    // Update Projectiles
    this.updateProjectiles(dt);

    // Update Enemy Projectiles
    this.updateEnemyProjectiles(dt);

    // Update Ground Hazards
    this.updateGroundHazards(dt);

    // Update Special Attack Effects (shockwaves, slashes, lasers)
    this.updateEffects(dt);

    // Update Pickups & Magnetism
    this.updatePickups(dt);

    // Update Particles & Floating Text
    this.updateVisualFeedback(dt);

    // Camera follow player with screen shake
    this.updateCamera(dt);

    // Boss Warning Timer
    if (this.bossWarningTimer > 0) {
      this.bossWarningTimer -= dt;
    }
  }

  updatePlayer(dt) {
    const p = this.player;

    // Health Regeneration
    if (p.stats.hpRegen > 0 && p.hp < p.maxHp) {
      p.hp = Math.min(p.maxHp, p.hp + p.stats.hpRegen * dt);
    }

    // Invulnerability timer
    if (p.invulnTimer > 0) {
      p.invulnTimer -= dt;
    }

    // Gather movement direction from Keyboard, Joystick, or Gamepad
    let mx = 0;
    let my = 0;

    if (this.keys['w'] || this.keys['arrowup']) my -= 1;
    if (this.keys['s'] || this.keys['arrowdown']) my += 1;
    if (this.keys['a'] || this.keys['arrowleft']) mx -= 1;
    if (this.keys['d'] || this.keys['arrowright']) mx += 1;

    // Virtual Joystick override
    if (this.virtualJoystick.active && (this.virtualJoystick.dx !== 0 || this.virtualJoystick.dy !== 0)) {
      mx = this.virtualJoystick.dx;
      my = this.virtualJoystick.dy;
    }

    // Gamepad override
    const gp = this.getGamepadInput();
    if (gp) {
      mx = gp.x;
      my = gp.y;
    }

    // Normalize
    const len = Math.hypot(mx, my);
    const baseSpeed = 160 * (p.stats.speedMult || 1.0);

    if (len > 0.05) {
      const dirX = mx / len;
      const dirY = my / len;
      p.vx = dirX * baseSpeed;
      p.vy = dirY * baseSpeed;
      p.facingRight = dirX > 0;

      // Animate walk frames
      p.walkFrameTimer += dt * 8;
      if (p.walkFrameTimer >= 1) {
        p.walkFrame = p.walkFrame === 1 ? 2 : 1;
        p.walkFrameTimer = 0;
      }
    } else {
      p.vx = 0;
      p.vy = 0;
      p.walkFrame = 1;
    }

    p.x += p.vx * dt;
    p.y += p.vy * dt;
  }

  checkEnemyPlayerCollisions(dt) {
    const p = this.player;
    if (p.invulnTimer > 0) return;

    const nearby = this.getNearbyEnemies(p.x, p.y, 28);
    for (let i = 0; i < nearby.length; i++) {
      const e = nearby[i];
      if (e.isDead || e.hp <= 0) continue;
      const dist = Math.hypot(e.x - p.x, e.y - p.y);
      if (dist < 18 + e.radius) {
        this.damagePlayer(e.damage);
        // Thorns reflect damage
        if (p.stats.thornsDmg > 0) {
          e.takeDamage(p.stats.thornsDmg, false, 150, Math.atan2(e.y - p.y, e.x - p.x), this);
        }
        break; // Hit once per frame
      }
    }
  }

  damagePlayer(rawAmount) {
    const p = this.player;

    // Dodge check
    if (p.stats.dodgeChance && Math.random() < p.stats.dodgeChance) {
      this.addDamageNumber(p.x, p.y - 20, 'DODGE!', true, '#00f5d4');
      return;
    }

    // Armor mitigation: reduces flat damage, min 1
    const mitigated = Math.max(1, Math.round(rawAmount - (p.stats.armor || 0)));
    p.hp -= mitigated;
    p.invulnTimer = p.stats.invulnTime || 0.5;

    this.sound.playPlayerHurt();
    this.addCameraShake(6, 0.2);
    this.addDamageNumber(p.x, p.y - 16, mitigated, false, '#e63946');

    if (p.hp <= 0) {
      // Check Revives
      if (p.revivesRemaining > 0) {
        p.revivesRemaining--;
        p.hp = Math.round(p.maxHp * 0.6);
        p.invulnTimer = 2.0;
        this.sound.playThunderGong();
        this.addCameraShake(14, 0.5);
        this.addShockwave(p.x, p.y, 350, 200, 400, '#ffb703', true);
        this.addDamageNumber(p.x, p.y - 25, 'REVIVED!', true, '#ffd166');
      } else {
        this.triggerGameOver();
      }
    }
  }

  updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const proj = this.projectiles[i];
      proj.lifetime -= dt;

      // Homing for talismans
      if (proj.type === 'talisman') {
        if (!proj.target || proj.target.isDead || proj.target.hp <= 0) {
          proj.target = this.getNearestEnemy(proj.x, proj.y);
        }
        if (proj.target) {
          const angle = Math.atan2(proj.target.y - proj.y, proj.target.x - proj.x);
          proj.vx = Math.cos(angle) * proj.speed;
          proj.vy = Math.sin(angle) * proj.speed;
        }
      }

      proj.x += proj.vx * dt;
      proj.y += proj.vy * dt;

      // Check collision with nearby enemies (guard against undefined radius)
      const hitRadius = (proj.radius || 12) + 15;
      const hits = this.getNearbyEnemies(proj.x, proj.y, hitRadius);
      if (hits.length > 0) {
        if (proj.type === 'talisman' || proj.blastRadius) {
          // Explode
          this.sound.playTalismanExplode();
          this.addExplosion(proj.x, proj.y, proj.blastRadius, proj.damage, proj.color);
          this.projectiles.splice(i, 1);
          continue;
        }

        const isCrit = Math.random() < (this.player.stats.critChance || 0.1);
        const finalDmg = isCrit ? Math.round(proj.damage * (this.player.stats.critMult || 1.5)) : proj.damage;

        hits[0].takeDamage(finalDmg, isCrit, proj.knockback, Math.atan2(proj.vy, proj.vx), this);

        if (proj.pierce && proj.pierce > 1) {
          proj.pierce--;
        } else {
          this.projectiles.splice(i, 1);
          continue;
        }
      }

      if (proj.lifetime <= 0) {
        this.projectiles.splice(i, 1);
      }
    }
  }

  updateEnemyProjectiles(dt) {
    const p = this.player;
    for (let i = this.enemyProjectiles.length - 1; i >= 0; i--) {
      const ep = this.enemyProjectiles[i];
      ep.lifetime -= dt;
      ep.x += ep.vx * dt;
      ep.y += ep.vy * dt;

      const dist = Math.hypot(ep.x - p.x, ep.y - p.y);
      if (dist < ep.radius + 14) {
        this.damagePlayer(ep.damage);
        this.enemyProjectiles.splice(i, 1);
        continue;
      }

      if (ep.lifetime <= 0) {
        this.enemyProjectiles.splice(i, 1);
      }
    }
  }

  updateGroundHazards(dt) {
    for (let i = this.groundHazards.length - 1; i >= 0; i--) {
      const h = this.groundHazards[i];
      h.duration -= dt;
      h.tickTimer -= dt;

      if (h.tickTimer <= 0) {
        h.tickTimer = 0.3; // Burns every 0.3s
        const enemies = this.getNearbyEnemies(h.x, h.y, h.radius);
        enemies.forEach(e => {
          e.takeDamage(h.damage, false, 20, 0, this);
          e.applySlow(0.4, h.slowMult || 0.6);
        });
      }

      if (h.duration <= 0) {
        this.groundHazards.splice(i, 1);
      }
    }
  }

  updateEffects(dt) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const eff = this.effects[i];
      eff.duration -= dt;

      if (eff.type === 'shockwave') {
        eff.currRadius += (eff.maxRadius - eff.currRadius) * 12 * dt;
        // Hit enemies once when shockwave passes through
        if (!eff.hitEnemies) eff.hitEnemies = new Set();
        const targets = this.getNearbyEnemies(eff.x, eff.y, eff.currRadius);
        targets.forEach(t => {
          if (!eff.hitEnemies.has(t)) {
            eff.hitEnemies.add(t);
            const isCrit = Math.random() < (this.player.stats.critChance || 0.1);
            const dmg = isCrit ? Math.round(eff.damage * (this.player.stats.critMult || 1.5)) : eff.damage;
            t.takeDamage(dmg, isCrit, eff.knockback, Math.atan2(t.y - eff.y, t.x - eff.x), this);
            if (eff.stun) t.applyStun(0.8);
          }
        });
      } else if (eff.type === 'laser') {
        // Continuous beam hit tick
        eff.tickTimer = (eff.tickTimer || 0) - dt;
        if (eff.tickTimer <= 0) {
          eff.tickTimer = 0.2;
          const hits = this.getEnemiesAlongLine(eff.x1, eff.y1, eff.x2, eff.y2, eff.width);
          hits.forEach(t => {
            const isCrit = Math.random() < (this.player.stats.critChance || 0.1);
            const dmg = isCrit ? Math.round(eff.damage * (this.player.stats.critMult || 1.5)) : eff.damage;
            t.takeDamage(dmg, isCrit, 60, Math.atan2(eff.y2 - eff.y1, eff.x2 - eff.x1), this);
          });
        }
      }

      if (eff.duration <= 0) {
        this.effects.splice(i, 1);
      }
    }
  }

  getEnemiesAlongLine(x1, y1, x2, y2, width) {
    const hits = [];
    const lineLen = Math.hypot(x2 - x1, y2 - y1);
    if (lineLen === 0) return hits;

    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      const u = ((e.x - x1) * (x2 - x1) + (e.y - y1) * (y2 - y1)) / (lineLen * lineLen);
      if (u >= 0 && u <= 1) {
        const px = x1 + u * (x2 - x1);
        const py = y1 + u * (y2 - y1);
        const dist = Math.hypot(e.x - px, e.y - py);
        if (dist <= width + e.radius) {
          hits.push(e);
        }
      }
    }
    return hits;
  }

  updatePickups(dt) {
    const p = this.player;
    const magnetRadius = 75 * (p.stats.magnetMult || 1.0);

    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const item = this.pickups[i];
      const dx = p.x - item.x;
      const dy = p.y - item.y;
      const dist = Math.hypot(dx, dy);

      // Magnet attraction
      if (dist < magnetRadius) {
        const pullSpeed = GAME_CONFIG.PICKUP_ATTRACT_SPEED;
        item.x += (dx / dist) * pullSpeed * dt;
        item.y += (dy / dist) * pullSpeed * dt;
      }

      // Collect item
      if (dist < 22) {
        if (item.type === 'xp') {
          this.sound.playSoulPickup();
          const xpGained = Math.round(item.value * (p.stats.xpMult || 1.0));
          this.addXp(xpGained);
        } else if (item.type === 'jade') {
          this.sound.playJadePickup();
          this.jadeCollectedThisRun += item.value;
          this.addDamageNumber(item.x, item.y - 12, `+${item.value} 옥`, false, '#52b788');
        } else if (item.type === 'ricecake') {
          this.sound.playLevelUp();
          const heal = Math.round(p.maxHp * (item.value / 100));
          p.hp = Math.min(p.maxHp, p.hp + heal);
          this.addDamageNumber(p.x, p.y - 18, `+${heal} HP`, false, '#48cae4');
        } else if (item.type === 'chest') {
          this.openChest(item.chestType);
        }

        this.pickups.splice(i, 1);
      }
    }
  }

  addXp(amount) {
    const p = this.player;
    p.xp += amount;

    if (p.xp >= p.xpNeeded) {
      p.xp -= p.xpNeeded;
      p.level++;
      p.xpNeeded = Math.round(p.xpNeeded * GAME_CONFIG.XP_SCALING);
      this.sound.playLevelUp();
      this.triggerLevelUp();
    }
  }

  triggerLevelUp() {
    this.state = 'levelup';
    const choices = this.progression.generateLevelUpChoices(this.player, this.player.banishedIds, 3);
    this.onLevelUpPrompt(choices);
  }

  applyLevelUpChoice(choice) {
    const p = this.player;

    if (choice.type === 'evolution') {
      // Replace base weapon with supreme evolution
      const baseIdx = p.weapons.findIndex(w => w.id === choice.sourceWeaponId);
      if (baseIdx !== -1) {
        p.weapons[baseIdx] = new WeaponInstance(choice.id, 1, true);
      } else {
        p.weapons.push(new WeaponInstance(choice.id, 1, true));
      }
    } else if (choice.type === 'weapon_upgrade') {
      const weap = p.weapons.find(w => w.id === choice.id);
      if (weap) weap.level++;
    } else if (choice.type === 'new_weapon') {
      p.weapons.push(new WeaponInstance(choice.id, 1));
    } else if (choice.type === 'passive_upgrade') {
      const pas = p.passives.find(pr => pr.id === choice.id);
      if (pas) pas.level++;
      this.recalculatePlayerPassiveStats();
    } else if (choice.type === 'new_passive') {
      p.passives.push({ id: choice.id, level: 1 });
      this.recalculatePlayerPassiveStats();
    } else if (choice.type === 'feast') {
      p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.4));
      this.jadeCollectedThisRun += 50;
    }

    this.state = 'playing';
    this.onStateChange('playing');
  }

  recalculatePlayerPassiveStats() {
    const p = this.player;
    const baseEffective = this.progression.getEffectiveCharacterStats(CHARACTERS.find(c => c.id === p.charId));

    p.passives.forEach(pas => {
      if (pas.id === 'jade_magatama') baseEffective.magnetMult += 0.15 * pas.level;
      if (pas.id === 'silk_ribbon') baseEffective.speedMult += 0.08 * pas.level;
      if (pas.id === 'tiger_amulet') baseEffective.damageMult += 0.12 * pas.level;
      if (pas.id === 'incense_burner') baseEffective.areaMult += 0.10 * pas.level;
      if (pas.id === 'prayer_beads') baseEffective.cooldownMult -= 0.07 * pas.level;
      if (pas.id === 'turtle_shield') baseEffective.armor += 1 * pas.level;
      if (pas.id === 'ginseng_root') {
        baseEffective.maxHp += 25 * pas.level;
        baseEffective.hpRegen += 0.5 * pas.level;
      }
      if (pas.id === 'brass_coin') {
        baseEffective.jadeMult += 0.25 * pas.level;
        baseEffective.luckMult += 0.10 * pas.level;
      }
    });

    p.stats = baseEffective;
    p.maxHp = baseEffective.maxHp;
  }

  openChest(chestType) {
    this.state = 'chest';
    this.sound.playChestOpen();

    let count = 1;
    let jadeDrop = 100;
    if (chestType === 'gold') {
      count = Math.random() < 0.3 ? 3 : 1;
      jadeDrop = 150;
    } else if (chestType === 'divine') {
      count = 3;
      jadeDrop = 300;
    } else if (chestType === 'celestial') {
      count = 5;
      jadeDrop = 800;
    }

    jadeDrop = Math.round(jadeDrop * (this.player.stats.chestBonusMult || 1.0));
    this.jadeCollectedThisRun += jadeDrop;

    // Grab available upgrades for chest
    const choices = this.progression.generateLevelUpChoices(this.player, this.player.banishedIds, count);
    choices.forEach(c => this.applyLevelUpChoice(c));

    this.onChestOpened({
      chestType,
      jadeGained: jadeDrop,
      upgrades: choices,
    });
  }

  addKill(enemy) {
    this.kills++;
    if (enemy.isBoss) {
      this.bossesDefeatedThisRun.push(enemy.defId);
      if (this.activeBoss === enemy) {
        this.activeBoss = null;
      }
    }
  }

  showBossWarning(name) {
    this.bossWarningTimer = 4.0;
    this.bossWarningText = `WARNING: ${name} HAS AWAKENED!`;
    this.sound.playThunderGong();
    this.addCameraShake(12, 0.6);
  }

  triggerGameOver() {
    if (this.state === 'gameover' || this.state === 'victory') return;
    this.state = 'gameover';
    this.sound.stopBGM();
    this.onStateChange('gameover');
    const newlyUnlocked = this.progression.recordRunResults({
      kills: this.kills,
      level: this.player ? this.player.level : 1,
      survivalSeconds: Math.floor(this.elapsedTime),
      jadeCollected: this.jadeCollectedThisRun,
      bossesDefeated: this.bossesDefeatedThisRun,
      victory: false,
    });

    this.onGameOver({
      victory: false,
      kills: this.kills,
      level: this.player ? this.player.level : 1,
      survivalSeconds: Math.floor(this.elapsedTime),
      jadeGained: this.jadeCollectedThisRun,
      newlyUnlocked,
    });
  }

  triggerVictory() {
    if (this.state === 'gameover' || this.state === 'victory') return;
    this.state = 'victory';
    this.sound.stopBGM();
    this.sound.playLevelUp();
    this.onStateChange('victory');

    const newlyUnlocked = this.progression.recordRunResults({
      kills: this.kills,
      level: this.player ? this.player.level : 1,
      survivalSeconds: Math.floor(this.elapsedTime),
      jadeCollected: this.jadeCollectedThisRun + 1000, // Victory bonus jade!
      bossesDefeated: this.bossesDefeatedThisRun,
      victory: true,
    });

    this.onGameOver({
      victory: true,
      kills: this.kills,
      level: this.player ? this.player.level : 1,
      survivalSeconds: Math.floor(this.elapsedTime),
      jadeGained: this.jadeCollectedThisRun + 1000,
      newlyUnlocked,
    });
  }

  // --------------------------------------------------------------------------
  // CAMERA & VISUAL FEEDBACK
  // --------------------------------------------------------------------------
  addCameraShake(intensity, duration) {
    this.camera.shakeIntensity = intensity;
    this.camera.shakeTime = duration;
  }

  updateCamera(dt) {
    const p = this.player;
    this.camera.targetX = p.x - this.canvas.width / 2;
    this.camera.targetY = p.y - this.canvas.height / 2;

    // Smooth lerp
    this.camera.x += (this.camera.targetX - this.camera.x) * 8 * dt;
    this.camera.y += (this.camera.targetY - this.camera.y) * 8 * dt;

    if (this.camera.shakeTime > 0) {
      this.camera.shakeTime -= dt;
      this.camera.x += (Math.random() - 0.5) * this.camera.shakeIntensity;
      this.camera.y += (Math.random() - 0.5) * this.camera.shakeIntensity;
    }
  }

  addDamageNumber(x, y, text, isCrit = false, customColor = null) {
    this.floatingTexts.push({
      x,
      y,
      text: `${text}`,
      isCrit,
      color: customColor || (isCrit ? '#ffb703' : '#ffffff'),
      vy: -55,
      lifetime: 0.8,
      opacity: 1.0,
    });
  }

  addDeathParticles(x, y, color) {
    for (let i = 0; i < 14; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 40 + Math.random() * 120;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 3,
        color,
        lifetime: 0.4 + Math.random() * 0.3,
      });
    }
  }

  addExplosion(x, y, radius, damage, color = '#ffd166') {
    this.addShockwave(x, y, radius, damage, 180, color);
    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 60 + Math.random() * 160;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 3 + Math.random() * 4,
        color,
        lifetime: 0.5,
      });
    }
  }

  addShockwave(x, y, maxRadius, damage, knockback, color = '#ffd166', stun = false) {
    this.effects.push({
      type: 'shockwave',
      x,
      y,
      currRadius: 10,
      maxRadius,
      damage,
      knockback,
      color,
      stun,
      duration: 0.45,
    });
  }

  addSlash(x, y, angle, range, damage, knockback, color = '#ffffff') {
    this.effects.push({
      type: 'slash',
      x,
      y,
      angle,
      range,
      damage,
      knockback,
      color,
      duration: 0.22,
    });

    // Check hit immediately on slash angle cone
    const targets = this.getNearbyEnemies(x, y, range);
    targets.forEach(t => {
      const enemyAngle = Math.atan2(t.y - y, t.x - x);
      let diff = Math.abs(enemyAngle - angle);
      if (diff > Math.PI) diff = Math.PI * 2 - diff;
      if (diff < Math.PI * 0.45) {
        const isCrit = Math.random() < (this.player.stats.critChance || 0.1);
        const dmg = isCrit ? Math.round(damage * (this.player.stats.critMult || 1.5)) : damage;
        t.takeDamage(dmg, isCrit, knockback, angle, this);
      }
    });
  }

  addThunderStrike(x, y, radius, damage, stunDuration = 0.6) {
    this.effects.push({
      type: 'thunder',
      x,
      y,
      radius,
      duration: 0.35,
    });

    const targets = this.getNearbyEnemies(x, y, radius);
    targets.forEach(t => {
      const isCrit = Math.random() < (this.player.stats.critChance || 0.1);
      const dmg = isCrit ? Math.round(damage * (this.player.stats.critMult || 1.5)) : damage;
      t.takeDamage(dmg, isCrit, 220, 0, this);
      t.applyStun(stunDuration);
    });
  }

  addLaserBeam(x1, y1, x2, y2, damage, width, duration) {
    this.effects.push({
      type: 'laser',
      x1,
      y1,
      x2,
      y2,
      damage,
      width,
      duration,
    });
  }

  updateVisualFeedback(dt) {
    // Floating combat text
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.lifetime -= dt;
      ft.y += ft.vy * dt;
      ft.opacity = Math.max(0, ft.lifetime / 0.8);
      if (ft.lifetime <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }

    // Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.lifetime -= dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.lifetime <= 0) {
        this.particles.splice(i, 1);
      }
    }

    // Ambient cherry blossom petals
    const px = this.player.x;
    const py = this.player.y;
    this.ambientPetals.forEach(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.x > px + 800) p.x = px - 800;
      if (p.y > py + 600) p.y = py - 600;
    });
  }

  // --------------------------------------------------------------------------
  // RENDERING ENGINE
  // --------------------------------------------------------------------------
  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.fillStyle = '#0f1115';
    ctx.fillRect(0, 0, w, h);

    if (this.state === 'title') return;

    ctx.save();
    // Apply camera translation
    ctx.translate(-Math.floor(this.camera.x), -Math.floor(this.camera.y));

    // 1. Draw Infinite Tiled Ground
    this.renderGround(ctx);

    // 2. Draw World Props (Stone Jangseung Totems & Pagoda Lanterns)
    this.renderProps(ctx);

    // 3. Draw Ground Hazards (Burning salt puddles)
    this.renderGroundHazards(ctx);

    // 4. Draw Pickups (Souls, Jade coins, rice cakes, chests)
    this.renderPickups(ctx);

    // 5. Draw Enemies
    this.renderEnemies(ctx);

    // 6. Draw Player
    this.renderPlayer(ctx);

    // 7. Draw Orbiting Foxfires / Urns
    this.renderOrbitingWeapons(ctx);

    // 8. Draw Projectiles
    this.renderProjectiles(ctx);

    // 9. Draw Enemy Projectiles
    this.renderEnemyProjectiles(ctx);

    // 10. Draw Attack Effects (shockwaves, slashes, thunder strikes, lasers)
    this.renderEffects(ctx);

    // 11. Draw Particles
    this.renderParticles(ctx);

    // 12. Draw Floating Damage Text
    this.renderFloatingText(ctx);

    // 13. Draw Ambient Petals
    this.renderAmbientPetals(ctx);

    ctx.restore();

    // 14. Screen-Space HUD (Bars, timer, kills, jade, boss warning, joystick)
    this.renderHUD(ctx);
  }

  renderGround(ctx) {
    const baseTile = this.sprites.get('tile_ground');
    if (!baseTile) return;
    const mossTile = this.sprites.get('tile_ground_moss') || baseTile;
    const blossomTile = this.sprites.get('tile_ground_blossom') || baseTile;

    const tileSize = 64;
    const startX = Math.floor(this.camera.x / tileSize) * tileSize;
    const endX = startX + this.canvas.width + tileSize * 2;
    const startY = Math.floor(this.camera.y / tileSize) * tileSize;
    const endY = startY + this.canvas.height + tileSize * 2;

    for (let x = startX; x < endX; x += tileSize) {
      const gx = x / tileSize;
      for (let y = startY; y < endY; y += tileSize) {
        const gy = y / tileSize;
        // Deterministic spatial hash for subtle moss/blossom variation
        let h = (Math.imul(gx, 374761393) + Math.imul(gy, 668265263)) | 0;
        h = Math.imul(h ^ (h >>> 13), 1274126177);
        const roll = ((h ^ (h >>> 16)) >>> 0) % 20;
        const tile = roll < 5 ? mossTile : (roll < 8 ? blossomTile : baseTile);
        ctx.drawImage(tile, x, y);
      }
    }
  }

  renderProps(ctx) {
    for (let i = 0; i < this.props.length; i++) {
      const p = this.props[i];
      const img = this.sprites.get(p.type);
      if (img) {
        ctx.drawImage(img, p.x - img.width / 2, p.y - img.height / 2);
      }
    }
  }

  renderGroundHazards(ctx) {
    this.groundHazards.forEach(h => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.radius, 0, Math.PI * 2);
      ctx.fill();

      // Salt speckles
      ctx.fillStyle = '#ffffff';
      for (let j = 0; j < 6; j++) {
        const ox = Math.cos(j) * (h.radius * 0.6);
        const oy = Math.sin(j) * (h.radius * 0.6);
        ctx.fillRect(h.x + ox, h.y + oy, 3, 3);
      }
    });
  }

  renderPickups(ctx) {
    this.pickups.forEach(item => {
      let img = null;
      if (item.type === 'xp') img = this.sprites.get(item.soulType);
      else if (item.type === 'jade') img = this.sprites.get('pickup_jade');
      else if (item.type === 'ricecake') img = this.sprites.get('pickup_ricecake');
      else if (item.type === 'chest') {
        img = this.sprites.get(item.chestType === 'celestial' ? 'chest_celestial' : 'chest_gold');
      }

      if (img) {
        ctx.drawImage(img, item.x - img.width / 2, item.y - img.height / 2);
      }
    });
  }

  renderEnemies(ctx) {
    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      if (e.isDead || e.hp <= 0) continue;
      const img = this.sprites.get(e.sprite);
      if (!img) continue;

      ctx.save();
      ctx.translate(e.x, e.y);

      // Flash white when damaged
      if (e.hitFlashTimer > 0) {
        ctx.filter = 'brightness(2.5)';
      }

      // Flip sprite based on movement direction
      if (e.vx > 0) {
        ctx.scale(-1, 1);
      }

      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      ctx.restore();

      // Health bar for Bosses or wounded elites
      if (e.isBoss || e.hp < e.maxHp) {
        const barW = e.isBoss ? 48 : 24;
        const barH = 4;
        const hpPct = Math.max(0, e.hp / e.maxHp);
        ctx.fillStyle = '#111315';
        ctx.fillRect(e.x - barW / 2, e.y - e.radius - 12, barW, barH);
        ctx.fillStyle = e.isBoss ? '#f72585' : '#e63946';
        ctx.fillRect(e.x - barW / 2, e.y - e.radius - 12, barW * hpPct, barH);
      }
    }
  }

  renderPlayer(ctx) {
    const p = this.player;
    if (!p) return;

    // Sprite lookup with robust fallbacks
    const frame = p.walkFrame || 1;
    const spriteKey = `${p.charId}_f${frame}`;
    const img = this.sprites.get(spriteKey) ||
                this.sprites.get(`char_${p.charId}_f${frame}`) ||
                this.sprites.get(p.charId) ||
                this.sprites.get(`char_${p.charId}`);

    ctx.save();
    ctx.translate(Math.round(p.x), Math.round(p.y));

    // 1. Shaman Drop Shadow on Ground
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.ellipse(0, 16, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Subtle Spiritual Ki Aura
    ctx.strokeStyle = 'rgba(0, 245, 212, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.stroke();

    // 3. Invulnerability Flashing
    if (p.invulnTimer > 0 && Math.floor(Date.now() / 80) % 2 === 0) {
      ctx.globalAlpha = 0.4;
    }

    // 4. Directional Flip
    if (!p.facingRight) {
      ctx.scale(-1, 1);
    }

    // 5. Draw Sprite (scaled cleanly to 36x36 for crisp pixel visibility)
    if (img) {
      ctx.drawImage(img, -18, -20, 36, 36);
    } else {
      // Guaranteed Visible Fallback Shaman Figure
      ctx.fillStyle = '#ffdfba'; // Face
      ctx.fillRect(-6, -14, 12, 10);
      ctx.fillStyle = '#111315'; // Gat Hat
      ctx.fillRect(-12, -18, 24, 4);
      ctx.fillRect(-7, -26, 14, 8);
      ctx.fillStyle = '#e63946'; // Red Hanbok Robe
      ctx.fillRect(-9, -4, 18, 18);
      ctx.fillStyle = '#ffd166'; // Yellow Belt
      ctx.fillRect(-9, 0, 18, 4);
      ctx.fillStyle = '#f8f9fa'; // White Socks/Shoes
      ctx.fillRect(-7, 14, 5, 4);
      ctx.fillRect(2, 14, 5, 4);
    }

    ctx.restore();
  }

  renderOrbitingWeapons(ctx) {
    const p = this.player;
    // Check if player has Dokkaebi Foxfire
    const foxfire = p.weapons.find(w => w.id === 'dokkaebi_fire');
    if (foxfire) {
      const stats = foxfire.getStats(p);
      const count = stats.orbitCount || 2;
      const radius = (stats.orbitRadius || 95) * stats.areaMult;
      const fireImg = this.sprites.get('icon_foxfire');

      for (let i = 0; i < count; i++) {
        const angle = foxfire.orbitAngle + (i * Math.PI * 2) / count;
        const fx = p.x + Math.cos(angle) * radius;
        const fy = p.y + Math.sin(angle) * radius;

        if (fireImg) {
          ctx.drawImage(fireImg, fx - 12, fy - 12, 24, 24);
        }

        // Damage contact enemies
        const enemies = this.getNearbyEnemies(fx, fy, 18);
        enemies.forEach(e => {
          e.takeDamage(stats.damage * 0.35, false, 40, angle, this);
          e.applyBurn(1.5, stats.damage * 0.8);
        });
      }
    }

    // Check Azure Inferno Urn (Supreme)
    const urn = p.weapons.find(w => w.id === 'azure_inferno_urn');
    if (urn) {
      const stats = urn.getStats(p);
      const count = stats.orbitCount || 10;
      const radius = stats.orbitRadius * stats.areaMult;
      const fireImg = this.sprites.get('icon_foxfire');

      for (let i = 0; i < count; i++) {
        const angle = urn.orbitAngle + (i * Math.PI * 2) / count;
        const fx = p.x + Math.cos(angle) * radius;
        const fy = p.y + Math.sin(angle) * radius;
        if (fireImg) {
          ctx.drawImage(fireImg, fx - 12, fy - 12, 24, 24);
        }
        const enemies = this.getNearbyEnemies(fx, fy, 22);
        enemies.forEach(e => {
          e.takeDamage(stats.damage * 0.45, false, 80, angle, this);
          e.applyBurn(2.0, stats.damage);
        });
      }
    }

    // Check Purifying Salt Barrier (Supreme)
    const barrier = p.weapons.find(w => w.id === 'purifying_salt_barrier');
    if (barrier) {
      const stats = barrier.getStats(p);
      const radius = stats.radius * stats.areaMult;
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.7)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Continuous burn contact
      const enemies = this.getNearbyEnemies(p.x, p.y, radius);
      enemies.forEach(e => {
        e.takeDamage(stats.damage * 0.3, false, 40, Math.atan2(e.y - p.y, e.x - p.x), this);
        e.applySlow(0.3, stats.slowMult);
      });
    }
  }

  renderProjectiles(ctx) {
    this.projectiles.forEach(pr => {
      if (pr.type === 'fan_blade') {
        const img = this.sprites.get('icon_fan');
        ctx.save();
        ctx.translate(pr.x, pr.y);
        ctx.rotate(Math.atan2(pr.vy, pr.vx));
        if (img) ctx.drawImage(img, -10, -10, 20, 20);
        ctx.restore();
      } else if (pr.type === 'talisman') {
        const img = this.sprites.get('icon_talisman');
        ctx.save();
        ctx.translate(pr.x, pr.y);
        ctx.rotate(Math.atan2(pr.vy, pr.vx) + Math.PI / 2);
        if (img) ctx.drawImage(img, -10, -12, 20, 24);
        ctx.restore();
      } else if (pr.type === 'dragon_comet') {
        ctx.fillStyle = pr.color;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, pr.radius * 0.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (pr.type === 'typhoon') {
        ctx.fillStyle = 'rgba(82, 183, 136, 0.35)';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#52b788';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    });
  }

  renderEnemyProjectiles(ctx) {
    this.enemyProjectiles.forEach(ep => {
      ctx.fillStyle = ep.color;
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, ep.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, ep.radius * 0.4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  renderEffects(ctx) {
    this.effects.forEach(eff => {
      if (eff.type === 'shockwave') {
        const alpha = Math.max(0, eff.duration / 0.45);
        ctx.strokeStyle = eff.color;
        ctx.lineWidth = 5;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(eff.x, eff.y, eff.currRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1.0;
      } else if (eff.type === 'slash') {
        ctx.save();
        ctx.translate(eff.x, eff.y);
        ctx.rotate(eff.angle);
        ctx.strokeStyle = eff.color;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(0, 0, eff.range, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.stroke();
        ctx.restore();
      } else if (eff.type === 'thunder') {
        // Lightning bolt down to earth
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(eff.x - 20, eff.y - 450);
        ctx.lineTo(eff.x + 10, eff.y - 250);
        ctx.lineTo(eff.x - 15, eff.y - 120);
        ctx.lineTo(eff.x, eff.y);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.beginPath();
        ctx.arc(eff.x, eff.y, eff.radius, 0, Math.PI * 2);
        ctx.fill();
      } else if (eff.type === 'laser') {
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.85)';
        ctx.lineWidth = eff.width;
        ctx.beginPath();
        ctx.moveTo(eff.x1, eff.y1);
        ctx.lineTo(eff.x2, eff.y2);
        ctx.stroke();

        // White core
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = eff.width * 0.4;
        ctx.beginPath();
        ctx.moveTo(eff.x1, eff.y1);
        ctx.lineTo(eff.x2, eff.y2);
        ctx.stroke();
      }
    });
  }

  renderParticles(ctx) {
    this.particles.forEach(p => {
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
  }

  renderFloatingText(ctx) {
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';

    this.floatingTexts.forEach(ft => {
      ctx.fillStyle = ft.color;
      ctx.globalAlpha = ft.opacity;
      if (ft.isCrit) {
        ctx.font = 'bold 18px monospace';
        ctx.fillText(`★ ${ft.text}!`, ft.x, ft.y);
      } else {
        ctx.font = 'bold 13px monospace';
        ctx.fillText(ft.text, ft.x, ft.y);
      }
      ctx.globalAlpha = 1.0;
    });
  }

  renderAmbientPetals(ctx) {
    this.ambientPetals.forEach(p => {
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
  }

  renderHUD(ctx) {
    const p = this.player;
    const w = this.canvas.width;

    // 1. Top Experience Bar
    const xpPct = Math.min(1.0, p.xp / p.xpNeeded);
    ctx.fillStyle = '#111315';
    ctx.fillRect(0, 0, w, 12);
    ctx.fillStyle = '#00f5d4';
    ctx.fillRect(0, 0, w * xpPct, 12);

    // 2. Player Level Display
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`LV. ${p.level}`, 14, 26);

    // 3. Player HP Bar
    const hpPct = Math.max(0, p.hp / p.maxHp);
    const hpBarW = 200;
    const hpBarH = 14;
    ctx.fillStyle = '#111315';
    ctx.fillRect(14, 34, hpBarW, hpBarH);
    ctx.fillStyle = hpPct > 0.3 ? '#e63946' : '#d90429';
    ctx.fillRect(14, 34, hpBarW * hpPct, hpBarH);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(`${Math.ceil(p.hp)} / ${p.maxHp} HP`, 20, 45);

    // 4. Timer & Survival Clock (Centered)
    const mins = Math.floor(this.elapsedTime / 60);
    const secs = Math.floor(this.elapsedTime % 60);
    const timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffb703';
    ctx.fillText(timeStr, w / 2, 38);

    // 5. Kills & Spirit Jade (Top Right)
    ctx.textAlign = 'right';
    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`☠ KILLS: ${this.kills}`, w - 16, 28);
    ctx.fillStyle = '#52b788';
    ctx.fillText(`❖ JADE: +${this.jadeCollectedThisRun}`, w - 16, 48);

    // 6. Active Weapons & Relics Icons (Bottom Left)
    const iconSize = 32;
    p.weapons.forEach((weap, idx) => {
      const def = WEAPONS[weap.id];
      if (def) {
        const icon = this.sprites.get(def.icon);
        const ix = 16 + idx * (iconSize + 8);
        const iy = this.canvas.height - 48;
        ctx.fillStyle = weap.isEvolved ? '#ffb703' : '#1d3557';
        ctx.fillRect(ix - 2, iy - 2, iconSize + 4, iconSize + 4);
        if (icon) ctx.drawImage(icon, ix, iy, iconSize, iconSize);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(weap.isEvolved ? 'MAX' : `L${weap.level}`, ix + iconSize - 2, iy + iconSize - 2);
      }
    });

    p.passives.forEach((pas, idx) => {
      const icon = this.sprites.get(pas.id === 'jade_magatama' ? 'icon_magatama' :
                                   pas.id === 'silk_ribbon' ? 'icon_ribbon' :
                                   pas.id === 'tiger_amulet' ? 'icon_tiger' :
                                   pas.id === 'incense_burner' ? 'icon_burner' :
                                   pas.id === 'prayer_beads' ? 'icon_rosary' :
                                   pas.id === 'turtle_shield' ? 'icon_turtle' :
                                   pas.id === 'ginseng_root' ? 'icon_ginseng' : 'icon_coin');
      const ix = 16 + idx * (iconSize + 8);
      const iy = this.canvas.height - 88;
      ctx.fillStyle = '#2d6a4f';
      ctx.fillRect(ix - 2, iy - 2, iconSize + 4, iconSize + 4);
      if (icon) ctx.drawImage(icon, ix, iy, iconSize, iconSize);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`R${pas.level}`, ix + iconSize - 2, iy + iconSize - 2);
    });

    // 7. Boss Warning Banner
    if (this.bossWarningTimer > 0) {
      ctx.fillStyle = 'rgba(230, 57, 70, 0.85)';
      ctx.fillRect(0, 70, w, 40);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(this.bossWarningText, w / 2, 96);
    }

    // 8. Virtual Joystick visual feedback (if touching or mouse dragging)
    if (this.virtualJoystick.active) {
      const vj = this.virtualJoystick;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(vj.startX, vj.startY, 60, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(0, 245, 212, 0.6)';
      ctx.beginPath();
      ctx.arc(vj.startX + vj.dx * 60, vj.startY + vj.dy * 60, 22, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // State change callback hooks for HTML UI
  onStateChange(newState) {}
  onLevelUpPrompt(choices) {}
  onChestOpened(data) {}
  onGameOver(results) {}
}


// --- main.js ---
// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - MAIN APPLICATION & UI CONTROLLER
// ============================================================================





class GameApp {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.sprites = new SpriteManager();
    this.sound = new SoundManager();
    this.progression = new ProgressionManager();
    this.engine = new GameEngine(this.canvas, this.sprites, this.sound, this.progression);

    this.selectedCharId = 'aegisshi';
    this.activeCodexTab = 'armory';
    this.currentLevelUpChoices = [];

    this.bindEngineEvents();
    this.bindUIEvents();
    this.updateJadeDisplays();

    // Start 60 FPS Engine Loop
    this.lastTime = performance.now();
    requestAnimationFrame(t => this.loop(t));
  }

  loop(currentTime) {
    const dt = Math.min(0.1, (currentTime - this.lastTime) / 1000);
    this.lastTime = currentTime;

    this.engine.update(dt);
    this.engine.render();

    requestAnimationFrame(t => this.loop(t));
  }

  updateJadeDisplays() {
    const jade = this.progression.saveData.spiritJade;
    document.querySelectorAll('.spirit-jade-count').forEach(el => {
      el.textContent = jade.toLocaleString();
    });
  }

  // --------------------------------------------------------------------------
  // ENGINE EVENT BINDINGS
  // --------------------------------------------------------------------------
  bindEngineEvents() {
    this.engine.onStateChange = state => {
      this.handleStateChange(state);
    };

    this.engine.onLevelUpPrompt = choices => {
      this.currentLevelUpChoices = choices;
      this.renderLevelUpModal(choices);
    };

    this.engine.onChestOpened = data => {
      this.renderChestModal(data);
    };

    this.engine.onGameOver = results => {
      this.renderGameOverModal(results);
      this.updateJadeDisplays();
    };
  }

  handleStateChange(state) {
    const pauseMenu = document.getElementById('pause-modal');
    if (state === 'paused') {
      pauseMenu.classList.remove('hidden');
      this.renderPauseStats();
    } else {
      pauseMenu.classList.add('hidden');
    }
  }

  // --------------------------------------------------------------------------
  // UI BINDINGS & SCREEN NAVIGATION
  // --------------------------------------------------------------------------
  bindUIEvents() {
    // Navigation Buttons
    document.getElementById('btn-play').addEventListener('click', () => {
      this.sound.init();
      this.showScreen('char-select-screen');
      this.renderCharacterSelect();
    });

    document.getElementById('btn-codex').addEventListener('click', () => {
      this.sound.init();
      this.showScreen('codex-screen');
      this.renderCodexUpgrades();
    });

    document.getElementById('btn-bestiary').addEventListener('click', () => {
      this.sound.init();
      this.showScreen('bestiary-screen');
      this.renderBestiary();
    });

    // Sound Toggle
    const soundToggle = document.getElementById('btn-sound-toggle');
    soundToggle.addEventListener('click', () => {
      this.sound.init();
      this.sound.setMuted(!this.sound.muted);
      soundToggle.textContent = this.sound.muted ? '🔇 SOUND: OFF' : '🔊 SOUND: ON';
    });

    // Back to Title buttons
    document.querySelectorAll('.btn-back-title').forEach(btn => {
      btn.addEventListener('click', () => {
        this.showScreen('title-screen');
        this.updateJadeDisplays();
      });
    });

    // Codex Tabs
    document.querySelectorAll('.codex-tab-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        document.querySelectorAll('.codex-tab-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.activeCodexTab = e.target.dataset.tab;
        this.renderCodexUpgrades();
      });
    });

    // Codex Refund All
    document.getElementById('btn-codex-refund').addEventListener('click', () => {
      const refund = this.progression.refundAllUpgrades();
      this.updateJadeDisplays();
      this.renderCodexUpgrades();
      alert(`All upgrades reset! Refunded ${refund.toLocaleString()} Spirit Jade.`);
    });

    // Codex Export Save
    document.getElementById('btn-export-save').addEventListener('click', () => {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(this.progression.saveData, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', 'k_shaman_save.json');
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    });

    // Codex Import Save
    document.getElementById('btn-import-save').addEventListener('click', () => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json';
      input.onchange = e => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = event => {
          try {
            const importedData = JSON.parse(event.target.result);
            if (importedData && typeof importedData === 'object') {
              this.progression.mergeData(importedData);
              this.updateJadeDisplays();
              this.renderCodexUpgrades();
              alert('Save data successfully imported and synced!');
            }
          } catch (err) {
            alert('Invalid JSON save file: ' + err.message);
          }
        };
        reader.readAsText(file);
      };
      input.click();
    });

    // Character Select: Start Run
    document.getElementById('btn-start-run').addEventListener('click', () => {
      this.showScreen('game-screen');
      this.engine.startRun(this.selectedCharId);
    });

    // Auto-save progress if tab is closed or refreshed mid-run
    const saveActiveRun = () => {
      if (this.engine && (this.engine.state === 'playing' || this.engine.state === 'paused')) {
        this.progression.recordRunResults({
          kills: this.engine.kills,
          level: this.engine.player ? this.engine.player.level : 1,
          survivalSeconds: Math.floor(this.engine.elapsedTime),
          jadeCollected: this.engine.jadeCollectedThisRun,
          bossesDefeated: this.engine.bossesDefeatedThisRun,
          victory: false,
        });
      }
    };
    window.addEventListener('beforeunload', saveActiveRun);
    window.addEventListener('pagehide', saveActiveRun);

    // Pause Menu Controls
    document.getElementById('btn-resume').addEventListener('click', () => {
      this.engine.resumeGame();
    });

    document.getElementById('btn-abandon').addEventListener('click', () => {
      document.getElementById('pause-modal').classList.add('hidden');
      this.engine.triggerGameOver();
    });

    // Game Over / Victory Modal Return
    document.getElementById('btn-return-shrine').addEventListener('click', () => {
      document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
      this.engine.state = 'title';
      this.showScreen('title-screen');
      this.updateJadeDisplays();
    });

    // Level-up Reroll & Banish
    document.getElementById('btn-levelup-reroll').addEventListener('click', () => {
      const p = this.engine.player;
      if (p.rerollsRemaining > 0) {
        p.rerollsRemaining--;
        const choices = this.progression.generateLevelUpChoices(p, p.banishedIds, 3);
        this.currentLevelUpChoices = choices;
        this.renderLevelUpModal(choices);
      }
    });

    // Chest Claim
    document.getElementById('btn-claim-chest').addEventListener('click', () => {
      document.getElementById('chest-modal').classList.add('hidden');
      this.engine.state = 'playing';
      this.engine.onStateChange('playing');
    });
  }

  showScreen(screenId) {
    if (screenId !== 'game-screen') {
      document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
    }
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    const target = document.getElementById(screenId);
    if (target) target.classList.remove('hidden');
  }

  appendCanvasOrImg(container, sourceCanvas, className = '', width = 48, height = 48) {
    if (!container || !sourceCanvas) return;
    try {
      const img = document.createElement('img');
      img.className = className;
      img.src = sourceCanvas.toDataURL();
      container.appendChild(img);
    } catch (e) {
      const mini = document.createElement('canvas');
      mini.width = width;
      mini.height = height;
      mini.className = className;
      const ctx = mini.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sourceCanvas, 0, 0, width, height);
      container.appendChild(mini);
    }
  }

  // --------------------------------------------------------------------------
  // CHARACTER SELECT SCREEN
  // --------------------------------------------------------------------------
  renderCharacterSelect() {
    const list = document.getElementById('char-list');
    list.innerHTML = '';

    CHARACTERS.forEach(char => {
      const isUnlocked = this.progression.saveData.unlockedCharacters.includes(char.id);
      const isSelected = this.selectedCharId === char.id;

      const card = document.createElement('div');
      card.className = `char-card ${isSelected ? 'selected' : ''} ${!isUnlocked ? 'locked' : ''}`;

      const startingWeapDef = WEAPONS[char.startingWeapon];

      card.innerHTML = `
        <div class="char-card-inner">
          <div class="char-portrait-box"></div>
          <div class="char-info">
            <h3 class="char-name">${char.name}</h3>
            <span class="char-title">${char.title}</span>
            <p class="char-desc">${char.desc}</p>
            <div class="char-weapon-badge">
              <span class="weap-icon-slot"></span>
              <span>Weapon: ${startingWeapDef ? startingWeapDef.name : char.startingWeapon}</span>
            </div>
            ${!isUnlocked ? `<div class="lock-condition">🔒 Unlock: ${char.unlockDesc}</div>` : ''}
          </div>
        </div>
      `;

      // Render Portrait
      const portraitBox = card.querySelector('.char-portrait-box');
      const portraitCanvas = this.sprites.get(char.portrait) ||
                             this.sprites.get(`${char.id}_f1`) ||
                             this.sprites.get(char.id);
      this.appendCanvasOrImg(portraitBox, portraitCanvas, 'char-pixel-img', 52, 52);

      // Render Weapon Icon
      const weapIconSlot = card.querySelector('.weap-icon-slot');
      const weapIcon = startingWeapDef ? this.sprites.get(startingWeapDef.icon) : null;
      this.appendCanvasOrImg(weapIconSlot, weapIcon, 'weap-icon-mini', 16, 16);

      if (isUnlocked) {
        card.addEventListener('click', () => {
          this.selectedCharId = char.id;
          this.renderCharacterSelect();
        });
      }

      list.appendChild(card);
    });

    // Update Start Button status
    const isSelectedUnlocked = this.progression.saveData.unlockedCharacters.includes(this.selectedCharId);
    const startBtn = document.getElementById('btn-start-run');
    startBtn.disabled = !isSelectedUnlocked;
    startBtn.textContent = isSelectedUnlocked ? 'START EXORCISM RITUAL (출정)' : 'CHARACTER LOCKED';
  }

  // --------------------------------------------------------------------------
  // CODEX UPGRADE MATRIX (4 Categorized Tabs)
  // --------------------------------------------------------------------------
  renderCodexUpgrades() {
    this.updateJadeDisplays();
    const container = document.getElementById('codex-grid');
    container.innerHTML = '';

    const tabUpgrades = CODEX_UPGRADES.filter(u => u.tab === this.activeCodexTab);

    tabUpgrades.forEach(upgrade => {
      const currentRank = this.progression.saveData.codexRanks[upgrade.id] || 0;
      const isMax = currentRank >= upgrade.maxRank;
      const cost = this.progression.getUpgradeCost(upgrade);
      const canAfford = this.progression.canAffordUpgrade(upgrade);

      const card = document.createElement('div');
      card.className = `codex-card ${isMax ? 'maxed' : ''}`;

      // Rank progress pips
      let rankPips = '';
      for (let r = 1; r <= upgrade.maxRank; r++) {
        rankPips += `<span class="rank-pip ${r <= currentRank ? 'filled' : ''}"></span>`;
      }

      // Bonus description calculation
      let bonusText = '';
      if (upgrade.statKey.endsWith('Mult') || upgrade.statKey === 'critChance' || upgrade.statKey === 'dodgeChance') {
        const totalBonus = Math.round(upgrade.bonusPerRank * currentRank * 100);
        const nextBonus = Math.round(upgrade.bonusPerRank * (currentRank + 1) * 100);
        bonusText = `Current: +${totalBonus}% ${isMax ? '' : `➔ Next: +${nextBonus}%`}`;
      } else {
        const totalBonus = upgrade.bonusPerRank * currentRank;
        const nextBonus = upgrade.bonusPerRank * (currentRank + 1);
        bonusText = `Current: +${totalBonus} ${isMax ? '' : `➔ Next: +${nextBonus}`}`;
      }

      card.innerHTML = `
        <div class="codex-card-header">
          <h4>${upgrade.name}</h4>
          <span class="rank-badge">${currentRank} / ${upgrade.maxRank}</span>
        </div>
        <p class="codex-desc">${upgrade.desc}</p>
        <div class="codex-pips">${rankPips}</div>
        <div class="codex-stat-preview">${bonusText}</div>
        <div class="codex-card-footer">
          ${isMax ? '<span class="max-label">MASTERED</span>' : `
            <button class="btn-buy-upgrade ${canAfford ? '' : 'disabled'}" data-id="${upgrade.id}">
              ❖ ${cost.toLocaleString()} JADE
            </button>
          `}
        </div>
      `;

      if (!isMax) {
        const buyBtn = card.querySelector('.btn-buy-upgrade');
        buyBtn.addEventListener('click', () => {
          if (this.progression.purchaseUpgrade(upgrade.id)) {
            this.sound.playJadePickup();
            this.renderCodexUpgrades();
          }
        });
      }

      container.appendChild(card);
    });
  }

  // --------------------------------------------------------------------------
  // BESTIARY & FOLKLORE SCREEN
  // --------------------------------------------------------------------------
  renderBestiary() {
    const list = document.getElementById('bestiary-list');
    list.innerHTML = '';

    const bestiaryItems = [
      { name: 'Mulgwisin (물귀신)', desc: 'Drowned water ghost. Slowly creeps up to drag victims into the depths.', sprite: 'enemy_mulgwisin' },
      { name: 'Dalgyal Gwisin (달걀귀신)', desc: 'Faceless egg ghost. An ominous floating harbinger of doom.', sprite: 'enemy_dalgyal' },
      { name: 'Cheonyeo Gwisin (처녀귀신)', desc: 'White-robed mourning maiden ghost. Screams as she ambushes with rapid speed.', sprite: 'enemy_cheonyeo' },
      { name: 'Dokkaebi Clubber (도깨비 졸개)', desc: 'Horned mischievous goblin wielding a heavy spiked wooden club (Bangmangi).', sprite: 'enemy_dokkaebi' },
      { name: 'Joseon Gangsi (강시)', desc: 'Hopping corpse sealed with a yellow talisman on its forehead. Tough defense.', sprite: 'enemy_gangsi' },
      { name: 'Changui (창귀)', desc: 'Spectral tiger thrall. Fast predator spirit that ambushes from the darkness.', sprite: 'enemy_changui' },
      { name: 'Dokkaebi Shaman (화염 도깨비)', desc: 'Wields mystical blue ghost flames that shoot seeking embers.', sprite: 'enemy_fire_caster' },
      { name: 'Great Dokkaebi King (도깨비 대왕)', desc: 'Minute 3 Overlord. Smashes the earth with a giant club, summoning hordes.', sprite: 'boss_dokkaebi_king' },
      { name: 'Jeoseung Saja (저승사자)', desc: 'Minute 7 Emissary of the Netherworld. Wields the black death scythe.', sprite: 'boss_grim_reaper' },
      { name: 'Thousand-Year Gumiho (천년구미호)', desc: 'Minute 12 Nine-Tailed Fox Empress. Unleashes celestial spirit barrage.', sprite: 'boss_gumiho' },
    ];

    bestiaryItems.forEach(item => {
      const card = document.createElement('div');
      card.className = 'bestiary-card';
      const spriteCanvas = this.sprites.get(item.sprite);

      card.innerHTML = `
        <div class="bestiary-portrait"></div>
        <div class="bestiary-info">
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
        </div>
      `;

      const portraitBox = card.querySelector('.bestiary-portrait');
      this.appendCanvasOrImg(portraitBox, spriteCanvas, 'bestiary-img', 44, 44);

      list.appendChild(card);
    });
  }

  // --------------------------------------------------------------------------
  // IN-GAME MODALS: LEVEL-UP, CHEST, PAUSE, GAMEOVER
  // --------------------------------------------------------------------------
  renderLevelUpModal(choices) {
    const modal = document.getElementById('levelup-modal');
    const container = document.getElementById('levelup-cards-container');
    container.innerHTML = '';

    const p = this.engine.player;
    document.getElementById('levelup-reroll-count').textContent = p.rerollsRemaining;
    document.getElementById('btn-levelup-reroll').disabled = p.rerollsRemaining <= 0;

    choices.forEach(choice => {
      const card = document.createElement('div');
      card.className = `levelup-card ${choice.rarity === 'supreme' ? 'supreme-evolution' : ''}`;

      const iconCanvas = this.sprites.get(choice.icon);

      card.innerHTML = `
        <div class="levelup-card-header">
          <div class="levelup-icon-slot"></div>
          <div>
            <h4>${choice.name}</h4>
            <span class="levelup-type-badge">${choice.type.toUpperCase().replace('_', ' ')}</span>
          </div>
        </div>
        <p class="levelup-card-desc">${choice.desc}</p>
      `;

      this.appendCanvasOrImg(card.querySelector('.levelup-icon-slot'), iconCanvas, 'levelup-icon', 36, 36);

      card.addEventListener('click', () => {
        modal.classList.add('hidden');
        this.engine.applyLevelUpChoice(choice);
      });

      container.appendChild(card);
    });

    modal.classList.remove('hidden');
  }

  renderChestModal(data) {
    const modal = document.getElementById('chest-modal');
    const container = document.getElementById('chest-rewards-container');
    container.innerHTML = '';

    document.getElementById('chest-title').textContent =
      data.chestType === 'celestial' ? '★ CELESTIAL RELIC CHEST! ★' :
      data.chestType === 'divine' ? '❖ DIVINE SPIRIT CHEST! ❖' : 'TREASURE CHEST OPENED!';

    document.getElementById('chest-jade-gain').textContent = `+${data.jadeGained.toLocaleString()} Spirit Jade`;

    data.upgrades.forEach(u => {
      const item = document.createElement('div');
      item.className = 'chest-item-reward';
      const iconCanvas = this.sprites.get(u.icon);
      const slot = document.createElement('span');
      this.appendCanvasOrImg(slot, iconCanvas, 'chest-icon', 28, 28);
      item.appendChild(slot);
      const text = document.createElement('span');
      text.textContent = ` ${u.name} (Acquired!)`;
      item.appendChild(text);
      container.appendChild(item);
    });

    modal.classList.remove('hidden');
  }

  renderPauseStats() {
    const p = this.engine.player;
    if (!p) return;

    const weapList = document.getElementById('pause-weapons-list');
    weapList.innerHTML = '';
    p.weapons.forEach(w => {
      const def = WEAPONS[w.id];
      const iconCanvas = def ? this.sprites.get(def.icon) : null;
      const div = document.createElement('div');
      div.className = 'pause-item';
      const slot = document.createElement('span');
      this.appendCanvasOrImg(slot, iconCanvas, 'pause-mini-icon', 20, 20);
      div.appendChild(slot);
      const text = document.createElement('span');
      text.textContent = ` ${def.name} - ${w.isEvolved ? 'SUPREME' : `Lv ${w.level}`}`;
      div.appendChild(text);
      weapList.appendChild(div);
    });

    const passList = document.getElementById('pause-passives-list');
    passList.innerHTML = '';
    p.passives.forEach(pas => {
      const def = PASSIVES[pas.id];
      const iconCanvas = def ? this.sprites.get(def.icon) : null;
      const div = document.createElement('div');
      div.className = 'pause-item';
      const slot = document.createElement('span');
      this.appendCanvasOrImg(slot, iconCanvas, 'pause-mini-icon', 20, 20);
      div.appendChild(slot);
      const text = document.createElement('span');
      text.textContent = ` ${def.name} - Rank ${pas.level}`;
      div.appendChild(text);
      passList.appendChild(div);
    });
  }

  renderGameOverModal(results) {
    const modal = document.getElementById('gameover-modal');
    document.getElementById('gameover-title').textContent = results.victory ? '☀️ DAWN OF PURIFICATION (대승리) ☀️' : '💀 SPIRIT VESSEL SHATTERED 💀';
    document.getElementById('gameover-subtitle').textContent = results.victory ?
      'The morning sun rises over Mount Baekdu. All darkness and evil spirits have been exorcised!' :
      'Your ki was exhausted before the rite was complete. Strengthen your vessel in the Codex.';

    document.getElementById('stat-time').textContent = `${Math.floor(results.survivalSeconds / 60)}m ${results.survivalSeconds % 60}s`;
    document.getElementById('stat-kills').textContent = results.kills.toLocaleString();
    document.getElementById('stat-level').textContent = results.level;
    document.getElementById('stat-jade').textContent = `+${results.jadeGained.toLocaleString()}`;

    const unlockBox = document.getElementById('new-unlocks-box');
    if (results.newlyUnlocked && results.newlyUnlocked.length > 0) {
      unlockBox.classList.remove('hidden');
      unlockBox.innerHTML = '<h4>★ NEW CHARACTER UNLOCKED! ★</h4>' +
        results.newlyUnlocked.map(c => `<p><strong>${c.name}</strong> is now playable in the character selection!</p>`).join('');
    } else {
      unlockBox.classList.add('hidden');
    }

    modal.classList.remove('hidden');
  }
}

// Boot application upon DOM ready
window.addEventListener('DOMContentLoaded', () => {
  window.app = new GameApp();
});



})();
