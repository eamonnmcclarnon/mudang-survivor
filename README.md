# 만신 : 령 서바이벌 (K-Shaman Survivors)

A retro Korean occult grimdark horde survival game inspired by *Vampire Survivors* and Korean shamanic folklore (*Manshin / Mudang* exorcism traditions).

Built natively for macOS to run smoothly at 60 FPS in any browser (Safari, Chrome) with zero installation, procedural pixel art, and a Web Audio traditional Korean percussion synthesizer.

---

## ⚡ Quick Start

You can start playing immediately in either of two ways:

1. **Directly open in browser**:
   Double-click `index.html` or run:
   ```bash
   open index.html
   ```
2. **Or launch with the local runner script**:
   ```bash
   ./play.sh
   ```

---

## 🎮 Controls

| Action | Control |
| :--- | :--- |
| **Move Shaman** | **`W` `A` `S` `D`** or **Arrow Keys** |
| **Mouse / Touch** | **Click & Drag** anywhere on screen (Virtual Joystick) |
| **Gamepad** | **Analog Left Stick** (Full Mac Gamepad API support for DualSense, Xbox, Switch Pro) |
| **Pause / Stats** | **`ESC`** or **`P`** |
| **Attack** | **Automatic!** Focus on positioning, dodging, and collecting soul essence. |

---

## 🕯️ Characters Roster

1. **Aegisshi Mudang (애기씨 무당)** - *The Young Shaman*
   - Starting Weapon: **Spirit Bells (령방울)**
   - Perks: +25% Soul Magnet Radius, +15% Luck, +10% XP Gain.
   - *Unlocked by default.*

2. **Baksu Demon-Bane (박수 무당)** - *Fierce Exorcist Priest*
   - Starting Weapon: **Peachwood Blade (벽사목검)**
   - Perks: +30% Attack Damage, +2 Armor, -10% Move Speed.
   - *Unlock:* Exorcise 500 spirits in total.

3. **Talchum Dancer (탈춤 광대)** - *Masked Spirit Acrobat*
   - Starting Weapon: **Five-Color Fan (오방선)**
   - Perks: +20% Move Speed, +15% Dodge Chance, +1 Piercing Wind.
   - *Unlock:* Reach Player Level 15 in any run.

4. **Pansu Diviner (판수 점술사)** - *Blind Astrologer*
   - Starting Weapon: **Thunder Gong (벽력징)**
   - Perks: +25% Area of Effect, -15% Cooldowns, -20 Max HP.
   - *Unlock:* Survive for at least 8 minutes in a single run.

5. **Sanshin Dosa (산신 도사)** - *Mountain Hermit*
   - Starting Weapon: **Dokkaebi Foxfire (도깨비불)**
   - Perks: +1 Additional Projectile, +1.5 HP/s Regeneration, +10% Burn Damage.
   - *Unlock:* Accumulate 1,500 Spirit Jade across all runs.

6. **Gwansanggam (관상감 학자)** - *Royal Astrologer*
   - Starting Weapon: **Cinnabar Talismans (주사부적)**
   - Perks: +25% Projectile Speed, +20% Critical Hit Chance, +50% Crit Damage.
   - *Unlock:* Vanquish the Joseon Grim Reaper (*Jeoseung Saja*).

---

## ⚔️ Weapons & Supreme Evolutions

When a base weapon reaches **Level 8** and you possess its **Passive Relic**, level-up choices or treasure chests will offer the **Supreme Evolution**:

| Base Weapon | Passive Relic | Supreme Evolution | Effect |
| :--- | :--- | :--- | :--- |
| **Spirit Bells** (령방울) | Jade Magatama | **Nine Divine Chimes** (구령방울) | Continuous holy resonance aura that stuns & vaporizes spirits. |
| **Peachwood Blade** (벽사목검) | Tiger Amulet | **Seven-Star Sword** (칠성검) | 360° impenetrable vortex of celestial slicing blades. |
| **Five-Color Fan** (오방선) | Silk Ribbon | **Typhoon of Five Gods** (오방신풍) | Giant piercing elemental typhoons that shred through swarms. |
| **Cinnabar Talismans** (주사부적) | Incense Burner | **Grand Binding Seal** (천지결계부) | Carpet-bombs the battlefield with chain-reaction holy explosions. |
| **Dokkaebi Foxfire** (도깨비불) | Ginseng Root | **Azure Inferno Urn** (청화 도깨비로) | 10 dense orbiting fireballs launching seeking dragon comets. |
| **Thunder Gong** (벽력징) | Rosary Beads | **Dragon King’s Thunder** (용왕 뇌전) | Screen-wide continuous apocalyptic dragon lightning strikes. |
| **Purifying Salt** (소금 뿌리기) | Turtle Shield | **Purifying Barrier** (금줄 결계) | Permanent sacred Geumjul rope and salt boundary damaging all who enter. |
| **Celestial Mirror** (명도경) | Brass Coin | **Sun & Moon Death Ray** (태양일월경) | Twin colossal orbital beams of solar and lunar wrath. |

