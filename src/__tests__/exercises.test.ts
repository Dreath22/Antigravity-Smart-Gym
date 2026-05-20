import { describe, it, expect } from 'vitest'
import { generateRoutine, exercises } from '../constants/exercises'

describe('generateRoutine', () => {
  it('should return a routine with 5 exercises for Chest', () => {
    const routine = generateRoutine('Chest')
    expect(routine).toHaveLength(5)
    expect(routine[0].muscleGroup).toBe('Chest')
  })

  it('should return a routine with 5 exercises for Back', () => {
    const routine = generateRoutine('Back')
    expect(routine).toHaveLength(5)
    expect(routine[0].muscleGroup).toBe('Back')
  })

  it('should include a stability exercise if the routine has space', () => {
    const routine = generateRoutine('Chest')
    // Check if the last exercise is from Core (default stability for Chest)
    const lastEx = routine[routine.length - 1]
    expect(['Core', 'Lower Back', 'Full Body']).toContain(lastEx.muscleGroup)
  })

  it('should return an empty array for an invalid muscle group', () => {
    // @ts-ignore
    const routine = generateRoutine('Invalid')
    expect(routine).toEqual([])
  })
})
