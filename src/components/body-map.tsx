"use client"

import * as React from "react"
import { useState } from "react"
import { Activity, Dumbbell, PersonStanding, Flame, ShieldAlert, Footprints, HeartPulse, LocateFixed, Map, RotateCcw } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

import { Exercise } from "@/constants/exercises"

type MuscleGroup = Exercise['muscleGroup']

interface BodyMapProps {
  onSelectMuscle: (muscle: MuscleGroup) => void;
  selectedMuscle?: MuscleGroup | null;
}

const muscleIcons: Record<MuscleGroup, React.ElementType> = {
  Chest: Activity,
  Back: ShieldAlert,
  Quads: PersonStanding,
  Hamstrings: LocateFixed,
  Glutes: Flame,
  Calves: Footprints,
  Shoulders: Dumbbell,
  Biceps: Activity,
  Triceps: Dumbbell,
  Forearms: Dumbbell,
  Core: HeartPulse,
  'Lower Back': Map,
  'Full Body': PersonStanding,
  'Knees': LocateFixed,
}

const muscleGroupsList: MuscleGroup[] = [
  'Chest', 'Back', 'Quads', 'Hamstrings', 'Glutes', 'Calves', 
  'Shoulders', 'Biceps', 'Triceps', 'Forearms', 'Core', 'Lower Back', 'Full Body', 'Knees'
]

