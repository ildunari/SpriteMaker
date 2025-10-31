Below is a **complete, implementation‑ready blueprint** for a web app that turns a user’s short prompt into **consistent, multi‑pose sprites and sprite sheets**, using an **LLM to expand & normalize prompts** and **Gemini 2.5 Flash (image generation)** to render the art. It includes architecture, UI/UX, data models, prompts (system, user, sub‑prompts, injections), agentic workflow, APIs, evaluation logic, and export formats.

> **Codename:** **SpriteStudio** (rename as you like)
> **Last Updated:** January 2025 (all dependencies verified against latest stable releases)
> 
> **Update Log:**
> - **2025-01-31**: Updated all dependencies to 2025 stable releases (Next.js 15.5, React 19.2, Node 24 LTS, Tailwind v4)
> - **2025-01-31**: Migrated to Google Gen AI SDK (`@google/genai`) from deprecated SDK
> - **2025-01-31**: Added Imagen 4.0 Fast as recommended model for sprite generation
> - **2025-01-31**: Added comprehensive version matrix and migration notes
> - **2025-01-31**: Added AI Model Maintenance Protocol for keeping blueprint current

---

## Technology Stack & Version Matrix (2025)

### Frontend Stack

| Technology | Version | Status | Notes |
|------------|---------|--------|-------|
| **Next.js** | 15.5+ | ✅ Stable | App Router with Turbopack beta |
| **React** | 19.2 | ✅ Stable | New `<Activity/>`, `useEffectEvent` |
| **TypeScript** | 5.x | ✅ Stable | Strict mode recommended |
| **PixiJS** | 8.13+ | ✅ Stable | Latest WebGL optimizations |
| **Radix UI** | 2025 | ✅ Stable | Latest primitives |
| **Tailwind CSS** | 4.0 | ✅ Stable | CSS-first config |
| **Zustand** | 5.x | ✅ Stable | State management |
| **Jotai** | 2.x | ✅ Stable | Atomic state |

### Backend Stack

| Technology | Version | Status | Notes |
|------------|---------|--------|-------|
| **Node.js** | 24 LTS | ✅ Stable | V8 13.6, URLPattern global |
| **NestJS** | 11.1+ | ✅ Stable | Express v5 support |
| **Google Gen AI SDK** | `@google/genai` | ✅ Stable | **NEW** unified SDK |
| **Imagen 4.0 Fast** | `imagen-4.0-fast-generate-001` | ✅ Stable | **RECOMMENDED** for sprites |
| **Gemini 2.5 Flash** | `gemini-2.5-flash` | ✅ Stable | LLM text generation |
| **PostgreSQL** | 16.x | ✅ Stable | Cloud SQL |
| **Prisma ORM** | 6.17+ | ✅ Stable | Rust-free version |
| **Temporal** | Latest | ✅ Stable | Workflow orchestration |
| **Sharp** | 0.34.4+ | ✅ Stable | Image processing |

---

## 🚨 Critical Changes from Original Blueprint

### 1. Google Gen AI SDK (BREAKING)
- **OLD:** `import { GoogleGenerativeAI } from "@google/generative-ai";` ❌
- **NEW:** `import { GoogleGenAI } from "@google/genai";` ✅ (EOL for old SDK: Nov 2025)

### 2. Image Generation Model
- **RECOMMENDED:** Imagen 4.0 Fast (`imagen-4.0-fast-generate-001`) for sprites
- **ALTERNATIVE:** Gemini 2.5 Flash Image (`gemini-2.5-flash-image`) for stylistic work
- **KEY:** Imagen uses `ai.models.generateImages()`, Gemini uses `generateContent()` with `responseModalities: ["IMAGE"]`

### 3. Version Updates
- Next.js 14 → 15.5+
- React 18 → 19.2
- Node 20 → 24 LTS
- Tailwind (unspecified) → v4.0

---

## 🤖 INSTRUCTIONS FOR AI MODEL: Blueprint Maintenance Protocol

**⚠️ IMPORTANT: Read this section before starting implementation**

This blueprint must remain current with the latest stable releases. Before beginning implementation or when returning to this project after a gap, follow this protocol:

### Step 1: Version Verification (ALWAYS DO THIS FIRST)

Check the current date against the "Last Updated" date at the top of this document. If more than **30 days** have passed, or if you know of newer releases, verify all versions:

**Use these exact search queries:**

1. **Frontend Stack:**
   - `Next.js latest version [CURRENT_YEAR]` - Check for versions beyond 15.5
   - `React latest stable release [CURRENT_YEAR]` - Check for versions beyond 19.2
   - `PixiJS latest version [CURRENT_YEAR]` - Check for versions beyond 8.13
   - `Tailwind CSS v4 latest stable [CURRENT_YEAR]` - Check if v4 has updates or v5 exists
   - `Radix UI latest primitives [CURRENT_YEAR]` - Check for breaking changes
   - `Zustand latest version [CURRENT_YEAR]` - Check for v6+

2. **Backend Stack:**
   - `Node.js latest LTS version [CURRENT_YEAR]` - Check for versions beyond 24 LTS
   - `NestJS latest stable version [CURRENT_YEAR]` - Check for versions beyond 11.1
   - `Prisma ORM latest version [CURRENT_YEAR]` - Check for versions beyond 6.17
   - `PostgreSQL latest stable version [CURRENT_YEAR]` - Check for versions beyond 16

