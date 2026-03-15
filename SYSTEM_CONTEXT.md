# SYSTEM_CONTEXT.md: Antigravity Smart Gym (SafetyAgent)

## Overview
**SafetyAgent** is a biomechanical intelligence platform designed to provide real-time form analysis mitigations and technical work-arounds based on established kinesiology. The application prioritizes high-contrast, accessible UI design and biomechanical accuracy.

For a detailed technical log and persistent state memory, refer to:
[CORE_PROJECT_INTEL.md](file:///home/dreath29/Documents/GitHub/Antigravity-Smart-Gym/CORE_PROJECT_INTEL.md)

## Architectural Patterns
- **Framework**: Next.js 16.1.6 (App Router)
- **Paradigm**: Client-side intensive component architecture ("use client" focus for interactivity).
- **Styling**: Tailwind CSS 4 (CSS-first approach). 
  - [IMPORTANT] No `tailwind.config.js` modifications are allowed. 
  - Theme extensions and custom utilities must be handled via `@theme` blocks or CSS variables in `src/app/globals.css`.
  - Complex micro-interactions use Vanilla CSS.
- **State Management**: Pure React State (`useState`, `useMemo`) and Props.
  - [IMPORTANT] No external state management libraries (Zustand, Redux, etc.) are permitted.
  - For complex state sharing, refactor to native **React Context**.
  - No new dependencies should be installed without explicit user approval.
- **Primitives**: Radix UI (Dialog) for accessible modal patterns.

## Core Features
1. **Interactive Body Map**: SVG-based selector with an icon-grid fallback for muscle group selection.
2. **Dynamic Routine Generation**: Logic in `exercises.ts` that constructs a 5-exercise routine (1 compound + 3 accessories + 1 stability) based on the selected muscle focus.
3. **Safety Analysis Overlay**: A high-fidelity modal providing:
   - Exercise details/variations.
   - Biomechanical Risk identification.
   - Mitigation Strategies.
   - WCAG AAA Safety Warnings.
   - Visual media (images/videos) where available.
4. **Global Search**: Fuzzy search functionality across the exercise database.
5. **Theme Support**: Next-themes integration for Dark/Light modes.

## File Relationships
- `src/app/page.tsx`: Orchestrator of the main UI state (`selectedMuscle`, `activeExerciseDetail`).
- `src/components/safety-agent.tsx`: Radix UI Dialog orchestrator.
- `src/components/safety/`: Modular sub-components for Search, Routine Listing, and Exercise details.
- `src/components/body-map.tsx`: Interactive navigation component.
- `src/constants/exercises.ts`: Central source of truth for exercise data and routine logic.
- `src/lib/utils.ts`: Standard Tailwind merging utilities.

## Active Dependencies
- **Core**: `next`, `react`, `lucide-react`.
- **UI**: `@radix-ui/react-dialog`, `next-themes`.
- **Utilities**: `tailwind-merge`, `clsx`, `class-variance-authority`.
- **Dev**: `tailwindcss` v4, `typescript` v5.

## Technical Debt & TODOs
### Findings
- **Missing Tests**: No unit, integration, or E2E tests are present in the repository.
- **Hardcoded Data**: Exercise data is strictly client-side constants; no external API or persistence layer.
- **SVG Abstraction**: The `BodyMap` uses abstract geometric shapes rather than precise anatomical paths.
- **Accessibility**: While "WCAG AAA" is mentioned in comments, a full audit (specifically for the dynamic modal content) is missing.

### TODO Suggestions (Non-intrusive)
- [ ] Implement unit tests for `generateRoutine` logic in `exercises.ts`.
- [ ] Decouple Dialog primitives from `SafetyAgent` into a reusable UI folder.
- [ ] Migrate inline CSS in `SafetyAgent` to a dedicated CSS module or Tailwind utility.


## 🛑 Hard System Constraints
1. **NO AUTOMATED TESTING:** Antigravity is strictly forbidden from generating, suggesting, or executing Playwright, Cypress, Jest, or Vitest scripts. 
2. **LOCAL RESOURCE PRESERVATION:** Do not initiate background processes or headless browser instances.
3. **TESTING ALTERNATIVE:** For every code change, the agent MUST provide a "Manual Verification Checklist" (MVC) instead of test code.
4. **INTEGRITY OF INTEL:** Every successful modification to the codebase MUST be recorded in `CORE_PROJECT_INTEL.md`. If a feature is added or a bug is fixed, the 'Current State' and 'Unresolved Bugs' sections must be updated immediately.