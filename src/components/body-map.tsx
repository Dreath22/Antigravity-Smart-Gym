"use client"

import * as React from "react"
import { useState } from "react"
import { Activity, Dumbbell, PersonStanding, Flame, ShieldAlert, Footprints, HeartPulse, LocateFixed, Map } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

import { Exercise } from "@/constants/exercises"

type MuscleGroup = Exercise['muscleGroup']

interface BodyMapProps {
  onSelectMuscle: (muscle: MuscleGroup) => void;
  selectedMuscle?: MuscleGroup | null;
}

// Fallback Lucide Icons Mapping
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
}

const muscleGroupsList: MuscleGroup[] = [
  'Chest', 'Back', 'Quads', 'Hamstrings', 'Glutes', 'Calves', 
  'Shoulders', 'Biceps', 'Triceps', 'Forearms', 'Core', 'Lower Back', 'Full Body'
]

export function BodyMap({ onSelectMuscle, selectedMuscle }: BodyMapProps) {
  const { theme } = useTheme()
  const [svgFailed, setSvgFailed] = useState(false)
  const [view, setView] = useState<'front' | 'back'>('front')

  // Handlers for SVG fail simulation or real error
  const handleSvgError = () => setSvgFailed(true)

  // Optional: We can intentionally render the Lucide fallback if svgFailed is true.
  // We'll use a simplistic placeholder SVG for now to represent the "Anatomy" 
  // and provide a text/icon list as the reliable fallback/alternative view.
  
  // Primary SVG UI
  // Realistically mapping a full HTML interactive SVG paths takes extensive precise coordinates. 
  // We simulate a rich SVG container here, and if not populated, gracefully fall back to the grid above.
  return (
    <div className="relative w-full max-w-md mx-auto aspect-[1/1.5] flex items-center justify-center rounded-3xl overflow-hidden glassmorphism-base">
       {/* Background glow effect */}
       <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-primary/5 opacity-50 pointer-events-none" />
       
       {svgFailed ? (
         <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full p-4 overflow-y-auto h-full absolute inset-0 content-start z-10 pb-20">
            {muscleGroupsList.map(muscle => {
              const Icon = muscleIcons[muscle] || Activity
              const isSelected = selectedMuscle === muscle
              return (
                <button
                   key={muscle}
                   onClick={() => onSelectMuscle(muscle)}
                   className={cn(
                     "flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-300",
                     isSelected 
                       ? "border-primary bg-primary/10 text-primary scale-105 shadow-lg shadow-primary/20" 
                       : "border-muted-foreground/20 hover:border-primary/50 hover:bg-muted text-muted-foreground hover:text-foreground"
                   )}
                >
                   <Icon className={cn("w-8 h-8 mb-2", isSelected ? "animate-pulse" : "")} />
                   <span className="font-semibold text-sm tracking-wide">{muscle}</span>
                </button>
              )
            })}
         </div>
       ) : (
         <svg 
           viewBox="0 0 100 150" 
           className="w-full h-full drop-shadow-2xl"
           onError={handleSvgError}
         >
          {/* Common elements */}
          {/* Head (Decorative) */}
          <circle cx="50" cy="15" r="10" className="fill-muted/30 stroke-muted-foreground/50 stroke-[0.5]" />
          
          {view === 'front' ? (
            <>
              {/* --- Front View --- */}
              {/* Core */}
              <path 
                d="M 35 30 L 65 30 L 60 70 L 40 70 Z" 
                onClick={() => onSelectMuscle('Core')}
                className={cn(
                  "cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40",
                  selectedMuscle === 'Core' ? "fill-primary/60 stroke-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.8)]" : "fill-muted/50 stroke-muted-foreground/50"
                )}
              />
              
              {/* Chest */}
              <path 
                d="M 30 30 L 70 30 L 65 45 L 35 45 Z" 
                onClick={() => onSelectMuscle('Chest')}
                className={cn(
                  "cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40",
                  selectedMuscle === 'Chest' ? "fill-primary/60 stroke-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.8)]" : "fill-muted/50 stroke-muted-foreground/50"
                )}
              />

              {/* Quads */}
              <rect x="36" y="75" width="12" height="35" rx="6" onClick={() => onSelectMuscle('Quads')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Quads' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />
              <rect x="52" y="75" width="12" height="35" rx="6" onClick={() => onSelectMuscle('Quads')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Quads' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />

              {/* Calves (Front) */}
              <rect x="38" y="115" width="8" height="25" rx="4" onClick={() => onSelectMuscle('Calves')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Calves' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />
              <rect x="54" y="115" width="8" height="25" rx="4" onClick={() => onSelectMuscle('Calves')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Calves' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />
            </>
          ) : (
            <>
              {/* --- Back View --- */}
              {/* Back (Upper/Mid) */}
              <path 
                d="M 30 30 L 70 30 L 65 55 L 35 55 Z" 
                onClick={() => onSelectMuscle('Back')}
                className={cn(
                  "cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40",
                  selectedMuscle === 'Back' ? "fill-primary/60 stroke-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.8)]" : "fill-muted/50 stroke-muted-foreground/50"
                )}
              />

              {/* Lower Back */}
              <path 
                d="M 35 55 L 65 55 L 62 70 L 38 70 Z" 
                onClick={() => onSelectMuscle('Lower Back')}
                className={cn(
                  "cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40",
                  selectedMuscle === 'Lower Back' ? "fill-primary/60 stroke-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.8)]" : "fill-muted/50 stroke-muted-foreground/50"
                )}
              />

              {/* Glutes */}
              <path 
                d="M 36 71 L 64 71 C 65 85, 55 90, 50 90 C 45 90, 35 85, 36 71" 
                onClick={() => onSelectMuscle('Glutes')}
                className={cn(
                  "cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40",
                  selectedMuscle === 'Glutes' ? "fill-primary/60 stroke-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.8)]" : "fill-muted/50 stroke-muted-foreground/50"
                )}
              />

              {/* Hamstrings */}
              <rect x="36" y="92" width="12" height="28" rx="6" onClick={() => onSelectMuscle('Hamstrings')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Hamstrings' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />
              <rect x="52" y="92" width="12" height="28" rx="6" onClick={() => onSelectMuscle('Hamstrings')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Hamstrings' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />

              {/* Calves (Back) */}
              <rect x="38" y="122" width="8" height="20" rx="4" onClick={() => onSelectMuscle('Calves')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Calves' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />
              <rect x="54" y="122" width="8" height="20" rx="4" onClick={() => onSelectMuscle('Calves')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Calves' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />
            </>
          )}

          {/* Shoulders (Visible from both) */}
          <circle cx="28" cy="32" r="6" onClick={() => onSelectMuscle('Shoulders')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Shoulders' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />
          <circle cx="72" cy="32" r="6" onClick={() => onSelectMuscle('Shoulders')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Shoulders' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />

          {/* Arms (Visible from both, Biceps for front, Triceps for back) */}
          <rect x="20" y="40" width="8" height="25" rx="4" onClick={() => onSelectMuscle(view === 'front' ? 'Biceps' : 'Triceps')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", (view === 'front' ? selectedMuscle === 'Biceps' : selectedMuscle === 'Triceps') ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />
          <rect x="72" y="40" width="8" height="25" rx="4" onClick={() => onSelectMuscle(view === 'front' ? 'Biceps' : 'Triceps')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", (view === 'front' ? selectedMuscle === 'Biceps' : selectedMuscle === 'Triceps') ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />

          {/* Forearms (Visible from both) */}
          <rect x="18" y="70" width="6" height="20" rx="3" onClick={() => onSelectMuscle('Forearms')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Forearms' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />
          <rect x="76" y="70" width="6" height="20" rx="3" onClick={() => onSelectMuscle('Forearms')} className={cn("cursor-pointer transition-colors duration-300 stroke-[0.5] hover:fill-primary/40", selectedMuscle === 'Forearms' ? "fill-primary/60 stroke-primary" : "fill-muted/50 stroke-muted-foreground/50")} />
          
        </svg>
       )}

       {/* View Toggle Controls */}
       <div className="absolute bottom-4 left-4 flex gap-2 z-[100]">
         <button 
           onClick={() => setView(v => v === 'front' ? 'back' : 'front')}
           className="p-2 bg-background/80 backdrop-blur-md rounded-full text-xs font-bold text-primary hover:text-foreground shadow-sm transition-all border border-white/10 hover:scale-110 active:scale-95"
           title="Rotate Figurine"
         >
           <Activity className={cn("w-4 h-4 transition-transform duration-500", view === 'back' ? "rotate-180" : "")} />
         </button>
       </div>

       {/* Toggle Fallback Button */}
       <button 
         onClick={() => setSvgFailed(!svgFailed)}
         className="absolute bottom-4 right-4 p-2 bg-background/80 backdrop-blur-md rounded-full text-xs text-muted-foreground hover:text-foreground shadow-sm transition-colors border border-white/10 z-[100]"
         title={svgFailed ? "Switch to Body Map" : "Switch to Icon Grid"}
       >
         {svgFailed ? <Map className="w-4 h-4" /> : <PersonStanding className="w-4 h-4" />}
       </button>
    </div>
  )
}