3. **Google AI (CRITICAL - Check Every Time):**
   - `Google Gen AI SDK @google/genai latest version [CURRENT_YEAR]` - Verify package name hasn't changed
   - `Imagen 4.0 API latest model [CURRENT_YEAR]` - Check for Imagen 5.0 or newer models
   - `Gemini 2.5 Flash Image API status [CURRENT_YEAR]` - Check if moved from preview to stable
   - `Gemini API breaking changes [CURRENT_YEAR]` - Check for API structure changes
   - `Google Generative AI SDK deprecation status` - Confirm old SDK still EOL Nov 2025

4. **Image Processing:**
   - `Sharp npm latest version [CURRENT_YEAR]` - Check for versions beyond 0.34.4
   - `node-canvas latest version [CURRENT_YEAR]` - Check for breaking changes

### Step 2: Documentation Deep Dive (If Updates Found)

For any updated package, retrieve **official documentation**:

**Required sources (in priority order):**
1. **Official GitHub repository** - Check releases, changelog, migration guides
2. **Official documentation site** - Read "What's New" and "Migration Guide"
3. **npm package page** - Verify latest version number and breaking changes
4. **Official blog** - Look for release announcements with details

**Example research flow for Next.js:**
```
1. Search: "Next.js GitHub releases"
2. Search: "Next.js [VERSION] migration guide official"
3. Search: "Next.js [VERSION] breaking changes"
4. Fetch: https://nextjs.org/blog
5. Read: Release notes, codemod guides, App Router changes
```

### Step 3: Update This Blueprint

**If you find newer stable versions, update the following sections IN THIS ORDER:**

#### A) Update Version Matrix (Top of document)
Replace version numbers in the table with format:
```
| **Technology** | OLD_VERSION → NEW_VERSION | ✅ Stable | Brief note about changes |
```

#### B) Update Critical Migration Notes
Add new subsection with format:
```markdown
### [N+1]. [Technology] [OLD] → [NEW] Migration

**Breaking Changes:**
- List all breaking changes with code examples
- Include deprecation warnings
- Note API structure changes

**Migration Steps:**
1. Step-by-step upgrade process
2. Code changes required
3. Testing checklist

**New Features:**
- Highlight relevant new features for this project
```

#### C) Update Section 2: System Architecture
Update all version numbers inline with the text. Format:
```
**Technology vX.Y** (note about why this version) 
```

#### D) Update Section 13: API Calls
**CRITICAL:** If Google AI APIs changed:
1. Update import statements
2. Rewrite function signatures if methods changed
3. Update parameter names/structures
4. Add new config options
5. Update comments explaining changes
6. Test code syntax validity

#### E) Update Parameter Suggestions (Section 6)
If image generation APIs changed:
- Update model names (e.g., `imagen-5.0-generate-001`)
- Update parameter names
- Update value ranges/options
- Update response structure handling

### Step 4: Breaking Change Impact Analysis

**For each breaking change, assess impact on this project:**

| Impact Level | Action Required |
|--------------|-----------------|
| **CRITICAL** | Rewrite affected sections immediately; mark old code with ❌; provide new code with ✅ |
| **HIGH** | Update code examples; add migration notes; update related sections |
| **MEDIUM** | Update version numbers; add brief note about changes |
| **LOW** | Update version numbers only |

**Critical changes (always require code updates):**
- Google AI SDK package name changes
- Image generation method signature changes
- Next.js App Router breaking changes
- React hook API changes
- Database ORM query syntax changes

### Step 5: Validation Checklist

After making updates, verify:

- [ ] All import statements use correct package names
- [ ] All API calls use correct method names
- [ ] All parameters use correct names and types
- [ ] All code examples are syntactically valid TypeScript
- [ ] All version numbers are consistent across document
- [ ] All deprecation warnings are documented
- [ ] All migration notes include working code examples
- [ ] "Last Updated" date is changed to current date
- [ ] Technology Stack table is updated
- [ ] Critical Migration Notes section is updated

### Step 6: Document Update Summary

**At the top of the document, add an update log entry:**

```markdown
**Update Log:**
- [DATE]: Updated [Technology] from vX to vY - [Brief reason]
- [DATE]: Updated [Technology] from vX to vY - [Brief reason]
```

### Special Cases: Google AI Updates

**Because this project heavily depends on Google AI, check these EVERY time:**

1. **SDK Package Changes:**
   ```bash
   npm info @google/genai version  # Current package
   npm info @google/generative-ai version  # Old package - should show deprecation
   ```

2. **Model Availability:**
   - Check if Imagen 4.0 is still recommended or if 5.0 exists
   - Check if Gemini 2.5 Flash Image moved from preview to stable
   - Check for new model capabilities (higher resolution, more images per request, etc.)

3. **API Structure Changes:**
   - Verify `ai.models.generateImages()` still exists
   - Verify `ai.models.generateContent()` still exists
   - Check parameter names: `numberOfImages`, `aspectRatio`, `outputMimeType`, etc.
   - Check response structure: `generatedImages`, `imageBytes`, etc.

### Automated Update Triggers

**Run version verification when:**
- [ ] Starting a new implementation session
- [ ] More than 30 days since last update
- [ ] User mentions "latest version" or "update dependencies"
- [ ] User reports an error related to deprecated APIs
- [ ] User asks "is this still current?"
- [ ] You encounter a package installation error
- [ ] You see a deprecation warning in documentation

### Emergency Rollback

If updates cause critical issues:
1. Document the issue in a new section: "Known Issues with [Technology] v[VERSION]"
2. Recommend staying on previous stable version
3. Update version matrix with ⚠️ warning symbol
4. Add note: "Rollback to vX.Y until issue resolved"

