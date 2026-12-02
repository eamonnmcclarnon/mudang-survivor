// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - CORE GAME ENGINE & RENDERING
// ============================================================================

import { GAME_CONFIG, PALETTE, CHARACTERS, WEAPONS } from './constants.js';
import { WeaponInstance } from './weapons.js';
import { WaveDirector } from './enemies.js';

export class GameEngine {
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
