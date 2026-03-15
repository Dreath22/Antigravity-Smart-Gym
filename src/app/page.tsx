"use client"

import * as React from "react"
import { useState, useMemo } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun, Activity, Dumbbell, Stethoscope } from "lucide-react"

import { BodyMap } from "@/components/body-map"
import { SafetyAgent } from "@/components/safety-agent"
import { exercises } from "@/constants/exercises"
import { Exercise } from "@/constants/exercises"

export default function Home() {
  const { setTheme, theme } = useTheme()
  const [selectedMuscle, setSelectedMuscle] = useState<Exercise['muscleGroup'] | null>(null)
  const [activeExerciseDetail, setActiveExerciseDetail] = useState<Exercise | null>(null)

  // Handlers
  const handleSelectMuscle = (muscle: Exercise['muscleGroup']) => {
    setSelectedMuscle(muscle)
    setActiveExerciseDetail(null) // Reset detail when switching categories
  }

  const handleCloseDialog = (open: boolean) => {
    if (!open) {
      setSelectedMuscle(null)
      setActiveExerciseDetail(null)
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">

      {/* Dynamic Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50 mix-blend-screen" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-500/10 blur-[150px] rounded-full pointer-events-none opacity-50 mix-blend-screen" />

      {/* Header Bar */}
      <header className="absolute top-0 w-full p-6 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center ring-1 ring-primary/30 shadow-[0_0_15px_rgba(var(--primary),0.3)]">
            <Stethoscope className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              SafetyAgent
            </h1>
            <p className="text-xs text-muted-foreground font-medium mt-1">Biomechanical Intelligence</p>
          </div>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2.5 rounded-full bg-secondary/50 hover:bg-secondary text-secondary-foreground transition-all duration-300 ring-1 ring-border shadow-sm backdrop-blur-md relative group overflow-hidden"
          title="Toggle Theme"
        >
          <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute top-2.5 left-2.5 h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </button>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 mt-16">

        {/* Left Side: Copy & Instructions */}
        <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 ring-1 ring-primary/20">
            <Activity className="w-4 h-4" />
            <span>Real-time Form Analysis</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground !leading-tight">
            Select a muscle group to analyze <span className="text-primary italic">biomechanical risks</span>.
          </h2>

          <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-md">
            Our grounded safety agent leverages established kinesiology to provide instant postural mitigations and technical work-arounds.
          </p>

          <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground/80 bg-secondary/30 px-4 py-3 rounded-2xl ring-1 ring-border/50">
            <Dumbbell className="w-4 h-4 text-primary" />
            <span>12 core modules active</span>
          </div>
        </div>

        {/* Right Side: Interactive Interactive Body Map Selector */}
        <div className="flex-1 w-full max-w-md w-full relative group">
          {/* Pulsing ring behind the body map to imply interactivity */}
          <div className="absolute inset-0 rounded-[3rem] bg-primary/20 blur-2xl transition-all duration-700 opacity-0 group-hover:opacity-40" />
          <BodyMap
            onSelectMuscle={handleSelectMuscle}
            selectedMuscle={selectedMuscle}
          />
        </div>

      </div>

      {/* The Dialog Component */}
      <SafetyAgent
        muscleGroup={selectedMuscle}
        exerciseDetail={activeExerciseDetail}
        onSelectExercise={setActiveExerciseDetail}
        isOpen={!!selectedMuscle}
        onOpenChange={handleCloseDialog}
      />

    </main>
  )
}
