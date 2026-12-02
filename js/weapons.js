// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - WEAPONS & COMBAT ENGINE
// ============================================================================

import { WEAPONS } from './constants.js';

export class WeaponInstance {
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