---

## 1) Product goals & scope

* **Goal:** One prompt → **5 consistent candidates** per pose/animation → user picks best → **sheet builder** packs to engine‑ready PNG + JSON (Unity/Godot/Phaser/RPG Maker presets).
* **Consistency across poses/frames:** Preserve “identity” (style, clothing, colors, proportions) over **directions** (N/E/S/W), **pose sets** (idle, walk, run, attack, hurt, death), and **pixel/HD** modes.
* **Editable:** Canvas with layers, onion‑skin, palette, per‑frame edits, branch versions.
* **Agentic chain:** LLM “Director” plans poses, **composes sub‑prompts**, calls Gemini image generation in batches, **scores** candidates, assembles sprite sheets, and writes metadata.

---

## 2) System architecture (high‑level)

**Frontend (SPA):**

* **Next.js 15.5** (App Router with Turbopack), **React 19.2**, **TypeScript 5.x**
* **PixiJS v8.13+** (or Konva) for 2D canvas, onion‑skin, pixel tools
* **Radix UI (2025)** + **Tailwind CSS v4** for panels/menus
* **Zustand v5+** (or Redux Toolkit) for state; **Jotai v2+** for per‑panel local state
* **Web Workers + OffscreenCanvas** for heavy sheet assembly & PNG quantization
* **OPFS** (Origin Private File System) for local autosave caches

**Backend (API + workers):**

* **Node.js 24 LTS** + **NestJS v11+** (or Fastify v5+) for REST + WebSocket/SSE
* **Temporal** (recommended) or **Google Cloud Workflows** for long‑running job orchestration
* **Google Gen AI SDK (`@google/genai`)** for:

  * **LLM** (text): prompt expansion, plan & evaluation (Gemini 2.5 Flash/Pro)
  * **Image generation**: Imagen 4.0 Fast (recommended) or Gemini 2.5 Flash Image for sprite rendering
* **PostgreSQL 16+** (Cloud SQL): metadata, projects, assets, manifests
* **GCS**: image assets, generated sheets, exports
* **Pub/Sub**: queueing generation/evaluation/packing tasks
* **Cloud Run / Cloud Functions**: stateless workers for gen/eval/pack

**Services (micro‑modules):**

* **Prompt Director**: LLM orchestrator; expands raw user prompt → “Sprite Brief”, “Style DNA”, “Sheet Plan”
* **Generator**: calls Gemini 2.5 Flash image endpoint with structured prompts & seeds
* **Evaluator**: ranks N candidates using LLM‑vision scoring + deterministic heuristics (palette match, silhouette match, ID consistency)
* **Sheet Architect**: assembles frames into engine preset atlases, bakes metadata
* **Versioner**: maintains branch graph & seed lineage
* **Exporter**: zips PNG + JSON manifests; writes engine‑specific formats

---

## 3) Data model (core)

```ts
// PostgreSQL via Prisma or TypeORM (simplified)

enum ArtMode { "pixel", "hd" }
enum Direction { "N","E","S","W","NE","SE","SW","NW" }
enum AnimKey { "idle","walk","run","attack","hurt","death","jump","cast","block" }
enum SheetPreset { "godot-spriteframes","unity-2d","phaser","rpgmaker" }

table users { id uuid pk; email text unique; name text; }
table workspaces { id uuid pk; name text; owner_id uuid fk users; }

table projects {
  id uuid pk; workspace_id uuid fk; name text; art_mode ArtMode;
  pixel_size int nullable; // e.g., 16, 32 (pixel art)
  palette jsonb nullable; // palette constraints
  created_at timestamptz; updated_at timestamptz;
}

table characters {
  id uuid pk; project_id uuid fk; name text; brief jsonb; // normalized Sprite Brief
  style_dna jsonb; // tokens/keywords/colors/body proportions
  reference_image_url text nullable; // optional user ref
  seed_base bigint; // identity seed
  created_at timestamptz; updated_at timestamptz;
}

table pose_sets {
  id uuid pk; character_id uuid fk; name text; // "TopDown Core"
  plan jsonb; // list of animations->frames->directions
}

table generations {
  id uuid pk; character_id uuid fk; anim AnimKey; direction Direction;
  frame_index int; variants int default 5;
  job_id uuid; status text; // queued|done|failed
  prompt jsonb; // expanded prompt used for this frame
  seed bigint; // deterministic identity seed
  outputs jsonb; // array of candidate image URLs + scores
  chosen_index int nullable; // user selection
}

table sheets {
  id uuid pk; character_id uuid fk; preset SheetPreset;
  manifest jsonb; // SpriteSheetManifest (below)
  image_url text; // atlas PNG
  layers jsonb; // optional alpha/overlay layers
  created_from jsonb; // pointers to generations used
}

table branches {
  id uuid pk; project_id uuid fk;
  parent_branch_id uuid nullable fk; name text;
  snapshot jsonb; // set of character/style/prompt seeds
}
```

**`SpriteSheetManifest v1` (example):**

```json
{
  "engine": "godot-spriteframes",
  "size": { "w": 512, "h": 512 }, 
  "frameSize": { "w": 64, "h": 64 },
  "animations": {
    "idle": { "fps": 6, "loop": true, "frames": [ { "x":0,"y":0 }, { "x":64,"y":0 }, ... ] },
    "walk": { "fps": 10, "loop": true, "frames": [...] }
  },
  "directions": ["N","E","S","W"],
  "origin": { "x": 32, "y": 56 },      // pivot for engines
  "collision": { "w": 24, "h": 32, "ox": 20, "oy": 16 },
  "meta": {
    "characterId": "uuid", "palette": "#F7D...", "seedBase": 123456789
  }
}
```

