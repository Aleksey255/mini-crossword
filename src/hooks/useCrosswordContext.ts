import { useContext } from 'react'
import { CrosswordContext } from '../contexts/CrosswordContext'
import type { CrosswordContextType } from '../types/types'

export const useCrosswordContext = (): CrosswordContextType => {
  const context = useContext(CrosswordContext)
  if (context === undefined) {
    throw new Error(
      'useCrosswordContext must be used within a CrosswordProvider'
    )
  }
  return context
}
