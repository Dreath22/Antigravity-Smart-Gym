"use client"

import * as React from "react"
import { Exercise, exercises } from "@/constants/exercises"
import { Search } from "lucide-react"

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
      <div className="relative">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-zinc-400" />
        <input
          type="text"
          placeholder="Search all exercises..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full bg-background border-4 border-zinc-300 dark:border-zinc-700 rounded-3xl py-6 pl-16 pr-8 text-xl font-bold outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all text-foreground"
          aria-label="Search exercises"
          role="combobox"
          aria-expanded={searchResults.length > 0}
          aria-controls="search-results-list"
          aria-haspopup="listbox"
          aria-autocomplete="list"
        />
      </div>

      <div className="sr-only" aria-live="polite">
        {searchResults.length > 0 ? `${searchResults.length} results found.` : searchQuery.length > 2 ? "No results found." : ""}
      </div>

      {searchResults.length > 0 && (
        <ul
          id="search-results-list"
          role="listbox"
          aria-label="Exercise search results"
          className="absolute top-full left-0 w-full mt-4 bg-popover border-4 border-zinc-300 dark:border-zinc-700 rounded-3xl shadow-2xl z-50 overflow-hidden"
        >
          {searchResults.map((result) => (
            <li key={result.id} role="option">
              <button
                onClick={() => {
                  onSelectExercise(result)
                  setSearchQuery("")
                  setSearchResults([])
                }}
                className="w-full text-left px-8 py-6 hover:bg-primary/10 border-b-2 last:border-0 border-zinc-200 dark:border-zinc-800 focus:bg-primary/20 outline-none transition-colors"
              >
                <p className="text-2xl font-black text-foreground">{result.name}</p>
                <p className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">{result.muscleGroup}</p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