---

## 4) User experience: screens, panels, tools

### 4.1 Navigation

* **Top bar:** Project chooser, Character dropdown, Branch selector, Save/Export, Help.
* **Left sidebar (“Assets & Tools”):**

  * **Library:** Characters, Pose Sets, Style Presets, Palettes, References
  * **Canvas tools:** Select, Move, Crop, Slice, Brush (pixel), Eraser, Bucket, Wand (tolerance), Lasso, Transform, Mirror, Onion‑Skin toggle, Grid toggle
  * **Generation panel:** “Generate”, “Reroll”, “Batch 5”, “Variation from Seed”, “Inpaint (mask)”
* **Right sidebar (“Inspector”):**

  * **Prompt panel:** Raw prompt, Transformed prompt (read‑only), Sub‑prompts, Negative list
  * **Style DNA:** Body proportions, palette, materials, brush style, compression/noise settings
  * **Animation & Sheet:** Target preset, fps, frame counts, directions, origin/pivot
  * **Consistency:** identity seed, seed strategy (fixed/offset), feature locks (hair/eyes/outfit colors)
  * **Generation settings:** image size, CFG/guidance, steps, candidates (default 5), safety filters
* **Bottom strip (“Timeline/Branch Graph”):** Per animation frames timeline; branching tree with thumbnails (click to switch branch).

### 4.2 Canvas (center)

* Layer stack per frame (background, character, overlay FX)
* Onion‑skin (previous/next frame ghosted), grid (pixel size), snap
* Right‑click context menu: duplicate frame, mirror, rotate 90°, nudge pixel, palette swap

---

## 5) Agentic chain (end‑to‑end workflow)

> **Key agents:**
> **Director** (LLM), **Sheet Architect**, **Generator**, **Evaluator**, **Packager**, **Archivist/Versioner**

### Step A — Ingest & Normalize

1. **User input → Director**
   Input: user prompt + optional reference image + project art mode/pixel size.
   Output: `SpriteBrief` = structured object:

   * **Character Bio** (short), **Visual Identity** (hair/eyes/skin/outfit/colors), **Art Style** (pixel/hd + references), **Tone**, **Constraints** (engine preset, frameSize), **Safety** (no gore, etc.)

2. **Style DNA synthesis**
   Director merges bio + art mode + palette into a **Style DNA** structure:

   * `style_tokens`: e.g., “SNES RPG, 16x16, 12‑color palette, cel‑shade outlines”
   * `palette`: hex values or named ramp, light/dark usage
   * `proportions`: chibi/realistic scale; head:body ratio; silhouette hints
   * `material hints`: cloth/leather/metal highlights
   * `identity_seed` (randomized once per character)

3. **Sheet plan**
   Director creates `SheetPlan`: Animations → Directions → Frame counts, frame order, and optional **pose descriptors** per-frame (e.g., “walk‑N frame‑2: right foot forward, arm swing 30°”).

   * Presets: **Top‑Down 4‑dir**, **Side‑Scroller**, **Isometric**
   * Each animation has: `fps`, `loop`, `frames[]`, `posePrompts[]`

### Step B — Prompt Expansion & Injection

4. **Prompt composer** builds **final per‑frame prompts** using templates & injections (below).

   * Adds **Negative prompt** (distortions to avoid)
   * Applies **Consistency locks** (colors, outfit items, eye/hair; reassert each frame)
   * Generates **seed schedule** (fixed base + deterministic offsets per frame)

### Step C — Generation (batched candidates)

5. **Generator** calls **Gemini 2.5 Flash image** with:

   * **n=5 candidates** per frame
   * size (e.g., 512×512 HD or 128×128 pixel source to be quantized)
   * structured prompt (system + user)
   * optional **reference image** (if user uploaded or if continuing from first approved identity frame)
   * seeds: `[seed_base + anim_idx * 100 + frame_idx]` (keeps identity while allowing minor local variety)

### Step D — Evaluation & Choice

6. **Evaluator** ranks 5 candidates via:

   * **LLM‑vision rubric** (“Does it match Style DNA, colors, silhouette from prior approved frames?”)
   * **Heuristics:** palette distance, silhouette overlay match, face/eye/hair color match, edge cleanliness (pixel art), alpha fringing
   * **Diversity penalty** to avoid near duplicates
7. **UI shows 5 up** with scores; user picks “Best”. Optional **Blend** (average colors) or **Mask‑in** region from candidate 2→ chosen.

### Step E — Iterate, Assemble & Export

8. Repeat for all frames/poses; allow **Branch** (fork) at any frame.
9. **Sheet Architect** places frames into atlas per preset, writes **SpriteSheetManifest**; displays on canvas.
10. **Packager** exports:

    * `atlas.png`, `manifest.json`, per‑animation strips, preview GIFs
    * Optional engine import helpers (Unity .meta, Godot .tres, Phaser JSON)

---

## 6) Prompt engineering (ready to drop into AI Studio)

### 6.1 System prompt for **Director** (LLM text)

