"use client"

import * as React from "react"
import { X, ListChecks } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { Exercise, generateRoutine } from "@/constants/exercises"

import { SafetySearch } from "./safety/SafetySearch"
import { RoutineList } from "./safety/RoutineList"
import { ExerciseDetail } from "./safety/ExerciseDetail"

interface SafetyAgentProps {
  muscleGroup: Exercise['muscleGroup'] | null;
  exerciseDetail: Exercise | null;
  onSelectExercise: (exercise: Exercise | null) => void;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SafetyAgent({ muscleGroup, exerciseDetail, onSelectExercise, isOpen, onOpenChange }: SafetyAgentProps) {
  const generatedRoutine = React.useMemo(() => {
    if (!muscleGroup) return [];
    return generateRoutine(muscleGroup);
  }, [muscleGroup]);

  if (!muscleGroup) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[clamp(320px,50%,600px)] max-h-[70vh] overflow-y-auto scrollbar-gutter-stable p-10 sm:rounded-[3rem] accessibility-modal">
        <DialogTitle className="sr-only">
          Safety Agent Analysis
        </DialogTitle>

        {/* Decorative Top Gradient */}
        <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-primary via-blue-600 to-primary" />

        <div className="flex flex-col gap-8 pt-6">
          {/* Navigation / Header */}
          <div className="flex items-center justify-between top-0 bg-inherit pb-4 border-b-2 border-zinc-200 dark:border-zinc-800 z-10">
            <div className="flex items-center gap-4">
              {exerciseDetail && (
                <button
                  onClick={() => onSelectExercise(null)}
                  className="p-3 rounded-2xl bg-zinc-200 dark:bg-zinc-800 hover:bg-primary/20 hover:text-primary transition-colors ring-2 ring-zinc-300 dark:ring-zinc-700"
                  aria-label="Back to list"
                >
                  <ListChecks className="w-8 h-8" />
                </button>
              )}
              <h2 className="text-3xl font-black tracking-tight text-foreground">
                {exerciseDetail ? "Exercise Detail" : `${muscleGroup} Routine`}
              </h2>
            </div>
          </div>

          {!exerciseDetail ? (
            /* LIST VIEW */
            <div className="flex flex-col gap-6">
              <SafetySearch onSelectExercise={onSelectExercise} />
              <RoutineList
                routine={generatedRoutine}
                onSelectExercise={onSelectExercise}
              />
            </div>
          ) : (
            /* DETAIL VIEW */
            <ExerciseDetail exercise={exerciseDetail} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
