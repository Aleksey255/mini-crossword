import { CheckLetter } from './components/CheckLetter/CheckLetter'
import { CrosswordComponent } from './components/Crossword/CrosswordComponent'
import { SelectSizeCrossword } from './components/SelectSizeCrossword'
import './index.css'
import { CrosswordProvider } from './providers/CrosswordProvider'

function App() {
  return (
    <div className="root">
      <CrosswordProvider>
        <div className="title">Мини-кроссворд</div>
        <SelectSizeCrossword />
        <CrosswordComponent />
        <CheckLetter />
      </CrosswordProvider>
    </div>
  )
}

export default App
