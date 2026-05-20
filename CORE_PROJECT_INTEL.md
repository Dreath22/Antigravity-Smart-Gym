# CORE_PROJECT_INTEL.md - Persistent Memory

## Last Modified
2026-03-16T03:48:00+08:00

## Current State
Data population and UI interactions are complete. The project has undergone a major refactor for maintainability and accessibility.
- **Dialog Refactor**: Decoupled Radix UI Dialog primitives into `src/components/ui/dialog.tsx`.
- **Accessibility**: Added ARIA labels, roles, and live regions. Improved keyboard navigation for the Body Map SVG (WCAG AAA).
- **Body Map**: Enhanced anatomical precision of SVG paths and added 'Knees' group.
- **UI/UX**: Refined transitions, visual hierarchy, and polished the Exercise Detail view with a better dual-lens toggle.
- **Testing**: Implemented Vitest for unit tests and Playwright for E2E tests.

## Current Architecture
- **Framework**: Next.js 16
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI (Dialog, Visually Hidden), Lucide Icons
- **Body Map**: Custom SVG-based figurine with dual-view state (`front` | `back`) and keyboard accessibility.

## State Logic
- **Architecture**: Prop-drilling via Orchestrator.
- **Store**: No external state management allowed.
- **Flow**: `page.tsx` manages `selectedMuscle` and `activeExerciseDetail`, which are passed down to `safety-agent.tsx` (Orchestrator).

## Component Map (Safety Domain)
Located in `src/components/safety/`:
- **SafetySearch.tsx**: Handles fuzzy search and filtering of exercises with ARIA live region feedback.
- **RoutineList.tsx**: Renders the generated exercise routine with improved visual hierarchy.
- **ExerciseDetail.tsx**: Enhanced view displaying Dual-Lens analysis (Novice/Professional) and media.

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
- **Search Keyboard**: Keyboard navigation (arrow keys) within the search results list is not yet implemented.
- **Hardcoded Data**: Exercise database is strictly client-side.
- **Anatomical Precision**: While improved, SVG paths are still stylized and not medical-grade anatomical maps.
