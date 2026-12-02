// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - META UPGRADES & PROGRESSION SYSTEM
// ============================================================================

import { CODEX_UPGRADES, CHARACTERS, WEAPONS, PASSIVES } from './constants.js';

const SAVE_KEY = 'k_shaman_survivors_save_v1';

export class ProgressionManager {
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
