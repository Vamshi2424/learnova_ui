export default function ProgressBar({ value = 0, label, tone = 'primary', showValue = true }) {
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0))
  return <div className="progress-wrap">
    {(label || showValue) && <div className="progress-label"><span>{label}</span>{showValue && <strong>{safeValue}%</strong>}</div>}
    <div className="progress-track"><div className={`progress-fill ${tone}`} style={{ width: `${safeValue}%` }} /></div>
  </div>
}
