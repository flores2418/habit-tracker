import { createContext, useContext } from 'react'

const HabitosContext = createContext()

function useHabitos() {
  return useContext(HabitosContext)
}

export { HabitosContext, useHabitos }