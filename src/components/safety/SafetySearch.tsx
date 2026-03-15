"use client"

import * as React from "react"
import { Exercise, exercises } from "@/constants/exercises"

interface SafetySearchProps {
  onSelectExercise: (exercise: Exercise | null) => void;
}

export function SafetySearch({ onSelectExercise }: SafetySearchProps) {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [searchResults, setSearchResults] = React.useState<Exercise[]>([])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.length > 2) {
      const results = exercises.filter(ex =>
        ex.name.toLowerCase().includes(query.toLowerCase()) ||
        ex.muscleGroup.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
      setSearchResults(results)
    } else {
      setSearchResults([])
    }
  }

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search all exercises..."
        value={searchQuery}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full bg-background border-4 border-zinc-300 dark:border-zinc-700 rounded-3xl py-6 px-8 text-xl font-bold outline-none focus:border-primary transition-all text-foreground"
        aria-label="Search exercises"
      />
      {searchResults.length > 0 && (
        <div className="absolute top-full left-0 w-full mt-4 bg-popover border-4 border-zinc-300 dark:border-zinc-700 rounded-3xl shadow-2xl z-50 overflow-hidden">
          {searchResults.map((result) => (
            <button
              key={result.id}
              onClick={() => {
                onSelectExercise(result)
                setSearchQuery("")
                setSearchResults([])
              }}
              className="w-full text-left px-8 py-6 hover:bg-primary/10 border-b-2 last:border-0 border-zinc-200 dark:border-zinc-800 focus:bg-primary/20 outline-none"
            >
              <p className="text-2xl font-black text-foreground">{result.name}</p>
              <p className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">{result.muscleGroup}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
