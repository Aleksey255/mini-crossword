import { useEffect } from 'react'
import './Crossword.css'
import { useCrosswordContext } from '../../hooks/useCrosswordContext'

export const InitialGrid = (): string[][] => {
  const { gridSize, grid, setGrid } = useCrosswordContext()
  useEffect(() => {
    const newGrid = Array.from({ length: gridSize }, () =>
      Array(gridSize).fill('')
    )
    setGrid(newGrid)
  }, [gridSize, setGrid])
  const words = ['ка', '  ка']

  for (let i = 0; i < 2; i++) {
    grid[0][i] = words[0][i].toUpperCase()
  }
  for (let i = 0; i < 2; i++) {
    grid[1][i] = words[0][i].toUpperCase()
  }
  for (let i = 0; i < 4; i++) {
    grid[2][i] = words[1][i].toUpperCase()
  }
  for (let i = 0; i < 4; i++) {
    grid[3][i] = words[1][i].toUpperCase()
  }

  return grid
}
