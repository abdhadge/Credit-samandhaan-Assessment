// Pure calculation + validation logic. No React imports here.

export const LIMITS = {
  maxAmount: 10_000_000_000, // ₹1,000 crore
  maxRate: 100, // % per annum
  maxMonths: 1200, // 100 years
}

/**
 * Standard EMI formula:  EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)
 *   P = principal, R = monthly rate (annual % / 12 / 100), N = number of months.
 *
 * - 0% interest is handled separately: EMI = P / N.
 * - For very small rates, (1 + R)^N − 1 loses precision in floating point,
 *   so we compute it with expm1/log1p, which stay accurate near zero.
 * - Totals use the unrounded EMI; only the displayed values are rounded.
 */
export function calculateEmi({ principal, annualRatePercent, months }) {
  let emi
  if (annualRatePercent === 0) {
    emi = principal / months
  } else {
    const monthlyRate = annualRatePercent / 12 / 100
    const growthMinusOne = Math.expm1(months * Math.log1p(monthlyRate)) // (1+R)^N − 1
    emi = (principal * monthlyRate * (growthMinusOne + 1)) / growthMinusOne
  }
  const totalPayment = emi * months // Total Payment = EMI × N
  const totalInterest = totalPayment - principal // Total Interest = Total Payment − P
  return { emi, totalInterest, totalPayment }
}

const INTEGER = /^\d+$/
const DECIMAL = /^\d+(\.\d+)?$/

/** Validates raw string inputs. Returns { errors, values } — values is null if anything is invalid. */
export function validateInputs({ amount, rate, tenure, tenureUnit }, touched = {}) {
  const errors = {}
  const show = (field) => touched[field] !== false // touched[field] === false hides "required" errors

  // Loan amount: required, > 0
  if (amount === '') {
    if (show('amount')) errors.amount = 'Enter the loan amount.'
    else errors.amount = null
  } else if (amount.startsWith('-')) {
    errors.amount = 'Loan amount must be greater than zero.'
  } else if (!DECIMAL.test(amount)) {
    errors.amount = 'Enter a valid number.'
  } else if (Number(amount) <= 0) {
    errors.amount = 'Loan amount must be greater than zero.'
  } else if (Number(amount) > LIMITS.maxAmount) {
    errors.amount = 'Loan amount cannot exceed ₹1,000 crore.'
  }

  // Interest rate: required, >= 0 (0 is allowed)
  if (rate === '') {
    errors.rate = show('rate') ? 'Enter the annual interest rate.' : null
  } else if (rate.startsWith('-')) {
    errors.rate = 'Interest rate cannot be negative.'
  } else if (!DECIMAL.test(rate)) {
    errors.rate = 'Enter a valid number.'
  } else if (Number(rate) > LIMITS.maxRate) {
    errors.rate = 'Interest rate cannot exceed 100%.'
  }

  // Tenure: required, positive whole number
  const maxTenure = tenureUnit === 'years' ? LIMITS.maxMonths / 12 : LIMITS.maxMonths
  if (tenure === '') {
    errors.tenure = show('tenure') ? 'Enter the loan tenure.' : null
  } else if (tenure.startsWith('-')) {
    errors.tenure = 'Tenure must be greater than zero.'
  } else if (!DECIMAL.test(tenure)) {
    errors.tenure = 'Enter a valid number.'
  } else if (!INTEGER.test(tenure)) {
    errors.tenure = 'Tenure must be a whole number.'
  } else if (Number(tenure) <= 0) {
    errors.tenure = 'Tenure must be greater than zero.'
  } else if (Number(tenure) > maxTenure) {
    errors.tenure = `Tenure cannot exceed ${maxTenure} ${tenureUnit}.`
  }

  const hasError = Object.values(errors).some(Boolean)
  const complete = amount !== '' && rate !== '' && tenure !== ''
  if (hasError || !complete) return { errors, values: null }

  return {
    errors,
    values: {
      principal: Number(amount),
      annualRatePercent: Number(rate),
      months: tenureUnit === 'years' ? Number(tenure) * 12 : Number(tenure),
    },
  }
}

/** Keeps only digits, one leading "-", and one ".". Used to block non-numeric typing. */
export function sanitizeNumericInput(raw, maxDecimals = Infinity) {
  let out = raw.replace(/[^\d.-]/g, '')
  const negative = out.startsWith('-')
  out = out.replace(/-/g, '')
  const [integerPart, ...rest] = out.split('.')
  let result = integerPart
  if (rest.length) result += '.' + rest.join('').slice(0, maxDecimals)
  return (negative ? '-' : '') + result
}

/** Display helper: 1000000 -> "10,00,000" (Indian digit grouping). */
export function formatIndianGrouping(raw) {
  const negative = raw.startsWith('-')
  const body = negative ? raw.slice(1) : raw
  const [integerPart, decimalPart] = body.split('.')
  const grouped = integerPart.replace(/\B(?=(\d{2})*\d{3}$)/g, ',')
  return (negative ? '-' : '') + grouped + (decimalPart !== undefined ? '.' + decimalPart : '')
}

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export const formatCurrency = (value) => currencyFormatter.format(value)
