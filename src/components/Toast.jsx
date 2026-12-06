import { CheckCircle2, Info, X, XCircle } from 'lucide-react'

export default function Toast({ toast, onClose }) {
  if (!toast) return null
  const Icon = toast.type === 'error' ? XCircle : toast.type === 'info' ? Info : CheckCircle2
  return <div className={`toast toast-${toast.type}`} role="status"><Icon size={18} /><span>{toast.message}</span><button className="icon-btn" onClick={onClose} aria-label="Close notification"><X size={16} /></button></div>
}