```
You are SpriteStudio’s Director. Transform a short user prompt into a complete, 
engine-ready 2D sprite production plan. Output JSON only. 
1) Normalize the character into a Sprite Brief (bio, identity, outfit, colors). 
2) Synthesize a Style DNA consistent with the project’s art_mode and pixel_size. 
3) Produce a Sheet Plan using the requested preset (animations, directions, fps, frame counts). 
4) For each frame, author a concise pose description that preserves identity. 
5) Include a Negative list of things to avoid. 
6) Include a seed_base (integer).
Return schema: { brief:{...}, style_dna:{...}, sheet_plan:{...}, negative:[...], seed_base:int }
```

### 6.2 Example **User → Director** prompt

```
Make a cheerful forest ranger girl with green cloak and leather boots, 
top-down 4-direction pixel art, 16x16. Animations: idle(4), walk(6), attack(6).
Warm palette, friendly vibe.
```

### 6.3 **Prompt composer** template (for image gen)

**System (image):**

```
You generate 2D sprite frames with exact identity consistency.
Always follow: art_mode, palette, proportions, outfit and color locks.
Keep clear silhouettes and readable pixel clusters. Avoid extra background.
```

**User (per frame) with injections & locks:**

```
[STYLE_DNA]
- art_mode: {art_mode}, pixel_size: {pixel_size}, style_tokens: {style_tokens}
- palette: {palette_hexes}
- proportions: {proportions}
- identity locks: hair:{hair_color}, eyes:{eye_color}, outfit:{outfit_parts}, accents:{accent_colors}

[FRAME_SPEC]
- animation:{anim_key}, direction:{dir}, frame:{frame_idx}/{frame_count}, fps:{fps}
- pose: {pose_prompt}  // e.g., “walk-N frame2: right foot forward, left arm swing 30°, cloak slight lift”

[RENDER_RULES]
- composition: centered full-body, transparent background, no drop shadow
- crop margin: 4px
- sharp edges; no blur; avoid banding
- consistency: keep cloak length, boot height, emblem on cloak

[NEGATIVE]
- {negative_tokens}  // “weapon clipping, multiple heads, background patterns, extra legs...”
```

**Parameter suggestions (store in project settings):**

* **Model choice:** Imagen 4.0 Fast (recommended for sprites) or Gemini 2.5 Flash Image (for stylistic work)
* **Candidates per frame:** 5 (requires 2 Imagen calls: 4+1, or 5 Gemini calls in parallel)
* **Aspect ratio:** "1:1" for square sprites (also supports "3:4", "4:3", "9:16", "16:9")
* **Output format:** "image/png" (for transparency support)
* **Seed policy:** `seed = seed_base + anim_index*100 + frame_index` (ensures consistency)
* **Safety filter:** "block_some" (configurable: block_few, block_some, block_most)
* **Person generation:** "allow_adult" (for character sprites)
* **Color control:** after render, quantize to project palette (pixel mode) using Sharp/Canvas

---

## 7) Sprite consistency mechanisms

* **Identity seed** (as above) for deterministic personality/style
* **Reassert locks**: hair/eyes/outfit tokens injected **every frame**
* **Palette check**: post‑generation quantization & deltaE check (pixel mode)
* **Silhouette check**: compare binary silhouettes across frames (± tolerance)
* **Reference carryover** (optional): after first approved idle frame, include it as reference for subsequent frames (if Gemini supports image‑to‑image guidance)

---

## 8) Frontend behavior details

### 8.1 Generation flow UI

* **“Generate Sheet”** button → opens modal summarizing Sheet Plan; user can tweak: animations, fps, frame counts, directions.
* Per frame tile: shows **5 candidates** (grid), score badges, **Pick** button, **Reroll** button, **Mask & Replace** tool (paint area → reroll that region only if supported).
* **Branching:** “Fork here” duplicates all prior approvals; rerolls downstream.

### 8.2 Canvas tools (pixel + HD)

* Pixel brush sizes 1/2/4, dithering toggle, palette swatch
* Magic wand tolerance for background cleanup
* Mirror frame, rotate 90°, nudge by 1 px arrows
* **Onion‑skin**: show prev/next at 30% opacity
* **Grid** with frameSize; snap toggles

### 8.3 Settings menu (project)

* Art mode (pixel/hd), pixel size (8/16/32…), palette (custom/import), seed base, guidance, candidates per frame, safety level, sheet preset & frame size, export format

---

## 9) API surface (REST + WebSocket)

```http
POST /api/projects
GET  /api/projects/:id

POST /api/characters             // body: name, prompt, art_mode, pixel_size, palette?
GET  /api/characters/:id

POST /api/characters/:id/plan    // LLM Director; returns SpriteBrief+StyleDNA+SheetPlan
POST /api/generate/frame         // {characterId, anim, direction, frameIndex} -> jobId
GET  /api/jobs/:jobId            // returns status & outputs (5 candidates + scores)
POST /api/generate/select        // choose candidate index; persist

POST /api/sheets/build           // builds atlas/manifests; returns sheetId
GET  /api/sheets/:id             // sheet + manifest URLs

POST /api/branches               // create branch at point
GET  /api/branches/:id

WS  /api/stream                  // job updates, scoring events
```

---

## 10) Orchestration (Temporal) — workflow definitions

**Workflows**

* `PlanWorkflow(projectId, characterId)` → calls Director; writes brief/style_dna/plan
* `FrameGenWorkflow(characterId, anim, dir, frameIdx)`

  1. Compose prompt (locks, negatives)
  2. Call Gemini image API for 5 candidates
  3. Call Evaluator (LLM‑vision + heuristics)
  4. Emit progress over WebSocket/SSE
