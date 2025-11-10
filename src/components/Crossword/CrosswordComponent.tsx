import './Crossword.css'
import { Grid } from '@mui/material'
import { useCrosswordContext } from '../../hooks/useCrosswordContext'
import { NumberList } from '../NumberList'

export const CrosswordComponent = () => {
  const { gridSize, grid, selectedCell, setSelectedCell } =
    useCrosswordContext()

  const handleCellClick = (row: number, col: number) => {
    setSelectedCell({ row, col })
  }

  return (
    <div className="flexBox">
      <NumberList maxNumber={gridSize} />
      <Grid
        container
        columns={gridSize}
        style={
          gridSize === 4
            ? { minWidth: '200px', marginTop: '20px' }
            : gridSize === 5
              ? { minWidth: '300px', marginTop: '20px' }
              : { minWidth: '400px', marginTop: '20px' }
        }
      >
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <Grid
              key={`${rowIndex}-${colIndex}`}
              className={`cell ${selectedCell && selectedCell.row === rowIndex && selectedCell.col === colIndex ? 'selected' : ''}`}
              size={1}
              onClick={() => handleCellClick(rowIndex, colIndex)}
            >
              {cell}
            </Grid>
          ))
        )}
      </Grid>
    </div>
  )
}
