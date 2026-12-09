// Reusable labelled input with an optional prefix/suffix and an error message below it.
export default function Field({ id, label, prefix, suffix, error, hint, children, ...inputProps }) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={`control${error ? ' control--invalid' : ''}`}>
        {prefix && <span className="affix">{prefix}</span>}
        <input id={id} aria-invalid={Boolean(error)} aria-describedby={describedBy} autoComplete="off" {...inputProps} />
        {suffix && <span className="affix">{suffix}</span>}
        {children}
      </div>
      {error ? (
        <p className="message message--error" id={`${id}-error`} role="alert">{error}</p>
      ) : hint ? (
        <p className="message" id={`${id}-hint`}>{hint}</p>
      ) : null}
    </div>
  )
}