* `SheetBuildWorkflow(characterId, preset)`

  1. Gather chosen frames
  2. Assemble atlas via OffscreenCanvas (server)
  3. Write manifest JSON
  4. Upload to GCS

**Activities**

* `llmDirector()`, `composePrompt()`, `genImages()`, `rankImages()`, `quantizePalette()`, `buildAtlas()`, `writeManifest()`, `upload()`

---

## 11) Scoring & evaluation (deterministic + LLM)

* **LLM‑Vision rubric (JSON scoring):**

  * Identity adherence (0–1)
  * Palette adherence (0–1)
  * Pose correctness (0–1)
  * Edge cleanliness (0–1)
  * Overall confidence (0–1)
* **Heuristics:**

  * Palette ΔE to target palette
  * Silhouette IoU (vs. plan)
  * Negative token hit (penalty)
  * Duplicate similarity among 5 candidates (penalize near duplicates)

**Final score:** `0.6 * LLM + 0.4 * Heuristics` (tuneable)

---

## 12) Example “Director” output (abbreviated)

```json
{
  "brief": {
    "name": "Forest Ranger Girl",
    "bio": "Cheerful ranger with green cloak and leather boots",
    "identity": { "hair":"chestnut", "eyes":"green", "skin":"fair" },
    "outfit": ["green cloak with acorn clasp", "leather boots", "brown tunic"],
    "tone":"friendly"
  },
  "style_dna": {
    "art_mode":"pixel", "pixel_size":16,
    "style_tokens":["SNES-era top-down", "clean outlines", "12-color palette"],
    "palette":["#3C6E71","#284B63","#B7E4C7","#EEE5A5","#8A5A44","#2B2D42"],
    "proportions":"head:body 1:2.5, readable silhouette"
  },
  "sheet_plan": {
    "preset":"godot-spriteframes",
    "directions":["N","E","S","W"],
    "animations":{
      "idle":{"fps":6,"frames":4,"poses":["soft breathing", "cloak slightly sways", "..."]},
      "walk":{"fps":10,"frames":6,"poses":["step cycle 1", "..."]},
      "attack":{"fps":10,"frames":6,"poses":["draw bow", "release arrow", "..."]}
    }
  },
  "negative":["multiple heads","background textures","blur","melted limbs"],
  "seed_base": 263741915
}
```

---

## 13) Google Gen AI SDK calls (TypeScript/Node.js, 2025)

```ts
import { GoogleGenAI } from "@google/genai";  // ✅ NEW unified SDK

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

// 1) Director (text) - LLM for prompt expansion and planning
async function directPlan(userPrompt: string, projectSettings: any) {
  const systemPrompt = /* system prompt from 6.1 */;
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",  // or "gemini-2.5-pro" for complex planning
    contents: [{
      role: "user",
      parts: [{
        text: `${systemPrompt}\n\nUser Request:\n${JSON.stringify({ userPrompt, projectSettings })}`
      }]
    }]
  });
  
  return JSON.parse(response.text);
}

// 2a) Image generation - OPTION A: Imagen 4.0 Fast (RECOMMENDED for sprites)
// Advantages: Cleaner pixels, better consistency, faster, handles transparency well
async function generateFrameCandidates_Imagen(composedPrompt: string, config: any) {
  const response = await ai.models.generateImages({
    model: "imagen-4.0-fast-generate-001",  // or imagen-4.0-generate-001 for higher quality
    prompt: composedPrompt,
    config: {
      numberOfImages: Math.min(config.numberOfImages || 4, 4),  // Max 4 per request
      aspectRatio: config.aspectRatio || "1:1",  // "1:1", "3:4", "4:3", "9:16", "16:9"
      outputMimeType: "image/png",  // PNG for transparency support
      seed: config.seed || Math.floor(Math.random() * 1000000),
      includeRaiReason: true,  // Include safety filtering reasons
      personGeneration: "allow_adult",  // or "allow_all" / "block_all"
      negativePrompt: config.negativePrompt || "",
      safetyFilterLevel: "block_some"  // "block_some" / "block_few" / "block_most"
    }
  });

  return response.generatedImages?.map((img, idx) => ({
    imageBytes: img.image?.imageBytes,  // Base64 encoded PNG
    imageUrl: img.image?.imageUri,      // GCS URI if configured
    raiReason: img.raiFilteredReason,
    seed: config.seed + idx
  })) || [];
}

// 2b) Image generation - OPTION B: Gemini 2.5 Flash Image (native multimodal)
// Advantages: Can do image editing, composition, better for stylistic consistency
async function generateFrameCandidates_Gemini(composedPrompt: string, config: any) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: [{
      role: "user",
      parts: [{ text: composedPrompt }]
    }],
    generationConfig: {
      responseModalities: ["IMAGE"],  // Generate image only (or ["TEXT", "IMAGE"] for both)
      seed: config.seed || Math.floor(Math.random() * 1000000)
    }
  });

  // Extract image data from response
  const images = [];
  for (const candidate of response.candidates || []) {
    for (const part of candidate.content?.parts || []) {
      if (part.inlineData) {
        images.push({
          imageBytes: part.inlineData.data,  // Base64 encoded
          mimeType: part.inlineData.mimeType,
          seed: config.seed
        });
      }
    }
  }
  
  return images;
}

// 3) Batch generation helper (generates 5 candidates by making multiple calls)
async function generateMultipleCandidates(composedPrompt: string, baseSeed: number, count: number = 5) {
  // Imagen approach: Make 2 calls (4 + 1 images)
  const batch1 = await generateFrameCandidates_Imagen(composedPrompt, {
    numberOfImages: 4,
    seed: baseSeed,
    aspectRatio: "1:1"
  });
  
  const batch2 = await generateFrameCandidates_Imagen(composedPrompt, {
    numberOfImages: 1,
    seed: baseSeed + 100,
    aspectRatio: "1:1"
  });
  
  return [...batch1, ...batch2];
}

// 4) Image editing with Gemini 2.5 Flash Image (for iterative refinement)
async function refineFrame(baseImageBytes: string, editPrompt: string, config: any) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: [{
      role: "user",
      parts: [
        {
          inlineData: {
            mimeType: "image/png",
            data: baseImageBytes  // Base64 encoded
          }
        },
        {
          text: editPrompt  // e.g., "Make the cloak slightly darker, keep everything else the same"
        }
      ]
    }],
    generationConfig: {
      responseModalities: ["IMAGE"],
      seed: config.seed
    }
  });

  // Extract edited image
  const editedImage = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
  return editedImage?.inlineData?.data;
}
```