---

## 📜 The Manshin Codex (Huge 4-Tab Upgrade Tree)

Earn **Spirit Jade (영옥)** by exorcising spirits, slaying elites, and opening golden chests. All purchased upgrades persist permanently across all runs and shamans:

1. **Tab 1: Sacred Armory (신구전)**
   - Sacred Smite (+Damage), Spiritual Scope (+Area), East Wind Flight (+Projectile Speed), Multi-Invocation (+Projectiles), Banishment Wave (+Knockback), Third Eye Gaze (+Crit Chance), Rending Strike (+Crit Damage).
2. **Tab 2: Ki & Vessel (신체단련)**
   - Primordial Danjeon (+Max HP), Pine Tree Breath (+HP Regen), Golden Bell Armor (+Armor), Cloud Walking (+Move Speed), Ghostly Slip (+Dodge Chance), Aegis of the Sun (+Invincibility Duration).
3. **Tab 3: Divine Rites (강신 & 신력)**
   - Trance Cadence (-Cooldowns), Lingering Incense (+Spell Duration), Spike of the Thorn Bush (+Thorns Reflect), Soul Communion (+XP Gain), Celestial Attraction (+Magnet Radius), Curse of Sins (+Status Burn Damage).
4. **Tab 4: Karma & Fortune (운명 & 벽사)**
   - Prosperity Charm (+Spirit Jade Multiplier), Heaven’s Auspice (+Luck), Divination Peach Toss (+Rerolls), Exorcism Banishment (+Banishes), Rite of Rebirth (+Revives upon death!), Dokkaebi’s Bag (+Chest Bonus).

*Note: You can click **REFUND ALL (초기화)** at any time in the Codex to receive 100% of your Spirit Jade back and reconfigure your build!*

---

## 👹 15-Minute Survival Waves & Bosses

- **Minute 0–3:** Mulgwisin (water ghosts), Dalgyal Gwisin (egg ghosts), and Cheonyeo Gwisin (maiden ghosts).
- **Minute 3:00 — Boss 1: Great Dokkaebi King (도깨비 대왕)**: Ground-smashing club shockwaves and goblin summoner. Drops a Gold Chest!
- **Minute 4–7:** Gangsi (hopping talisman corpses) and Changui (spectral tiger ambushes).
- **Minute 7:00 — Boss 2: Jeoseung Saja (저승사자 - Joseon Grim Reaper)**: Death scythe waves, shadow blink. Drops a Divine Chest!
- **Minute 8–12:** Dokkaebi Fire Shamans and high-density swarms.
- **Minute 12:00 — Boss 3: Thousand-Year Gumiho (천년구미호 - Nine-Tailed Fox Empress)**: 9-tail spirit orbs, illusion duplicates, devastating barrage. Drops a Celestial Chest!
- **Minute 15:00 — Dawn of Purification (대승리)**: The morning sun rises over the sacred mountain, banishing all darkness!

---

## 🛠️ Code Structure

- `index.html` - Game container, UI overlays, and styling links
- `css/style.css` - Authentic Korean Dancheong aesthetic & responsive styling
- `bundle.js` - Zero-dependency unified bundle for direct offline browser play
- `play.sh` - One-click terminal launcher
- `build.sh` - Bundle compiler script
- `js/`:
  - `constants.js` - Balance configs, palettes, characters, weapons, relics, upgrades, enemies
  - `sprites.js` - Procedural 16x16 / 24x24 / 32x32 pixel art sprite engine
  - `audio.js` - Web Audio API Korean percussion & pentatonic drone synthesizer
  - `weapons.js` - Weapon attack simulation & supreme evolutions
  - `enemies.js` - Bestiary behaviors, boss logic & 15-minute wave director
  - `upgrades.js` - Meta-progression codex & save manager (`localStorage`)
  - `engine.js` - 60 FPS physics loop, input, spatial grid, particle effects, renderer
  - `main.js` - UI flow, modal controllers, and application entry
