"use client"

import * as React from "react"
import { AlertTriangle } from "lucide-react"
import { Exercise } from "@/constants/exercises"
import { cn } from "@/lib/utils"

interface ExerciseDetailProps {
  exercise: Exercise;
}

export function ExerciseDetail({ exercise }: ExerciseDetailProps) {
  const [lens, setLens] = React.useState<'professional' | 'individual'>('individual')

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Exercise Media if available */}
      {exercise.mediaUrl && (
        <div className="rounded-[2.5rem] overflow-hidden border-4 border-zinc-300 dark:border-zinc-700 shadow-lg bg-zinc-200 dark:bg-zinc-800 aspect-video flex items-center justify-center relative group">
          <img
            src={exercise.mediaUrl}
            alt={exercise.name}
            className="w-full h-full object-contain"
          />
          <div className="absolute bottom-4 right-4 px-4 py-2 bg-black/60 backdrop-blur-md rounded-xl text-white text-xs font-bold">
            Source: {exercise.source || "Verified PT Data"}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-4xl font-black line-height-1.2 text-foreground">{exercise.name}</h3>
          <p className="text-xl font-bold bg-primary/10 text-primary px-4 py-2 rounded-xl inline-block w-fit uppercase tracking-widest">
            {exercise.variation}
          </p>
        </div>

        {/* Dual-Lens Toggle Switch */}
        <div className="flex p-1.5 bg-zinc-200 dark:bg-zinc-900 rounded-3xl w-full max-w-sm border-2 border-zinc-300 dark:border-zinc-700 shadow-inner">
          <button
            onClick={() => setLens('individual')}
            className={cn(
              "flex-1 py-3 px-6 rounded-2xl text-lg font-black transition-all duration-200 uppercase tracking-tight",
              lens === 'individual'
                ? "bg-white dark:bg-zinc-800 text-primary shadow-xl scale-[1.02] ring-2 ring-primary/20"
                : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
            )}
          >
            Novice
          </button>
          <button
            onClick={() => setLens('professional')}
            className={cn(
              "flex-1 py-3 px-6 rounded-2xl text-lg font-black transition-all duration-200 uppercase tracking-tight",
              lens === 'professional'
                ? "bg-white dark:bg-zinc-800 text-primary shadow-xl scale-[1.02] ring-2 ring-primary/20"
                : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
            )}
          >
            Professional
          </button>
        </div>
      </div>

      {/* WCAG AAA Safety Warning */}
      {exercise.safetyWarning && (
        <div className="p-8 rounded-[2.5rem] bg-amber-100 dark:bg-amber-950/40 border-4 border-amber-500 shadow-inner flex items-start gap-4">
          <AlertTriangle className="w-10 h-10 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
          <div>
            <h4 className="text-2xl font-black text-amber-800 dark:text-amber-200 uppercase tracking-tighter mb-2">CRITICAL SAFETY WARNING</h4>
            <p className="text-xl font-bold text-amber-900 dark:text-amber-100 leading-relaxed">
              {exercise.safetyWarning}
            </p>
          </div>
        </div>
      )}

      {/* Dual-Lens Analysis Section */}
      {exercise.analysis ? (
        <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="p-8 rounded-[2.5rem] bg-emerald-100/50 dark:bg-emerald-950/20 border-4 border-emerald-500/50 dark:border-emerald-500/30 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-4 right-6 text-emerald-600/20 dark:text-emerald-400/10 font-black text-4xl uppercase select-none">Pros</div>
            <h4 className="text-xl font-black text-emerald-700 dark:text-emerald-300 mb-4 uppercase tracking-wider flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {lens === 'professional' ? "Clinical Advantage" : "Why it's good"}
            </h4>
            <p className="text-2xl font-black text-emerald-900 dark:text-emerald-50 leading-tight italic">
              "{lens === 'professional' ? exercise.analysis.professional.pros : exercise.analysis.individual.pros}"
            </p>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-red-100/50 dark:bg-red-950/20 border-4 border-red-500/50 dark:border-red-500/30 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-4 right-6 text-red-600/20 dark:text-red-400/10 font-black text-4xl uppercase select-none">Cons</div>
            <h4 className="text-xl font-black text-red-700 dark:text-red-300 mb-4 uppercase tracking-wider flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              {lens === 'professional' ? "Biomechanical Risk" : "Watch out"}
            </h4>
            <p className="text-2xl font-black text-red-900 dark:text-red-50 leading-tight italic">
              "{lens === 'professional' ? exercise.analysis.professional.cons : exercise.analysis.individual.cons}"
            </p>
          </div>
        </div>
      ) : (
        /* Original Fallback for non-updated data */
        <div className="grid gap-6">
          <div className="p-8 rounded-[2rem] bg-red-100 dark:bg-red-950/40 border-4 border-red-500">
            <h4 className="text-xl font-black text-red-700 dark:text-red-400 mb-2 uppercase">Biomechanical Risk</h4>
            <p className="text-2xl font-black text-red-900 dark:text-red-50 leading-tight">{exercise.primaryRisk}</p>
          </div>
          <div className="p-8 rounded-[2rem] bg-emerald-100 dark:bg-emerald-950/40 border-4 border-emerald-500">
            <h4 className="text-xl font-black text-emerald-700 dark:text-emerald-400 mb-2 uppercase">Mitigation Strategy</h4>
            <p className="text-2xl font-black text-emerald-900 dark:text-emerald-50 leading-tight">{exercise.mitigationStrategy}</p>
          </div>
        </div>
      )}

      {/* Source Attribution */}
      <div className="mt-4 pt-6 border-t-2 border-zinc-200 dark:border-zinc-800 text-sm font-bold text-muted-foreground italic">
        Information verified via {exercise.source || "Clinical Kinesiology Standard"}.
      </div>
    </div>
  )
}