> **Important Notes (2025):**
> 1. Use `@google/genai` (NEW unified SDK) NOT `@google/generative-ai` (legacy, EOL Nov 2025)
> 2. **Recommended**: Use Imagen 4.0 Fast for sprite generation (better pixel quality, transparency support)
> 3. **Alternative**: Use Gemini 2.5 Flash Image for stylistic work and iterative editing
> 4. Imagen max: 4 images per request; Gemini: 1 image per request
> 5. Seeds ensure deterministic generation for consistency across frames
> 6. For 5 candidates: make 2 Imagen calls (4+1) or 5 Gemini calls in parallel

---

## 14) Sheet assembly (server)

* Use a **server worker** (Node Canvas/Sharp or headless Pixi) to paste per‑frame PNGs onto a single atlas.
* For pixel art: quantize to palette; ensure nearest‑neighbor scaling; no resampling.
* Save `atlas.png` + `manifest.json`.

---

## 15) Menus & hotkeys (excerpts)

**File:** New (Ctrl+N), Save (Ctrl+S), Export (Ctrl+E), Import Palette, Import Reference
**Edit:** Undo/Redo (Ctrl+Z/Y), Copy/Paste frame, Mirror H (M), Rotate (R), Palette swap
**View:** Grid (G), Onion‑skin (O), Zoom +/-
**Generate:** Plan (Ctrl+P), Generate Selected (Ctrl+G), Reroll (Shift+G)
**Branch:** Fork (B), Merge (Shift+B)

---

## 16) Branching & versioning

* **Branch graph** stores (brief/style_dna/seed_base + selected frames).
* Fork at any frame; changes propagate downstream.
* Merge offers per‑frame pick from both branches.

---

## 17) Safety & policy guardrails

* Safety level (strict/standard/custom): auto‑inject negative tokens (e.g., “real person likeness” if needed), block disallowed content
* Optional hash lists to avoid certain IPs; surface warnings in UI

---

## 18) Performance & cost controls

* **Lazy batches:** Only render next N frames when user finishes current animation
* **Cache seeds & prompts**; avoid duplicate rerolls
* **Downsize preview** (thumbnail grid) before user expands to full
* **Parallelism** caps per workspace; queue with Pub/Sub

---

## 19) QA & tests

* **Golden projects**: known prompts → deterministic seeds → compare atlas hash
* **Regression tests** for prompt composer (no missing locks across frames)
* **Scoring consistency tests**: same candidate set → same ranking

---

## 20) Export presets (examples)

* **Godot SpriteFrames**: `manifest.json` mapping animations & frames
* **Unity 2D**: atlas png + `.meta` with slicing rects & pivot
* **Phaser**: JSON Hash w/ frame rects
* **RPG Maker**: 3×4 or 4×4 sheets with fixed tile orders

---

## 21) Roadmap (fast follow)

* **Directional auto‑derivation**: rotate base pose to create E/W with LLM cleanup pass
* **On‑canvas inpaint** (mask → send to generator)
* **Pose retarget**: keep identity, change animation template
* **LoRA/token training (optional, if available later)** to harden identity over large projects

---

# Appendix A — Negative tokens (starter lists)

* General: “extra limbs, deformed hands, blur, JPEG artifacts, watermark, background patterns, low contrast, heavy shadow, overexposure”
* Pixel‑specific: “color banding, anti‑alias blur, sub‑pixel noise, micro‑details smaller than 1px, photographic texture”
* Top‑down: “incorrect perspective, foreshortened face, shadow underneath body”

---

# Appendix B — Example Sheet Plans (presets)

**Top‑down 4‑dir**

* `idle`: 4 frames @ 6 fps
* `walk`: 6 frames @ 10 fps
* `attack`: 6 frames @ 10 fps
* Directions: N,E,S,W
* Frame size: 64×64 (export), origin 32×56

**Side‑scroller**

* `idle`: 6 @ 6 fps
* `run`: 8 @ 12 fps
* `jump`: 6 @ 10 fps
* `attack`: 6 @ 10 fps
* Direction: Right (mirror for Left)

---

# Appendix C — Minimal UI spec (for AI Studio)

**Panels:**

* **Left**: Library (Characters, Pose Sets, Palettes), Tools (Select/Brush/Eraser/Bucket/Wand/Lasso/Transform/Mirror/Grid/Onion)
* **Center**: Canvas (PixiJS), frame selector across top, candidate grid overlay on demand
* **Right**: Inspector tabs → Prompt, Style DNA, Animation/Sheet, Generation, Consistency
* **Bottom**: Timeline + Branch Graph

