"use client"

import * as React from "react"
import { AlertTriangle, ShieldCheck, Zap } from "lucide-react"
import { Exercise } from "@/constants/exercises"
import { cn } from "@/lib/utils"

interface ExerciseDetailProps {
  exercise: Exercise;
}

export function ExerciseDetail({ exercise }: ExerciseDetailProps) {
  const [lens, setLens] = React.useState<'professional' | 'individual'>('individual')

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-8 duration-500">
      {/* Exercise Media if available */}
      {exercise.mediaUrl && (
        <div className="rounded-[3rem] overflow-hidden border-4 border-zinc-200 dark:border-zinc-800 shadow-2xl bg-zinc-100 dark:bg-zinc-900 aspect-video flex items-center justify-center relative group">
          <img
            src={exercise.mediaUrl}
            alt={exercise.name}
            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute bottom-6 right-6 px-4 py-2 bg-black/60 backdrop-blur-xl rounded-2xl text-white text-xs font-bold border border-white/10">
            Source: {exercise.source || "Verified PT Data"}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-5xl font-black tracking-tighter text-foreground leading-tight">{exercise.name}</h3>
          <p className="text-xl font-bold bg-primary/10 text-primary px-6 py-2 rounded-2xl inline-block w-fit uppercase tracking-[0.2em] border border-primary/20">
            {exercise.variation}
          </p>
        </div>

        {/* Dual-Lens Toggle Switch */}
        <div className="flex p-2 bg-zinc-100 dark:bg-zinc-900 rounded-[2rem] w-full max-w-md border-4 border-zinc-200 dark:border-zinc-800 shadow-inner">
          <button
            onClick={() => setLens('individual')}
            className={cn(
              "flex-1 py-4 px-6 rounded-[1.5rem] text-xl font-black transition-all duration-300 uppercase tracking-tight flex items-center justify-center gap-2",
              lens === 'individual'
                ? "bg-white dark:bg-zinc-800 text-primary shadow-2xl scale-[1.02] ring-2 ring-primary/10"
                : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
            )}
          >
            <Zap className={cn("w-5 h-5", lens === 'individual' ? "fill-primary/20" : "")} />
            Novice
          </button>
          <button
            onClick={() => setLens('professional')}
            className={cn(
              "flex-1 py-4 px-6 rounded-[1.5rem] text-xl font-black transition-all duration-300 uppercase tracking-tight flex items-center justify-center gap-2",
              lens === 'professional'
                ? "bg-white dark:bg-zinc-800 text-primary shadow-2xl scale-[1.02] ring-2 ring-primary/10"
                : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
            )}
          >
            <ShieldCheck className={cn("w-5 h-5", lens === 'professional' ? "fill-primary/20" : "")} />
            Professional
          </button>
        </div>
      </div>

      {/* WCAG AAA Safety Warning */}
      {exercise.safetyWarning && (
        <div className="p-10 rounded-[3rem] bg-amber-50 dark:bg-amber-950/20 border-4 border-amber-500 shadow-2xl flex items-start gap-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-amber-500/20 transition-colors" />
          <AlertTriangle className="w-12 h-12 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
          <div className="relative z-10">
            <h4 className="text-2xl font-black text-amber-800 dark:text-amber-200 uppercase tracking-tighter mb-3 flex items-center gap-2">
              CRITICAL SAFETY WARNING
            </h4>
            <p className="text-2xl font-bold text-amber-900 dark:text-amber-100 leading-tight">
              {exercise.safetyWarning}
            </p>
          </div>
        </div>
      )}

      {/* Dual-Lens Analysis Section */}
      <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
        <div className="p-10 rounded-[3rem] bg-emerald-50 dark:bg-emerald-950/20 border-4 border-emerald-500/30 dark:border-emerald-500/20 backdrop-blur-md relative overflow-hidden group hover:border-emerald-500/50 transition-colors">
          <div className="absolute top-6 right-8 text-emerald-500/10 dark:text-emerald-400/5 font-black text-6xl uppercase select-none group-hover:scale-110 transition-transform">Pros</div>
          <h4 className="text-xl font-black text-emerald-700 dark:text-emerald-300 mb-6 uppercase tracking-[0.15em] flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
            {lens === 'professional' ? "Clinical Advantage" : "Why it's good"}
          </h4>
          <p className="text-3xl font-black text-emerald-900 dark:text-emerald-50 leading-[1.1] italic tracking-tight">
            "{lens === 'professional' ? exercise.analysis.professional.pros : exercise.analysis.individual.pros}"
          </p>
        </div>

        <div className="p-10 rounded-[3rem] bg-red-50 dark:bg-red-950/20 border-4 border-red-500/30 dark:border-red-500/20 backdrop-blur-md relative overflow-hidden group hover:border-red-500/50 transition-colors">
          <div className="absolute top-6 right-8 text-red-500/10 dark:text-red-400/5 font-black text-6xl uppercase select-none group-hover:scale-110 transition-transform">Cons</div>
          <h4 className="text-xl font-black text-red-700 dark:text-red-300 mb-6 uppercase tracking-[0.15em] flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
            {lens === 'professional' ? "Biomechanical Risk" : "Watch out"}
          </h4>
          <p className="text-3xl font-black text-red-900 dark:text-red-50 leading-[1.1] italic tracking-tight">
            "{lens === 'professional' ? exercise.analysis.professional.cons : exercise.analysis.individual.cons}"
          </p>
        </div>
      </div>

      {/* Source Attribution */}
      <div className="mt-8 pt-8 border-t-4 border-zinc-100 dark:border-zinc-900 text-sm font-bold text-muted-foreground italic flex justify-between items-center px-4">
        <span>Information verified via {exercise.source || "Clinical Kinesiology Standard"}</span>
        <span className="text-xs uppercase tracking-widest opacity-50">SafetyAgent v2.0</span>
      </div>
    </div>
  )
}
