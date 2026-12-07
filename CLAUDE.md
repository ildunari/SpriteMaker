# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Project Overview

**SpriteStudio** is a web application for generating consistent, multi-pose sprite sheets from text prompts using Google's Generative AI. The project is currently in the **pre-implementation planning phase** with a comprehensive blueprint defining the complete architecture.

**Key Concept:** User provides a short text prompt → LLM expands and normalizes → Imagen 4.0 generates 5 candidate images per frame → User selects best → System assembles sprite sheets in game engine formats (Unity, Godot, Phaser, RPG Maker).

---

## Current State

⚠️ **This project has NO code yet.** Only `blueprint.md` exists, which is a complete implementation specification.

**What exists:**
- `blueprint.md` - 1000+ line comprehensive blueprint with:
  - Full system architecture (Next.js 15.5 + React 19.2 frontend, Node 24 LTS backend)
  - Database schema (PostgreSQL 16 with Prisma 6.17)
  - Complete API specifications
  - Google Gen AI SDK integration patterns
  - UI/UX specifications
  - Agentic workflow definitions
  - Self-updating maintenance protocol

**What does NOT exist yet:**
- No package.json
- No source code
- No tests
- No CI/CD
- No deployment configuration

---

## Blueprint Maintenance Protocol

**⚠️ CRITICAL: Before implementing ANYTHING, verify the blueprint is current.**

The blueprint includes a self-maintenance protocol (see "🤖 INSTRUCTIONS FOR AI MODEL" section in blueprint.md). You MUST follow this protocol:

### Pre-Implementation Checklist

1. **Check "Last Updated" date** in blueprint.md
2. **If > 30 days old**: Run version verification (see blueprint Step 1)
3. **Verify Google AI SDK**: Confirm `@google/genai` is still current package (not deprecated)
4. **Verify Imagen model**: Confirm `imagen-4.0-fast-generate-001` is still recommended
5. **Check for major releases**: Next.js 16+, React 20+, Node 25+, etc.

### If Updates Found

Follow the blueprint's Step-by-Step update protocol:
1. Update Version Matrix (top of blueprint)
2. Add Migration Notes
3. Update System Architecture section
4. Update API code examples (Section 13)
5. Update prompt engineering parameters (Section 6)
6. Update "Last Updated" date and add Update Log entry
7. Validate all code examples are syntactically correct

---

## Technology Stack (As of Last Verification)

### Frontend
- **Next.js 15.5+** (App Router with Turbopack)
- **React 19.2** (new `<Activity/>`, `useEffectEvent`)
- **TypeScript 5.x** (strict mode)
- **PixiJS 8.13+** (canvas rendering)
- **Tailwind CSS v4** (CSS-first configuration)
- **Radix UI** + **Zustand** + **Jotai**

### Backend
- **Node.js 24 LTS** (V8 13.6)
- **NestJS 11.1+** (or Fastify 5.x)
- **Google Gen AI SDK** (`@google/genai`) ⚠️ NOT `@google/generative-ai`
- **Imagen 4.0 Fast** (`imagen-4.0-fast-generate-001`) - recommended for sprites
- **Gemini 2.5 Flash** - LLM text generation
- **PostgreSQL 16.x** + **Prisma 6.17+**
- **Temporal** - workflow orchestration
- **Sharp 0.34.4+** - image processing

---

## Architecture Overview

**Monorepo Structure (Planned):**
```
/apps
  /web        # Next.js frontend (user-facing UI)
  /api        # NestJS backend (optional if using Next.js API routes)
/packages
  /ui         # Shared UI components, tokens, hooks
  /config     # ESLint, tsconfig, Tailwind config
  /types      # Shared TypeScript types
/docs         # Architecture decision records, research notes
```

**Key Architectural Patterns:**

1. **Agentic Workflow (Core Pattern)**
   - **Director Agent** (LLM): Expands user prompt → Sprite Brief + Style DNA + Sheet Plan
   - **Generator Agent**: Calls Imagen/Gemini with structured prompts + seeds
   - **Evaluator Agent**: Scores candidates using LLM-vision + heuristics
   - **Sheet Architect**: Assembles frames into engine-ready atlases
   - **Orchestration**: Temporal workflows coordinate long-running generation jobs

2. **State Management**
   - **Zustand**: Global app state (projects, characters, generations)
   - **Jotai**: Per-panel local state (canvas tools, inspector settings)
   - **React Query**: Server state caching for API calls

3. **Canvas Architecture**
   - **PixiJS**: Main 2D rendering (frames, onion-skin, layers)
   - **Web Workers**: Heavy processing (sheet assembly, PNG quantization)
   - **OffscreenCanvas**: Non-blocking image operations
   - **OPFS**: Local autosave cache

