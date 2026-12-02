// ============================================================================
// K-SHAMAN SURVIVORS (만신: 령 서바이벌) - MAIN APPLICATION & UI CONTROLLER
// ============================================================================

import { SpriteManager } from './sprites.js';
import { SoundManager } from './audio.js';
import { ProgressionManager } from './upgrades.js';
import { GameEngine } from './engine.js';
import { CHARACTERS, CODEX_UPGRADES, WEAPONS, PASSIVES } from './constants.js';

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
