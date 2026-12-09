import Field from './Field.jsx'
import { formatIndianGrouping } from '../utils/emiCalculator.js'

export default function LoanForm({ values, errors, onChange, onBlur, onReset }) {
  const unitOptions = ['years', 'months']
  return (
    <form className="card form" noValidate onSubmit={(e) => e.preventDefault()}>
      <h2>Loan details</h2>

      <Field
        id="amount"
        label="Loan amount"
        prefix="₹"
        inputMode="decimal"
        placeholder="10,00,000"
        value={formatIndianGrouping(values.amount)}
        error={errors.amount}
        onChange={(e) => onChange('amount', e.target.value)}
        onBlur={() => onBlur('amount')}
      />

      <Field
        id="rate"
        label="Annual interest rate"
        suffix="% p.a."
        inputMode="decimal"
        placeholder="8.5"
        value={values.rate}
        error={errors.rate}
        hint="Enter 0 for an interest-free loan."
        onChange={(e) => onChange('rate', e.target.value)}
        onBlur={() => onBlur('rate')}
      />

      <Field
        id="tenure"
        label="Loan tenure"
        inputMode="numeric"
        placeholder={values.tenureUnit === 'years' ? '20' : '240'}
        value={values.tenure}
        error={errors.tenure}
        onChange={(e) => onChange('tenure', e.target.value)}
        onBlur={() => onBlur('tenure')}
      >
        <div className="segmented" role="group" aria-label="Tenure unit">
          {unitOptions.map((unit) => (
            <button
              key={unit}
              type="button"
              className={values.tenureUnit === unit ? 'is-active' : ''}
              aria-pressed={values.tenureUnit === unit}
              onClick={() => onChange('tenureUnit', unit)}
            >
              {unit === 'years' ? 'Years' : 'Months'}
            </button>
          ))}
        </div>
      </Field>

      <button type="button" className="reset" onClick={onReset}>Reset</button>
    </form>
  )
}
