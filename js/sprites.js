// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - PROCEDURAL PIXEL ART GENERATOR
// Generates crisp, retro 16x16 / 24x24 / 32x32 pixel sprites into cached canvases
// ============================================================================

export class SpriteManager {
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
