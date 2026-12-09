import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import LoanForm from './components/LoanForm.jsx'
import EMIResults from './components/EMIResults.jsx'
import { calculateEmi, sanitizeNumericInput, validateInputs } from './utils/emiCalculator.js'
import './App.css'

const INITIAL_VALUES = { amount: '', rate: '', tenure: '', tenureUnit: 'years' }

export default function App() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [touched, setTouched] = useState({}) // "required" errors only show after a field is touched

  const handleChange = (field, raw) => {
    const next = field === 'amount' ? sanitizeNumericInput(raw.replace(/,/g, ''), 2)
      : field === 'tenureUnit' ? raw
      : sanitizeNumericInput(raw)
    setValues((prev) => ({ ...prev, [field]: next }))
  }

  const handleBlur = (field) => setTouched((prev) => ({ ...prev, [field]: true }))

  const handleReset = () => {
    setValues(INITIAL_VALUES)
    setTouched({})
  }

  // Validation and calculation re-run whenever an input changes.
  const { errors, result } = useMemo(() => {
    const shown = { amount: !!touched.amount, rate: !!touched.rate, tenure: !!touched.tenure }
    const { errors: fieldErrors, values: parsed } = validateInputs(values, shown)
    return { errors: fieldErrors, result: parsed ? calculateEmi(parsed) : null }
  }, [values, touched])

  const principal = Number(values.amount)

  return (
    <main className="app">
      <Header />
      <div className="layout">
        <LoanForm values={values} errors={errors} onChange={handleChange} onBlur={handleBlur} onReset={handleReset} />
        <EMIResults result={result} principal={principal} />
      </div>
    </main>
  )
}
