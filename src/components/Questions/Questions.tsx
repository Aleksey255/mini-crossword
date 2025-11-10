import { useEffect, useState } from 'react'
import { questions } from '../../store/questions'
import './Questions.css'
import { useCrosswordContext } from '../../hooks/useCrosswordContext'

export const Questions = () => {
  const { gridSize } = useCrosswordContext()
  const [question, setQuestion] = useState<string[]>([])

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * questions[gridSize].length)
    const randomItem = questions[gridSize][randomIndex]
    setQuestion(randomItem)
  }, [gridSize])

  return (
    <div>
      {question.map((item, index) => (
        <div className="item">
          <div>{index + 1}</div>
          {item}
        </div>
      ))}
    </div>
  )
}
