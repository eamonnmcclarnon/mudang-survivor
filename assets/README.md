# 🎨 Custom Sprite Assets Guide

The game automatically checks this `assets/` directory on startup. 
- **If your custom PNG image exists:** The game uses your custom artwork!
- **If not yet created:** The game automatically falls back to the built-in procedural pixel art.

No code modifications are necessary. Just drop your PNG files into the matching folders below and refresh the browser (running via `./play.sh`)!

---

## 📁 Directory Structure & Recommended Sizes

### 1. `assets/characters/`
Character sprites can either be:
- **A 2-frame walking strip** *(Recommended)*: **64 × 32 px** (two 32×32 frames side by side: Frame 1 on the left, Frame 2 on the right).
- **A single static image**: **32 × 32 px** (will be used for both idle and walk).

| Filename | Character | Description |
| :--- | :--- | :--- |
| `aegisshi.png` | Aegisshi Mudang | Young Shamaness (Red Chima, Yellow Jeogori, Brass Bells) |
| `baksu.png` | Baksu Demon-Bane | Martial Exorcist (Gat Hat, Blue/White Robe, Peachwood Sword) |
| `talchum.png` | Talchum Dancer | Masked Performer (Hahoetal Mask, Multi-Color Sleeves, Fan) |
| `pansu.png` | Pansu Diviner | Blindfolded Astrologer (Dark Robe, Brass Gong) |
| `sanshin_dosa.png` | Sanshin Dosa | Mountain Sage (Tiger Shawl, Staff, Dokkaebi Fire) |
| `astronomer.png` | Gwansanggam | Royal Astrologer (Samo Hat, Crimson Court Robe, Talismans) |

---

### 2. `assets/enemies/`
Recommended resolution: **32 × 32 px** (Transparent PNG)

| Filename | Spirit Name | Description |
| :--- | :--- | :--- |
| `mulgwisin.png` | Mulgwisin (물귀신) | Drowned Water Ghost (Seaweed hair, dripping cyan) |
| `dalgyal.png` | Dalgyal Gwisin (달걀귀신) | Faceless Egg Ghost (Smooth pale floating apparition) |
| `cheonyeo.png` | Cheonyeo Gwisin (처녀귀신) | Mourning Maiden Ghost (White robe, raven hair, red mouth) |
| `dokkaebi.png` | Dokkaebi Clubber (도깨비 졸개) | Horned Goblin (Spiked wooden Bangmangi club, tiger loincloth) |
| `gangsi.png` | Joseon Gangsi (강시) | Hopping Sealed Corpse (Blue robe, yellow forehead talisman) |
| `changui.png` | Changui (창귀) | Spectral Tiger Thrall (Predator stripes, amber eyes, claws) |
| `fire_caster.png` | Dokkaebi Shaman (화염 도깨비) | Blue Flame Caster (Horn headdress, cyan hands) |

---

### 3. `assets/bosses/`
Recommended resolution: **64 × 64 px** or **72 × 72 px** (Transparent PNG)

| Filename | Boss Name | Recommended Size |
| :--- | :--- | :--- |
| `dokkaebi_king.png` | Great Dokkaebi King (도깨비 대왕) | 64 × 64 px |
| `grim_reaper.png` | Jeoseung Saja (저승사자 - Grim Reaper) | 64 × 64 px |
| `gumiho.png` | Thousand-Year Gumiho (천년구미호) | 72 × 72 px (9 tails) |

---

### 4. `assets/weapons/`
Recommended resolution: **24 × 24 px** or **32 × 32 px** (Transparent PNG)

**Base Weapons:**
- `bells.png` — Spirit Bells (령방울)
- `sword.png` — Peachwood Blade (벽사목검)
- `fan.png` — Five-Color Fan (오방선)
- `talisman.png` — Cinnabar Talismans (주사부적)
- `foxfire.png` — Dokkaebi Foxfire (도깨비불)
- `gong.png` — Thunder Gong (벽력징)
- `salt.png` — Purifying Salt (소금 뿌리기)
- `mirror.png` — Celestial Mirror (명도경)

**Supreme Evolved Relics:**
- `nine_divine_chimes.png` — Nine Divine Chimes (구령방울)
- `seven_star_sword.png` — Seven-Star Sword (칠성검)
- `typhoon_five_gods.png` — Typhoon of Five Gods (오방신풍)
- `grand_binding_seal.png` — Grand Binding Seal (천지결계부)
- `azure_inferno_urn.png` — Azure Inferno Urn (청화 도깨비로)
- `dragon_thunder.png` — Dragon King’s Thunder (용왕 뇌전)
- `purifying_barrier.png` — Purifying Barrier (금줄 결계)
- `sun_moon_mirror.png` — Sun & Moon Mirror (태양일월경)

---

### 5. `assets/relics/`
Recommended resolution: **24 × 24 px** (Transparent PNG)

- `magatama.png` — Jade Magatama (곡옥)
- `silk_ribbon.png` — Five-Color Ribbon (오색천)
- `tiger_amulet.png` — Tiger Tooth Amulet (호랑이 부적)
- `incense_burner.png` — Sacred Incense Burner (청동 향로)
- `rosary_beads.png` — Peachwood Rosary (벽사 염주)
- `turtle_shield.png` — Black Tortoise Shell (현무갑)
- `ginseng_root.png` — Thousand-Year Ginseng (천년 산삼)
- `brass_coin.png` — Sangpyeong Tongbo (상평통보)

---

### 6. `assets/environment/`
- `ground.png` — **64 × 64 px** seamless repeating tile (stone shrine flagstone)
- `ground_moss.png` — **64 × 64 px** seamless flagstone variant with mountain moss
- `ground_blossom.png` — **64 × 64 px** seamless flagstone variant with fallen cherry-blossom petals
- `jangseung.png` — **32 × 48 px** Korean carved wooden totem post
- `lantern.png` — **32 × 40 px** stone pagoda lantern with cyan flame
- `chest_gold.png` — **32 × 32 px** treasure chest
- `chest_celestial.png` — **32 × 32 px** divine glowing chest

---

## 💡 Photoshop & Pixel Art Tips
1. **Canvas Mode**: RGB Color, 8-bit.
2. **Background**: Transparent.
3. **Resizing / Exporting**: When saving or scaling in Photoshop, always set the Resample algorithm to **`Nearest Neighbor (Preserve Hard Edges)`** so your pixels stay crisp and sharp without blur.
4. **Testing**: Run `./play.sh` in Terminal to serve via `http://localhost:8080`, save your PNG, and hit `Cmd + R` in your browser to see your art live in game!
