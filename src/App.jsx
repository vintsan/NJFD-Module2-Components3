import { useState } from 'react'
import styles from './App.module.css'

const BUTTONS = [
  { label: '7', type: 'num' },
  { label: '8', type: 'num' },
  { label: '9', type: 'num' },
  { label: 'C', type: 'clear' },
  { label: '4', type: 'num' },
  { label: '5', type: 'num' },
  { label: '6', type: 'num' },
  { label: '+', type: 'op' },
  { label: '1', type: 'num' },
  { label: '2', type: 'num' },
  { label: '3', type: 'num' },
  { label: '-', type: 'op' },
  { label: '0', type: 'num' },
  { label: '=', type: 'equals' },
]

function App() {
  const [operand1, setOperand1] = useState('')
  const [operator, setOperator] = useState('')
  const [operand2, setOperand2] = useState('')
  const [result, setResult] = useState(0)
  const [isResult, setIsResult] = useState(false)

  const handleClick = (btn) => {
    if (btn.type === 'num') {
      if (isResult) {
        setOperand1(btn.label)
        setOperator('')
        setOperand2('')
        setIsResult(false)
      } else if (operator === '') {
        setOperand1(operand1 + btn.label)
      } else {
        setOperand2(operand2 + btn.label)
      }
    }

    if (btn.type === 'op') {
      if (operand1 !== '') {
        setOperator(btn.label)
        setIsResult(false)
      }
    }

    if (btn.type === 'clear') {
      setOperand1('')
      setOperator('')
      setOperand2('')
      setResult(0)
      setIsResult(false)
    }

    if (btn.type === 'equals') {
      if (operand1 !== '' && operand2 !== '' && operator !== '') {
        const num1 = parseInt(operand1, 10)
        const num2 = parseInt(operand2, 10)
        if (operator === '+') {
          setResult(num1 + num2)
        } else if (operator === '-') {
          setResult(num1 - num2)
        }
        setIsResult(true)
      }
    }
  }

  const displayValue = () => {
    if (isResult) {
      return result.toString()
    }
    if (operator === '') {
      return operand1 || '0'
    }
    return `${operand1} ${operator} ${operand2}`
  }

  return (
    <div className={styles.calculator}>
      <div className={`${styles.display} ${isResult ? styles.result : ''}`}>
        {displayValue()}
      </div>
      <div className={styles.buttons}>
        {BUTTONS.map((btn, index) => (
          <button
            key={index}
            className={`${styles.button} ${styles[btn.type]}${btn.type === 'num' ? '' : ''} ${
              btn.type === 'equals' ? styles.span2 : ''
            } ${btn.type === 'num' && btn.label === '0' ? styles.span2 : ''}`}
            onClick={() => handleClick(btn)}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default App
