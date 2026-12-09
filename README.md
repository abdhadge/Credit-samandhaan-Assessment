<<<<<<< HEAD
# Loan EMI Calculator

A small React + Vite app that calculates the monthly EMI, total interest and total payment for a loan. No backend, no database, no extra runtime dependencies.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # starts http://localhost:5173
```

Other commands:

```bash
npm test         # runs the calculation and validation tests
npm run build    # production build in dist/
npm run preview  # serves the production build
```

## How it works

`EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)`

- `P` is the principal, `R` is the monthly rate (annual % ÷ 12 ÷ 100), `N` is the number of months.
- At 0% interest, `EMI = P / N`.
- `Total Payment = EMI × N` and `Total Interest = Total Payment − P`. Values are rounded only for display.
- For very small rates, `(1 + R)^N − 1` is computed with `Math.expm1` / `Math.log1p` to avoid floating-point precision loss.

## Validation

- All three fields are required. "Required" messages appear after you leave a field.
- Loan amount must be greater than zero (up to ₹1,000 crore).
- Interest rate must be 0 or more (up to 100%).
- Tenure must be a positive whole number (up to 100 years / 1,200 months).
- Results are hidden while any input is invalid.

## Structure

```text
src/
├── components/   Header, Field, LoanForm, EMIResults
├── utils/        emiCalculator.js (logic) + emiCalculator.test.js
├── App.jsx       state, validation and wiring
└── App.css, index.css
```

## Test cases

| Principal | Rate | Tenure | EMI |
|---:|---:|---:|---:|
| ₹10,00,000 | 8.5% | 20 years | ₹8,678.23 |
| ₹5,00,000 | 10% | 5 years | ₹10,623.52 |
| ₹1,00,000 | 0% | 12 months | ₹8,333.33 |
=======
# Credit-samandhaan-Assessment
Assessment for Credit Samadhaan
>>>>>>> 3d4d70a683500628bde3f38ea1201cf01d0628e8