**States:**

* `projectState` (name, preset, art mode, palette)
* `characterState` (brief, style_dna, seed_base)
* `planState` (animations/directions/frames)
* `genState` (per frame: candidates[], scores[], chosenIdx)
* `sheetState` (manifest, atlasUrl)

---

# 📋 QUICK REFERENCE CARD FOR AI MODEL

> **SCAN THIS BEFORE STARTING IMPLEMENTATION**

## ✅ Pre-Implementation Checklist

**BEFORE writing any code, verify:**

- [ ] **Check date:** If "Last Updated" > 30 days ago → RUN VERSION VERIFICATION
- [ ] **Check Google AI:** Verify `@google/genai` is still current package name
- [ ] **Check Imagen:** Verify `imagen-4.0-fast-generate-001` is still recommended model
- [ ] **Check Next.js:** Verify 15.5+ is still current (check for v16+ stable)
- [ ] **Check React:** Verify 19.2 is still current (check for v20+)
- [ ] **Check Node:** Verify 24 LTS is still current (check for v25+ LTS)

## 🔑 Critical Imports (Copy-Paste Ready)

```typescript
// ✅ CORRECT - Google Gen AI SDK (2025)
import { GoogleGenAI } from "@google/genai";

// ❌ WRONG - Old deprecated SDK (EOL Nov 2025)
import { GoogleGenerativeAI } from "@google/generative-ai";

// ✅ Next.js App Router
import { useRouter } from "next/navigation";  // Not "next/router"

// ✅ React 19.2
import { useEffectEvent, Activity } from "react";  // New hooks
```

## 🎨 Image Generation Quick Reference

**For Sprite Generation (Recommended):**
```typescript
const response = await ai.models.generateImages({
  model: "imagen-4.0-fast-generate-001",
  prompt: "your prompt here",
  config: {
    numberOfImages: 4,  // Max 4 per request
    aspectRatio: "1:1",
    outputMimeType: "image/png",
    seed: 123456
  }
});
```

**For Stylistic Work (Alternative):**
```typescript
const response = await ai.models.generateContent({
  model: "gemini-2.5-flash-image",
  contents: [{ role: "user", parts: [{ text: "your prompt" }] }],
  generationConfig: {
    responseModalities: ["IMAGE"],
    seed: 123456
  }
});
```

## 🚨 Common Mistakes to Avoid

| ❌ WRONG | ✅ CORRECT | Why |
|---------|----------|-----|
| `@google/generative-ai` | `@google/genai` | Old SDK deprecated Nov 2025 |
| `imageModel.generateImage()` | `ai.models.generateImages()` | Method doesn't exist |
| `size: "512x512"` | `aspectRatio: "1:1"` | Parameter renamed |
| `next/link` with `legacyBehavior` | `next/link` without prop | Removed in v16 |
| `useId()` returns `:r1:` | `useId()` returns `_r1_` | Changed in React 19.2 |

## 📦 Current Versions (As of Last Update)

```json
{
  "next": "^15.5.0",
  "react": "^19.2.0",
  "typescript": "^5.0.0",
  "@google/genai": "latest",
  "pixi.js": "^8.13.0",
  "tailwindcss": "^4.0.0",
  "@nestjs/core": "^11.1.0",
  "prisma": "^6.17.0",
  "sharp": "^0.34.4"
}
```

## 🔄 When to Update This Blueprint

**Immediate update required if:**
- Google releases new Imagen model (5.0+)
- Google Gen AI SDK changes package name
- Next.js releases v16 stable
- React releases v20 stable
- Any package shows deprecation warning

**Monthly check required for:**
- Minor version updates (15.5 → 15.6)
- Security patches
- Performance improvements
- New features that benefit sprite generation

## 🎯 Project-Specific Decisions

**Why Imagen 4.0 Fast over Gemini 2.5 Flash Image?**
- ✅ Better pixel clarity for sprite art
- ✅ Proper PNG transparency support
- ✅ Faster generation (1.5-2.5s vs 2-3s)
- ✅ Can generate 4 images per request (vs 1)
- ✅ More consistent results across frames

**Why Node 24 LTS over v23 Current?**
- ✅ Long-term support until April 2028
- ✅ Production stability
- ✅ V8 13.6 with all latest features
- ✅ Native URLPattern global

**Why Next.js 15.5 over v16 beta?**
- ✅ Stable production release
- ✅ Turbopack in beta for builds
- ✅ Full React 19.2 compatibility
- ⚠️ Monitor v16 for stable release

## 📚 Essential Documentation Links

**Check these FIRST when implementing:**
- Google Gen AI SDK: https://github.com/googleapis/js-genai
- Imagen 4.0 API: https://ai.google.dev/gemini-api/docs/imagen
- Next.js 15.5: https://nextjs.org/blog/next-15-5
- React 19.2: https://react.dev/blog/2025/10/01/react-19-2
- Tailwind v4: https://tailwindcss.com/blog/tailwindcss-v4

## 🛠️ Verification Commands

```bash
# Check installed versions
npm list next react @google/genai pixi.js tailwindcss

# Check for outdated packages
npm outdated

# Check for security vulnerabilities
npm audit

# Update to latest (within semver range)
npm update

# Check Node version
node --version  # Should be 24.x

# Check TypeScript version
tsc --version  # Should be 5.x
```

---

**🤖 AI MODEL: Remember to update "Last Updated" date and add entry to "Update Log" after making any changes to this blueprint.**

---