4. **Image Generation Strategy**
   - **5 candidates per frame**: 2 Imagen calls (4+1) OR 5 Gemini calls in parallel
   - **Deterministic seeds**: `seed = seed_base + anim_index*100 + frame_index`
   - **Consistency locks**: Hair/eye/outfit colors reasserted every frame
   - **Post-processing**: Palette quantization for pixel art mode

---

## Google AI Integration (CRITICAL)

### Correct SDK Usage

**✅ CORRECT (2025):**
```typescript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

// LLM text generation (Director, Evaluator)
const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: [{ role: "user", parts: [{ text: prompt }] }]
});

// Image generation (Imagen - RECOMMENDED for sprites)
const images = await ai.models.generateImages({
  model: "imagen-4.0-fast-generate-001",
  prompt: composedPrompt,
  config: {
    numberOfImages: 4,
    aspectRatio: "1:1",
    outputMimeType: "image/png",
    seed: seed
  }
});
```

**❌ WRONG (Deprecated SDK, EOL Nov 2025):**
```typescript
import { GoogleGenerativeAI } from "@google/generative-ai";  // DO NOT USE
```

### Model Selection

**For Sprite Generation (Recommended):**
- **Imagen 4.0 Fast** (`imagen-4.0-fast-generate-001`)
- Why: Better pixel clarity, PNG transparency, 4 images/request, faster (1.5-2.5s)

**For Stylistic Work (Alternative):**
- **Gemini 2.5 Flash Image** (`gemini-2.5-flash-image`)
- Why: Better for artistic styles, image editing, multi-image composition
- API: Uses `generateContent()` with `responseModalities: ["IMAGE"]`

---

## Database Schema (PostgreSQL + Prisma)

**Key Tables:**
- `users`, `workspaces` - User management
- `projects` - Art mode (pixel/hd), palette, pixel size
- `characters` - Sprite brief, style DNA, reference images, identity seed
- `pose_sets` - Animation plans (idle, walk, run, attack, etc.)
- `generations` - Frame-level generation results (5 candidates + scores)
- `sheets` - Assembled sprite sheets with manifests

**Important Schema Patterns:**
- **Seed lineage**: Track identity seed inheritance for consistency
- **Branch versioning**: Fork/merge workflow for iterative refinement
- **JSONB fields**: Store flexible data (briefs, style DNA, manifests)

---

## Prompt Engineering Architecture

**Three-Tier Prompt System:**

1. **System Prompt** (Director Agent)
   - Normalizes user input into structured Sprite Brief
   - Generates Style DNA with palette, proportions, tokens
   - Creates Sheet Plan with animations, frames, poses

2. **Frame Prompts** (Generator Agent)
   - Template-based with injections:
     - `[STYLE_DNA]` - art mode, palette, proportions
     - `[FRAME_SPEC]` - animation, direction, frame index, pose
     - `[RENDER_RULES]` - composition, crop, edges
     - `[NEGATIVE]` - things to avoid
   - Identity locks: Reassert colors/outfit every frame

3. **Evaluation Prompts** (Evaluator Agent)
   - LLM-vision rubric scoring (0-1 scale)
   - Heuristics: palette ΔE, silhouette IoU, duplicate detection
   - Final score: `0.6 * LLM + 0.4 * Heuristics`

---

## Common Gotchas & Anti-Patterns

### 1. ❌ Using Old Google SDK
```typescript
// WRONG - This package is deprecated
import { GoogleGenerativeAI } from "@google/generative-ai";
```

### 2. ❌ Wrong Image Generation Method
```typescript
// WRONG - This method doesn't exist
imageModel.generateImage({ prompt, size: "512x512" });
```

### 3. ❌ Next.js 16 Breaking Changes (When Released)
```typescript
// WRONG - legacyBehavior removed in v16
<Link href="/page" legacyBehavior><a>Link</a></Link>

// CORRECT
<Link href="/page">Link</Link>
```

### 4. ❌ React 19.2 useId CSS Selectors
```typescript
// WRONG - Prefix changed from :r: to _r_
const selector = `#:r${id}:`;

