// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - ENEMY SPAWNER & BESTIARY AI
// ============================================================================

import { ENEMIES } from './constants.js';

export class EnemyInstance {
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
export class WaveDirector {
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
