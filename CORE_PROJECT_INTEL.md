# CORE_PROJECT_INTEL.md - Persistent Memory

## Last Modified
2026-03-16T02:55:00+08:00

## Current State
Data population and UI interactions are complete. Night Mode modal background issues have been resolved by forcing high-contrast dark backgrounds using explicit utility classes and `!important` CSS overrides.

## Current Architecture
- **Framework**: Next.js 16
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI (Dialog, Visually Hidden)
- **Body Map**: Custom SVG-based figurine with dual-view state (`front` | `back`) to allow full-body exercise discovery.

## State Logic
- **Architecture**: Prop-drilling via Orchestrator.
- **Store**: No external state management (Redux/Zustand) allowed as per constraints.
- **Flow**: `page.tsx` manages `selectedMuscle` and `activeExerciseDetail`, which are passed down to `safety-agent.tsx` (Orchestrator). The orchestrator then delegates view state to modular fragments.

## Component Map (Safety Domain)
Located in `src/components/safety/`:
- **SafetySearch.tsx**: Handles fuzzy search and filtering of exercises.
- **RoutineList.tsx**: Renders the generated exercise routine for a muscle group.
- **ExerciseDetail.tsx**: Enhanced view displaying Dual-Lens analysis and media.

## The Dual-Lens Schema
Located in `src/constants/exercises.ts`:
```typescript
export interface Exercise {
  id: string;
  muscleGroup: 'Chest' | 'Back' | 'Quads' | 'Hamstrings' | 'Glutes' | 'Calves' | 'Shoulders' | 'Biceps' | 'Triceps' | 'Forearms' | 'Core' | 'Full Body' | 'Lower Back' | 'Knees';
  name: string;
  variation: string;
  primaryRisk: string;
  mitigationStrategy: string;
  analysis: {
    professional: {
      pros: string;
      cons: string;
    };
    individual: {
      pros: string;
      cons: string;
    };
  };
  mediaUrl?: string;
  safetyWarning?: string;
  source?: string;
}
```

## Unresolved Bugs / Tech Debt
- **Accessibility**: Radix Dialogs require a `DialogTitle`. Fixed by adding an `<sr-only>` title in `safety-agent.tsx`.
- **Runtime Scoping**: Modular components (Search, List, Detail) must explicitly import `cn` from `@/lib/utils` if conditional classes are added later. `ExerciseDetail.tsx` has this fixed.
- **Hardcoded Data**: COMPLETED. All exercises in `src/constants/exercises.ts` (approx. 45) now include the mandatory `analysis` object. No remaining TypeScript errors in the data layer.
