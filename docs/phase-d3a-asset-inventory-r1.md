# D3A Asset Inventory & Publication Eligibility R1

**Date:** 12 December 2026  
**Website branch:** `metaphy-portfolio-dev-v2-x`  
**Source repositories:** `rzuyura/MphyDem-Project`, `rzuyura/Y-Project-Asset-Minigame`, plus user Library artifacts.  
**Status:** Inventory reviewed. Publication eligibility assigned conservatively. This document does not authorize a production release.

## Executive finding

The live website repository contains only one image asset, `assets/metaphy-mark.svg`. Most of the existing homepage and Portfolio visuals are CSS-created graphics. The source projects do contain authentic visual material, but it belongs to different product families and has different evidence quality.

The strongest verified public-facing material currently available is a set of **MetaphyDungeon editor screenshots** from its Cloudflare branch. These are screenshots of the actual 2D map-authoring application at wide, medium, and narrow layouts. They are suitable as a truthful product capture for the DevTools / MetaphyDungeon page.

There is **no verified browser gameplay screenshot for the CP-010E RPG development preview** in the inspected handoff/source snapshot. We must not make the RPG look like a completed playable game by using tile atlases, generic sprite sheets, or unrelated art as fake gameplay.

## 1. Website repository baseline

**Repository:** [rzuyura/Metaphy](https://github.com/rzuyura/Metaphy)  
**Branch:** `metaphy-portfolio-dev-v2-x`  
**Reviewed pages:** `index.html`, `portfolio.html`, `assets/css/site.css`, `assets/css/portfolio.css`.

The recursive website tree contains only one image file: `assets/metaphy-mark.svg`. The hero orbit and project covers are CSS compositions. This is why the visual system can feel like a template despite a coherent information architecture.

## 2. Verified source captures

### MetaphyDungeon editor screenshots

**Repository:** [rzuyura/MphyDem-Project](https://github.com/rzuyura/MphyDem-Project)  
**Source branch:** `cloudflare`  
**Source commit:** `ee05339021ba53484c53283189b00b43fa39de75`.

| Asset | Blob SHA | Observed viewport | Eligibility |
|---|---|---|---|
| `shot_wide.png` | `e6580ee2afb8486837300f0d8ce57957e2cb588f` | 1400 × 820 capture | Approved as a real editor product capture |
| `shot_mid.png` | `0ffa92be6a750522e143163136f4aab7ea5945a3` | 1024 × 768 capture | Internal responsive evidence |
| `shot_narrow.png` | `e47728ed93465fb68ef9ae287abfeb668a5736c7` | 800 × 600 capture | Internal responsive evidence |

Visual inspection confirms all three are the same 2D map editor: grid and room surface in the centre, terrain/object tools at the left, asset browser and layer/inspector panels at the right. The captures show the application UI and map-authoring workflow. They are **not** gameplay screenshots.

**Use in the website:** wide capture may be used as a featured MetaphyDungeon product image. Mid/narrow captures belong in responsive evidence or a technical case study rather than the first-screen hero.

### MetaphyDungeon atlas

**Repository:** `rzuyura/Y-Project-Asset-Minigame`  
**Source branch:** `2d-rpg-dev-v0.02-cp010-e-world-adapter-r1`  
**Source commit:** `5077976e8e0e62531a3967beb22f7e6fc1e62481`  
**Asset:** `public/assets/game/environment/metaphydungeon/v0.05-1-x/dungeon_tile_1x1.png`  
**Blob SHA:** `7c043d80beff17f676246b0b246bd2f410c173de`.

The atlas is a genuine development asset used for MetaphyDungeon / RPG integration. It is technically useful visual evidence, but the precise asset authorship/licence and whether it is approved as final marketing art still need a provenance check. Do not call it exclusive original artwork until that check is completed.

## 3. RPG / character assets

**Repository:** `rzuyura/Y-Project-Asset-Minigame`.

### Sprite sample sheet

- Branch: `2d-rpg-dev-v0.02-cp010-e-world-adapter-r1`.
- Asset: `public/assets/game/characters/sample_character_sheet.webp`.
- Blob SHA: `7bd536714d102a45a382d0fd2bbef004336736ab`.

Visual inspection shows a small generic adventurer sprite sheet with idle and walk sequences, both armed and unarmed. It is a sample/runtime artifact, not a unique Metaphy character key visual. **Internal technical evidence only** until its provenance and intended runtime status are confirmed.

### Knight part assets

The CP-010E branch contains separate Knight part images under `public/assets/game/characters/knight/` (body, head, face, arms, feet, gear). These are character-construction assets, not a finished character illustration or a verified in-game screenshot.

### Character models and character samples

The `knight-independent-code-r` / `asset-game-only` branches contain `YuRan_64.bbmodel`, `knight_64.bbmodel`, `rigged_knight_64.bbmodel`, and sample images labelled Mr.X/Mura. These files are not automatically approved marketing assets for the website. Character identity, current version, intended continuity, and publication approval must be checked before use.

The RPG design source distinguishes the special-character profiles and explicitly warns against treating a CE asset as proof that a character is playable in the game. Therefore no character image from this group is used in the D3B prototype.

## 4. MetaphyRPG evidence boundary

The inspected handoff for `2d-rpg-dev-v0.02-cp010-e-world-adapter-r1` states that CP-010E is a development preview path, not a fully integrated playable campaign/runtime. It also states that no genuine verified browser gameplay screenshot exists for CP-010E and that its prepared test specs were not executed in that snapshot.

**Website treatment:** show the RPG as an active development project with a concise truthful description and status. Do not show a fake battle screen, claim the campaign is playable, or use a tile atlas as if it were captured gameplay.

## 5. Universal Character Controller evidence boundary

The Library contains `MetaphyProject_UCC_CP03e_preview.html`, 529,571 bytes. Its embedded HTML title identifies it as `CP03d`, despite the filename containing `CP03e`. That version mismatch needs reconciliation before it is used as a current portfolio capture. A local screenshot attempt did not complete, so its visual rendering is not considered verified in this inventory.

**Website treatment:** keep UCC in the tool-family index as a character authoring/animation pipeline, but do not feature a supposed current screenshot until its version and visual state are verified.

## 6. Explicit exclusions

| Asset group | Why excluded for now |
|---|---|
| Craftpix / Kenney / other `Private/AssetSamples` packs | Third-party sample packs. Licence and attribution must be verified before public reuse. |
| `sample_character_sheet.webp` as a hero image | Generic sample sheet, not a unique Metaphy key visual. |
| `UI reff final.jpeg` from Library | The screen visibly identifies itself as “T-PROJECT”; it is a design reference, not Metaphy UI or gameplay. |
| `yuran_art_cg.webp`, `mr.x_art_cg.jpeg` from Library | Character/CG imagery exists, but current project placement, continuity and public-use eligibility are not established. |
| `MetaphyR-A.zip` screenshots or UI | Existing audit says it diverges from the owner FGDD and is not the chosen foundation. Do not feature it as the current game. |
| Generic CSS project covers | They are not actual product imagery; do not use as evidence of implemented visual work. |

## 7. D3B prototype asset choice

The first art-direction prototype uses exactly one product capture:

- `assets/previews/metaphydungeon-editor-wide.png`, copied from the verified `shot_wide.png` capture above.

The image is labelled explicitly as a **MetaphyDungeon editor development capture**. The RPG and UCC are represented with truthful editorial project notes rather than fabricated product images.

The screenshot is copied into the website development branch for prototype review only. This does not merge the image into the production branch and does not trigger a Cloudflare production deployment.

## 8. Open asset work

1. Confirm the atlas's source licence/attribution and final-use status.
2. Obtain a current, owner-approved UCC screenshot with the correct CP revision.
3. Capture actual RPG runtime visuals only after a real browser run of the relevant current build; the 4 GB owner PC is not the test target for this capture.
4. Confirm whether the Mr.X / YuRan CGs belong to this website's public portfolio continuity.
5. Build a per-project asset manifest with filename, owner/source, dimensions, use, licence, and status.

## 9. Publication rule

An asset becomes a public portfolio image only when its project identity, current version, provenance/licence, and claim context are all confirmed. A real screenshot may prove that a tool UI exists; it must never be reframed as gameplay evidence.
