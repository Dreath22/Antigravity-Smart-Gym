"use client"

import * as React from "react"
import { Exercise } from "@/constants/exercises"
import { ChevronRight } from "lucide-react"

interface RoutineListProps {
  routine: Exercise[];
  onSelectExercise: (exercise: Exercise | null) => void;
}

export function RoutineList({ routine, onSelectExercise }: RoutineListProps) {
  return (
    <div className="grid gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest px-2">Generated Routine</h3>
      {routine.map((ex, idx) => (
        <button
          key={ex.id}
          onClick={() => onSelectExercise(ex)}
          className="flex items-center gap-6 p-6 rounded-[2.5rem] bg-card border-4 border-zinc-200 dark:border-zinc-800 hover:border-primary hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all text-left focus:ring-4 focus:ring-primary/40 outline-none group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-2xl font-black shrink-0 group-hover:border-primary/50 group-hover:text-primary transition-all">
            {idx + 1}
          </div>
          <div className="flex-1">
            <p className="text-2xl font-black leading-tight group-hover:text-primary transition-colors text-foreground">{ex.name}</p>
            <p className="text-lg font-bold text-zinc-500 dark:text-zinc-400">{ex.variation}</p>
          </div>
          <ChevronRight className="w-8 h-8 text-zinc-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </button>
      ))}
    </div>
  )
}
