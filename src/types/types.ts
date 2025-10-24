export type CrosswordContextType = {
  gridSize: number
  setGridSize: (size: number) => void
  grid: string[][]
  setGrid: (grid: string[][]) => void
  selectedCell: CellPosition | null
  setSelectedCell: (cell: CellPosition | null) => void
}

export type CellPosition = {
  row: number
  col: number
}
