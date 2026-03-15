"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X, ListChecks } from "lucide-react"

import { cn } from "@/lib/utils"
import { Exercise, generateRoutine } from "@/constants/exercises"

import { SafetySearch } from "./safety/SafetySearch"
import { RoutineList } from "./safety/RoutineList"
import { ExerciseDetail } from "./safety/ExerciseDetail"

const Dialog = DialogPrimitive.Root
const DialogTrigger = DialogPrimitive.Trigger
const DialogPortal = DialogPrimitive.Portal
const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/40 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-3xl bg-background/95 dark:bg-zinc-950/95 backdrop-blur-2xl border-4 border-zinc-200 dark:border-zinc-800 shadow-2xl",
        className
      )}
      {...props}
    >
      <DialogPrimitive.Title className="sr-only">
        Safety Agent Analysis
      </DialogPrimitive.Title>
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-full p-2 opacity-70 ring-offset-background transition-opacity hover:opacity-100 hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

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