export function BodyMap({ onSelectMuscle, selectedMuscle }: BodyMapProps) {
  const { theme } = useTheme()
  const [svgFailed, setSvgFailed] = useState(false)
  const [view, setView] = useState<'front' | 'back'>('front')

  const handleSvgError = () => setSvgFailed(true)

  const handleKeyDown = (e: React.KeyboardEvent, muscle: MuscleGroup) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectMuscle(muscle);
    }
  }

  const getMuscleClasses = (muscle: MuscleGroup) => cn(
    "cursor-pointer transition-all duration-300 stroke-[0.5] hover:fill-primary/40 outline-none focus:fill-primary/30",
    selectedMuscle === muscle
      ? "fill-primary/60 stroke-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.8)]"
      : "fill-muted/50 stroke-muted-foreground/50"
  )

  return (
    <div className="relative w-full max-w-md mx-auto aspect-[1/1.5] flex items-center justify-center rounded-[3rem] overflow-hidden glassmorphism-base border-4 border-zinc-200 dark:border-zinc-800 shadow-2xl" role="region" aria-label="Interactive body map for muscle selection">
       <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-primary/5 opacity-50 pointer-events-none" />
       
       {svgFailed ? (
         <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full p-8 overflow-y-auto h-full absolute inset-0 content-start z-10 pb-24">
            {muscleGroupsList.map(muscle => {
              const Icon = muscleIcons[muscle] || Activity
              const isSelected = selectedMuscle === muscle
              return (
                <button
                   key={muscle}
                   onClick={() => onSelectMuscle(muscle)}
                   className={cn(
                     "flex flex-col items-center justify-center p-4 rounded-3xl border-4 transition-all duration-300 outline-none focus:ring-4 focus:ring-primary/40",
                     isSelected 
                       ? "border-primary bg-primary/10 text-primary scale-105 shadow-lg shadow-primary/20" 
                       : "border-zinc-200 dark:border-zinc-800 hover:border-primary/50 hover:bg-muted text-muted-foreground hover:text-foreground bg-background/50 backdrop-blur-sm"
                   )}
                   aria-pressed={isSelected}
                >
                   <Icon className={cn("w-8 h-8 mb-2", isSelected ? "animate-pulse" : "")} />
                   <span className="font-bold text-xs uppercase tracking-widest">{muscle}</span>
                </button>
              )
            })}
         </div>
       ) : (
         <svg 
           viewBox="0 0 100 150" 
           className="w-full h-full drop-shadow-2xl p-4"
           onError={handleSvgError}
           aria-hidden="true"
         >
          <circle cx="50" cy="15" r="8" className="fill-muted/30 stroke-muted-foreground/50 stroke-[0.5]" />
          
          {view === 'front' ? (
            <g aria-label="Front view muscles">
              {/* Core / Abs */}
              <path 
                d="M 40 50 L 60 50 L 58 80 L 42 80 Z"
                onClick={() => onSelectMuscle('Core')}
                onKeyDown={(e) => handleKeyDown(e, 'Core')}
                tabIndex={0}
                role="button"
                aria-label="Core"
                className={getMuscleClasses('Core')}
              />
              
              {/* Chest */}
              <path 
                d="M 32 32 C 32 32, 40 30, 50 30 C 60 30, 68 32, 68 32 L 65 50 L 35 50 Z"
                onClick={() => onSelectMuscle('Chest')}
                onKeyDown={(e) => handleKeyDown(e, 'Chest')}
                tabIndex={0}
                role="button"
                aria-label="Chest"
                className={getMuscleClasses('Chest')}
              />

              {/* Quads */}
              <path d="M 35 85 L 48 85 L 46 120 L 37 120 Z" onClick={() => onSelectMuscle('Quads')} onKeyDown={(e) => handleKeyDown(e, 'Quads')} tabIndex={0} role="button" aria-label="Quads" className={getMuscleClasses('Quads')} />
              <path d="M 52 85 L 65 85 L 63 120 L 54 120 Z" onClick={() => onSelectMuscle('Quads')} onKeyDown={(e) => handleKeyDown(e, 'Quads')} tabIndex={0} role="button" aria-label="Quads" className={getMuscleClasses('Quads')} />

              {/* Biceps */}
              <path d="M 22 40 C 22 40, 20 50, 22 65 L 28 65 L 30 40 Z" onClick={() => onSelectMuscle('Biceps')} onKeyDown={(e) => handleKeyDown(e, 'Biceps')} tabIndex={0} role="button" aria-label="Biceps" className={getMuscleClasses('Biceps')} />
              <path d="M 78 40 C 78 40, 80 50, 78 65 L 72 65 L 70 40 Z" onClick={() => onSelectMuscle('Biceps')} onKeyDown={(e) => handleKeyDown(e, 'Biceps')} tabIndex={0} role="button" aria-label="Biceps" className={getMuscleClasses('Biceps')} />

              {/* Knees */}
              <circle cx="41.5" cy="123" r="3" onClick={() => onSelectMuscle('Knees')} onKeyDown={(e) => handleKeyDown(e, 'Knees')} tabIndex={0} role="button" aria-label="Knees" className={getMuscleClasses('Knees')} />
              <circle cx="58.5" cy="123" r="3" onClick={() => onSelectMuscle('Knees')} onKeyDown={(e) => handleKeyDown(e, 'Knees')} tabIndex={0} role="button" aria-label="Knees" className={getMuscleClasses('Knees')} />
            </g>
          ) : (
            <g aria-label="Back view muscles">
              {/* Upper Back / Lats */}
              <path 
                d="M 32 32 L 68 32 L 65 60 L 35 60 Z"
                onClick={() => onSelectMuscle('Back')}
                onKeyDown={(e) => handleKeyDown(e, 'Back')}
                tabIndex={0}
                role="button"
                aria-label="Back"
                className={getMuscleClasses('Back')}
              />

              {/* Lower Back */}
              <path 
                d="M 40 60 L 60 60 L 58 75 L 42 75 Z"
                onClick={() => onSelectMuscle('Lower Back')}
                onKeyDown={(e) => handleKeyDown(e, 'Lower Back')}
                tabIndex={0}
                role="button"
                aria-label="Lower Back"
                className={getMuscleClasses('Lower Back')}
              />

              {/* Glutes */}
              <path 
                d="M 35 78 C 35 78, 40 95, 50 95 C 60 95, 65 78, 65 78 Z"
                onClick={() => onSelectMuscle('Glutes')}
                onKeyDown={(e) => handleKeyDown(e, 'Glutes')}
                tabIndex={0}
                role="button"
                aria-label="Glutes"
                className={getMuscleClasses('Glutes')}
              />

              {/* Hamstrings */}
              <path d="M 36 98 L 48 98 L 46 125 L 38 125 Z" onClick={() => onSelectMuscle('Hamstrings')} onKeyDown={(e) => handleKeyDown(e, 'Hamstrings')} tabIndex={0} role="button" aria-label="Hamstrings" className={getMuscleClasses('Hamstrings')} />
              <path d="M 52 98 L 64 98 L 62 125 L 54 125 Z" onClick={() => onSelectMuscle('Hamstrings')} onKeyDown={(e) => handleKeyDown(e, 'Hamstrings')} tabIndex={0} role="button" aria-label="Hamstrings" className={getMuscleClasses('Hamstrings')} />

              {/* Triceps */}
              <path d="M 22 40 C 22 40, 20 50, 22 65 L 28 65 L 30 40 Z" onClick={() => onSelectMuscle('Triceps')} onKeyDown={(e) => handleKeyDown(e, 'Triceps')} tabIndex={0} role="button" aria-label="Triceps" className={getMuscleClasses('Triceps')} />
              <path d="M 78 40 C 78 40, 80 50, 78 65 L 72 65 L 70 40 Z" onClick={() => onSelectMuscle('Triceps')} onKeyDown={(e) => handleKeyDown(e, 'Triceps')} tabIndex={0} role="button" aria-label="Triceps" className={getMuscleClasses('Triceps')} />
            </g>
          )}

          {/* Calves (Visible from both, mostly back) */}
          <path d="M 38 128 L 46 128 L 45 145 L 39 145 Z" onClick={() => onSelectMuscle('Calves')} onKeyDown={(e) => handleKeyDown(e, 'Calves')} tabIndex={0} role="button" aria-label="Calves" className={getMuscleClasses('Calves')} />
          <path d="M 54 128 L 62 128 L 61 145 L 55 145 Z" onClick={() => onSelectMuscle('Calves')} onKeyDown={(e) => handleKeyDown(e, 'Calves')} tabIndex={0} role="button" aria-label="Calves" className={getMuscleClasses('Calves')} />

          {/* Shoulders */}
          <circle cx="30" cy="35" r="5" onClick={() => onSelectMuscle('Shoulders')} onKeyDown={(e) => handleKeyDown(e, 'Shoulders')} tabIndex={0} role="button" aria-label="Shoulders" className={getMuscleClasses('Shoulders')} />
          <circle cx="70" cy="35" r="5" onClick={() => onSelectMuscle('Shoulders')} onKeyDown={(e) => handleKeyDown(e, 'Shoulders')} tabIndex={0} role="button" aria-label="Shoulders" className={getMuscleClasses('Shoulders')} />

          {/* Forearms */}
          <path d="M 18 70 L 26 70 L 24 95 L 20 95 Z" onClick={() => onSelectMuscle('Forearms')} onKeyDown={(e) => handleKeyDown(e, 'Forearms')} tabIndex={0} role="button" aria-label="Forearms" className={getMuscleClasses('Forearms')} />
          <path d="M 74 70 L 82 70 L 80 95 L 76 95 Z" onClick={() => onSelectMuscle('Forearms')} onKeyDown={(e) => handleKeyDown(e, 'Forearms')} tabIndex={0} role="button" aria-label="Forearms" className={getMuscleClasses('Forearms')} />
          
        </svg>
       )}

       {/* View Toggle Controls */}
       <div className="absolute bottom-6 left-6 flex gap-2 z-[100]">
         <button 
           onClick={() => setView(v => v === 'front' ? 'back' : 'front')}
           className="p-3 bg-background border-4 border-zinc-200 dark:border-zinc-800 rounded-2xl text-primary hover:text-foreground shadow-lg transition-all hover:scale-110 active:scale-95 outline-none focus:ring-4 focus:ring-primary/40"
           title={`Switch to ${view === 'front' ? 'Back' : 'Front'} View`}
           aria-label={`Switch to ${view === 'front' ? 'Back' : 'Front'} View`}
         >
           <RotateCcw className={cn("w-6 h-6 transition-transform duration-500", view === 'back' ? "rotate-180" : "")} />
         </button>
       </div>

       {/* Toggle Fallback Button */}
       <button 
         onClick={() => setSvgFailed(!svgFailed)}
         className="absolute bottom-6 right-6 p-3 bg-background border-4 border-zinc-200 dark:border-zinc-800 rounded-2xl text-muted-foreground hover:text-foreground shadow-lg transition-all z-[100] outline-none focus:ring-4 focus:ring-primary/40"
         title={svgFailed ? "Switch to Body Map" : "Switch to Icon Grid"}
         aria-label={svgFailed ? "Switch to Body Map" : "Switch to Icon Grid"}
       >
         {svgFailed ? <Map className="w-6 h-6" /> : <PersonStanding className="w-6 h-6" />}
       </button>
    </div>
  )
}
