import { useEffect, useState } from 'react'
// import { InitialGrid } from '../components/GridComponent/InitialGrid'
import type { CellPosition } from '../types/types'
import { CrosswordContext } from '../contexts/CrosswordContext'

export const CrosswordProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [gridSize, setGridSize] = useState<number>(4)
  const [grid, setGrid] = useState<string[][]>(
    Array.from({ length: gridSize }, () => Array(gridSize).fill(''))
  )
  const [selectedCell, setSelectedCell] = useState<CellPosition | null>(null)

  useEffect(() => {
    setGrid(Array.from({ length: gridSize }, () => Array(gridSize).fill('')))
  }, [gridSize])

  const value = {
    gridSize,
    setGridSize,
    grid,
    setGrid,
    selectedCell,
    setSelectedCell,
  }

  return (
    <CrosswordContext.Provider value={value}>
      {children}
    </CrosswordContext.Provider>
  )
}
