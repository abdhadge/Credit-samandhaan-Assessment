import { formatCurrency } from '../utils/emiCalculator.js'

export default function EMIResults({ result, principal }) {
  if (!result) {
    return (
      <section className="card results results--empty" aria-live="polite">
        <h2>Your repayment</h2>
        <p>Enter a valid loan amount, interest rate and tenure to see your monthly EMI.</p>
      </section>
    )
  }

  const { emi, totalInterest, totalPayment } = result
  const interestShare = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0

  return (
    <section className="card results" aria-live="polite">
      <h2>Your repayment</h2>

      <div className="emi">
        <span className="emi__label">Monthly EMI</span>
        <strong className="emi__value">{formatCurrency(emi)}</strong>
      </div>

      <dl className="totals">
        <div>
          <dt>Principal</dt>
          <dd>{formatCurrency(principal)}</dd>
        </div>
        <div>
          <dt>Total interest</dt>
          <dd className="interest">{formatCurrency(totalInterest)}</dd>
        </div>
        <div className="totals__wide">
          <dt>Total payment</dt>
          <dd>{formatCurrency(totalPayment)}</dd>
        </div>
      </dl>

      <div className="split" role="img" aria-label={`${(100 - interestShare).toFixed(1)}% principal, ${interestShare.toFixed(1)}% interest`}>
        <span className="split__principal" style={{ width: `${100 - interestShare}%` }} />
        <span className="split__interest" style={{ width: `${interestShare}%` }} />
      </div>
      <p className="split__legend">
        <span><i className="dot dot--principal" />Principal {(100 - interestShare).toFixed(1)}%</span>
        <span><i className="dot dot--interest" />Interest {interestShare.toFixed(1)}%</span>
      </p>
    </section>
  )
}
