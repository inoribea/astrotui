# AstroTUI Refactor Todo

## Goal

Refactor AstroTUI from a thin CLI wrapper into a real Ink TUI with:
- unified command schema
- primary arguments vs secondary options
- command preview before submit
- clearer result presentation with summary/warnings/data separation
- better display for table-like query output

## Current Findings

### Root causes confirmed

1. `src/utils/services.ts` and `src/utils/params.ts` are split sources of truth.
   - command names drift between files
   - field definitions drift between files
   - App currently compensates with ad-hoc argument building

2. Current query model conflates:
   - required positional arguments
   - optional positional arguments
   - named CLI options like `--radius`, `--table-name`, `--col`

3. `QueryForm.tsx` renders all fields as one flat cursor-driven list.
   - no distinction between main query target and secondary options
   - no explicit command preview
   - hidden defaults create misleading behavior

4. `ResultView.tsx` is currently a bounded stdout dump.
   - warning text and result data are mixed together
   - no query summary panel
   - no structured handling for table-like output
   - display height is fixed and visually cramped

5. `python-bridge.ts` caches a private venv under `~/.cache/astroquery-cli/venv`.
   - `npm start` uses that venv, not the system Python package
   - this caused stale backend versions until the cached venv package was manually upgraded

## CLI findings gathered so far

### Verified command patterns

- `gaia object TARGET` with options like `--radius`, `--table-name`, `--col`
- `gaia cone-search TARGET` with visible secondary option `--radius`
- `gaia adql-query QUERY`
- `vizier object TARGET RADIUS` with options like `--catalog`, `--col`, `--filter`
- `vizier find-catalogs` is option-driven (`--keyword`, `--ucd`, `--source`)
- `mast object OBJECT_NAME` with option `--radius`
- `mast region COORDINATES RADIUS`
- `ads query [QUERY_STRING]` with multiple named options
- `irsa region COORDINATES RADIUS`
- `irsa gator query TARGET_INPUT [RADIUS]`
- `irsa dust` is nested and has subcommands like `extinction` and `map`
- `splatalogue lines CHEMICAL_NAME [WAVELENGTH_RANGE] [FREQUENCY_RANGE]`
- `fermi object TARGET` with many named options including `--radius`
- `sdss` is option-driven at the top level, not a normal subcommand menu flow
- `exoplanet` currently exposes `query`, not `planet`

## Implications for the TUI redesign

### Command schema must support

- services
- commands
- optional nested commands where needed
- positional arguments
- optional positional arguments
- named options
- defaults
- examples
- command-specific help text

### TUI query form should be organized as

1. service and command summary
2. primary input block
3. secondary inputs block
4. secondary options block
5. advanced options block
6. final command preview

### Result view should be organized as

1. query summary panel
2. warning/notice panel
3. data panel
4. footer shortcuts

## Planned work

- [ ] Replace split metadata with unified `src/utils/command-schema.ts`
- [ ] Add schema-driven argument builder helper
- [ ] Refactor `QueryForm.tsx` to primary + secondary + preview layout
- [ ] Refactor `App.tsx` to store selected command and schema-based form state
- [ ] Redesign `ResultView.tsx` to separate summary/warnings/data
- [ ] Improve table/text rendering for terminal output
- [ ] Verify representative flows: Gaia, VizieR, ADS, IRSA, Splatalogue

## Progress log

### 2026-04-08

- audited multiple astrocli command help screens to identify positional vs option semantics
- confirmed several astrotui metadata mismatches are architectural, not one-off bugs
- confirmed cached venv behavior is relevant to `npm start`
- created this file to track findings and progress during the refactor
