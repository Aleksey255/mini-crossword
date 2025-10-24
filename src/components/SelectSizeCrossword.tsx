import Box from '@mui/material/Box'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select, { type SelectChangeEvent } from '@mui/material/Select'
import { useCrosswordContext } from '../hooks/useCrosswordContext'

export const SelectSizeCrossword = () => {
  const { gridSize, setGridSize } = useCrosswordContext()

  const handleChange = (event: SelectChangeEvent<number>) => {
    const valueToNumber = +event.target.value
    setGridSize(valueToNumber)
  }

  return (
    <Box sx={{ minWidth: 140 }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Размер Кроссворда</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={gridSize}
          label="Размер Кроссворда"
          onChange={handleChange}
        >
          <MenuItem value={4}>4x4</MenuItem>
          <MenuItem value={6}>6x6</MenuItem>
          <MenuItem value={8}>8x8</MenuItem>
        </Select>
      </FormControl>
    </Box>
  )
}
