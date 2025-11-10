import { CheckLetter } from './components/CheckLetter/CheckLetter'
import { CrosswordComponent } from './components/Crossword/CrosswordComponent'
import { Questions } from './components/Questions/Questions'
import { SelectSizeCrossword } from './components/SelectSizeCrossword'
import './index.css'
import { CrosswordProvider } from './providers/CrosswordProvider'

function App() {
  return (
    <div className="root">
      <CrosswordProvider>
        <div className="title">Мини-кроссворд</div>
        <SelectSizeCrossword />
        <div className="flexBox">
          <Questions />
          <CrosswordComponent />
        </div>
        <CheckLetter />
      </CrosswordProvider>
    </div>
  )
}

export default App
