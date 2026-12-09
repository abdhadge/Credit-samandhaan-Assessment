import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateEmi, validateInputs, formatCurrency, formatIndianGrouping } from './emiCalculator.js'

const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} not within ${tol} of ${b}`)
const check = (amount, rate, tenure, tenureUnit = 'years') => validateInputs({ amount, rate, tenure, tenureUnit })

test('₹10,00,000 @ 8.5% for 20 years ≈ ₹8,678', () => {
  const r = calculateEmi({ principal: 1000000, annualRatePercent: 8.5, months: 240 })
  near(r.emi, 8678.23, 0.5)
  near(r.totalPayment, r.emi * 240, 1e-6)
  near(r.totalInterest, r.totalPayment - 1000000, 1e-6)
})

test('₹5,00,000 @ 10% for 5 years ≈ ₹10,624', () => {
  near(calculateEmi({ principal: 500000, annualRatePercent: 10, months: 60 }).emi, 10623.52, 0.5)
})

test('0% interest: EMI = P / N', () => {
  const r = calculateEmi({ principal: 100000, annualRatePercent: 0, months: 12 })
  near(r.emi, 8333.33)
  assert.equal(r.totalInterest, 0)
})

test('very small rate is stable and close to the 0% case', () => {
  const r = calculateEmi({ principal: 100000, annualRatePercent: 0.000001, months: 12 })
  assert.ok(Number.isFinite(r.emi))
  near(r.emi, 8333.33, 0.01)
})

test('validation rejects bad input', () => {
  assert.ok(check('', '', '').errors.amount)
  assert.equal(check('', '', '').values, null)
  assert.ok(check('-500', '8', '5').errors.amount)
  assert.ok(check('0', '8', '5').errors.amount)
  assert.ok(check('500000', '-1', '5').errors.rate)
  assert.ok(check('500000', '8', '0').errors.tenure)
  assert.ok(check('500000', '8', '2.5').errors.tenure)
  assert.ok(check('500000', '8', '-3').errors.tenure)
  assert.ok(check('500000', '8', '101', 'years').errors.tenure)
})

test('validation accepts good input and converts years to months', () => {
  assert.equal(check('500000', '0', '5').values.months, 60)
  assert.equal(check('500000', '8.5', '18', 'months').values.months, 18)
  assert.equal(check('500000', '0', '5').values.annualRatePercent, 0)
})

test('formatting', () => {
  assert.equal(formatIndianGrouping('1000000'), '10,00,000')
  assert.equal(formatIndianGrouping('1234.5'), '1,234.5')
  assert.equal(formatCurrency(1000000).replace(/\s/g, ''), '₹10,00,000.00')
})