// CORRECT - Don't rely on useId for CSS selectors
const selector = `[data-id="${id}"]`;
```

### 5. ❌ Tailwind v4 Config in JS
```javascript
// WRONG - v4 uses CSS-first config
module.exports = { theme: { colors: { primary: '#...' } } };
```

```css
/* CORRECT - v4 configuration */
@import "tailwindcss";
@theme {
  --color-primary: oklch(0.5 0.2 250);
}
```

---

## When Starting Implementation

### Phase 1: Project Setup
1. **Verify blueprint is current** (follow maintenance protocol)
2. **Initialize monorepo**: pnpm, turborepo, or nx
3. **Install dependencies**: Use exact versions from blueprint's Version Matrix
4. **Configure Tailwind v4**: CSS-first configuration
5. **Set up Prisma**: Initialize schema from blueprint Section 3
6. **Configure Google AI**: Get API key, test SDK connection

### Phase 2: Core Infrastructure
1. **Backend**: NestJS API with Temporal integration
2. **Database**: PostgreSQL + migrations
3. **Auth**: NextAuth.js or Supabase Auth
4. **Storage**: Google Cloud Storage for assets

### Phase 3: Agentic System
1. **Director Agent**: Prompt expansion with Gemini 2.5 Flash
2. **Generator**: Imagen 4.0 integration with batching
3. **Evaluator**: Scoring pipeline (LLM + heuristics)
4. **Temporal Workflows**: Orchestrate generation pipeline

### Phase 4: Frontend
1. **Canvas**: PixiJS integration
2. **UI**: Shadcn/ui + Radix primitives
3. **State**: Zustand + React Query setup
4. **Tools**: Brush, eraser, onion-skin, palette

---

## Testing Strategy (When Implemented)

**Golden Projects:**
- Known prompts + deterministic seeds → compare atlas hash
- Regression tests for prompt composer (no missing locks)
- Scoring consistency tests

**Performance:**
- Batch generation timing
- Canvas rendering FPS
- Sheet assembly benchmarks

**Integration:**
- End-to-end generation pipeline
- Temporal workflow execution
- Database seed lineage tracking

---

## Deployment Targets (Planned)

- **Frontend**: Vercel (Next.js optimized)
- **Backend**: Google Cloud Run or Cloud Functions
- **Database**: Google Cloud SQL (PostgreSQL)
- **Storage**: Google Cloud Storage
- **Orchestration**: Temporal Cloud
- **Queue**: Google Pub/Sub

---

## Quick Reference: Blueprint Sections

When implementing specific features, refer to these blueprint sections:

- **Section 1**: Product goals & scope
- **Section 2**: System architecture (versions!)
- **Section 3**: Database schema (Prisma models)
- **Section 6**: Prompt engineering (templates)
- **Section 9**: API surface (REST + WebSocket)
- **Section 10**: Temporal workflows
- **Section 13**: Google Gen AI SDK code examples (CRITICAL)
- **Section 15**: Sheet assembly (atlas generation)
- **Section 20**: Export presets (Unity, Godot, etc.)
- **Appendix C**: UI specification

---

## Important: Before Making Any Code Changes

1. ✅ Read the relevant blueprint section first
2. ✅ Verify the blueprint version is current (< 30 days old)
3. ✅ Check Quick Reference Card at end of blueprint
4. ✅ Use correct imports (`@google/genai`, not old SDK)
5. ✅ Follow TypeScript strict mode patterns
6. ✅ Test with deterministic seeds for reproducibility

---

## Housekeeping

- **Build output:** `pnpm build` (Turbo) writes `apps/web/.next/`, `dist/` in `services/api`, `workers/temporal` and `packages/shared`, and the `.turbo/` cache. Delete stale copies and `*.log` files once a fresh build or test run supersedes them; never commit them.
- **Docs:** Keep `blueprint.md` the single source of truth. Update its Version Matrix and "Last Updated" in place, and delete superseded notes or research instead of adding parallel copies.
- **Keep in sync:** When workspace layout, scripts, versions, env vars, or Cloud Run setup (`infra/*.yaml`, `.github/workflows/deploy-cloud-run.yml`) change, update `README.md`, this file (including the stale "Current State" / "Architecture Overview" notes), and `blueprint.md` in the same change.

## Project-Specific Decisions (Don't Change Without Discussion)

**Why Imagen 4.0 Fast over Gemini for sprites?**
- Better pixel clarity and consistency
- Proper PNG transparency support
- Faster generation (1.5-2.5s vs 2-3s)
- Can generate 4 images per request vs 1

**Why Temporal over simpler solutions?**
- Long-running generation jobs (5-10 minutes)
- Durable execution with retries
- Complex multi-step workflows
- Visibility into job progress

**Why PixiJS over Canvas API?**
- WebGL performance for complex scenes
- Rich ecosystem of plugins
- Better layer management
- Built-in sprite sheet support

**Why Zustand over Redux?**
- Simpler API, less boilerplate
- No context provider wrapping
- Better TypeScript inference
- Smaller bundle size

---

## Resources

- **Blueprint**: `blueprint.md` (source of truth)
- **Google Gen AI SDK**: https://github.com/googleapis/js-genai
- **Imagen 4.0 API**: https://ai.google.dev/gemini-api/docs/imagen
- **Next.js 15.5**: https://nextjs.org/blog/next-15-5
- **Temporal**: https://temporal.io/

---

**Last Updated**: 2025-01-31
**Blueprint Version**: See "Last Updated" date in blueprint.md
**Project Status**: Pre-implementation (blueprint only)
