import Delete from '@mui/icons-material/Delete'
import { useCrosswordContext } from '../../hooks/useCrosswordContext'

export const CheckLetter = () => {
  const letters = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'
  const lettersArr = letters.split('')

  const { selectedCell, grid, setGrid } = useCrosswordContext()

  const gridChange = (letter: string) => {
    if (selectedCell) {
      const newGrid = grid.map((row, rowIndex) =>
        row.map((cell, colIndex) =>
          rowIndex === selectedCell.row && colIndex === selectedCell.col
            ? letter
            : cell
        )
      )
      setGrid(newGrid)
    }
  }

  const handleLetterClick = (letter: string) => {
    gridChange(letter)
  }

  const deleteLetter = () => {
    gridChange('')
  }

  return (
    <div className="letters">
      {lettersArr.map((letter, index) => (
        <div
          className="letter"
          key={index}
          onClick={() => handleLetterClick(letter)}
        >
          {letter}
        </div>
      ))}
      <div className="letter" onClick={() => deleteLetter()}>
        <Delete style={{ fontSize: 20, paddingTop: '6px' }} />
      </div>
    </div>
  )
}
