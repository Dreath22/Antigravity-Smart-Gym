"use client"

import * as React from "react"
import { Exercise } from "@/constants/exercises"

interface RoutineListProps {
  routine: Exercise[];
  onSelectExercise: (exercise: Exercise | null) => void;
}

export function RoutineList({ routine, onSelectExercise }: RoutineListProps) {
  return (
    <div className="grid gap-4">
      {routine.map((ex, idx) => (
        <button
          key={ex.id}
          onClick={() => onSelectExercise(ex)}
          className="flex items-center gap-6 p-6 rounded-[2rem] bg-card border-4 border-zinc-300 dark:border-zinc-700 hover:border-primary hover:shadow-xl transition-all text-left focus:ring-4 focus:ring-primary/40 outline-none group"
        >
          <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-black shrink-0">
            {idx + 1}
          </div>
          <div className="flex-1">
            <p className="text-2xl font-black leading-tight group-hover:text-primary transition-colors text-foreground">{ex.name}</p>
            <p className="text-lg font-bold text-zinc-500 dark:text-zinc-400">{ex.variation}</p>
          </div>
        </button>
      ))}
    </div>
  )
}
