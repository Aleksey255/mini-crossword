import { createContext } from 'react'
import type { CrosswordContextType } from '../types/types'

export const CrosswordContext = createContext<CrosswordContextType | undefined>(
  undefined
)
