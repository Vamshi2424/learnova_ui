import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, GraduationCap, LockKeyhole, Mail, Moon, Sparkles, Sun } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { getApiError } from '../hooks/useToast'

export default function Login() {
  const { user, login } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: 'student@learnova.local', password: 'Student@123' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  if (user) return <Navigate to={location.state?.from?.pathname || `/${user.role}/dashboard`} replace />

  const submit = async (event) => {
    event.preventDefault(); setError(''); setLoading(true)
    try { const loggedIn = await login(form); navigate(`/${loggedIn.role}/dashboard`, { replace: true }) } catch (err) { setError(getApiError(err, 'Unable to sign in with those details.')) } finally { setLoading(false) }
  }

  return <div className="auth-page"><Link to="/" className="auth-brand"><span className="brand-mark"><GraduationCap size={23} /></span><strong>Learnova</strong></Link><button type="button" className="icon-btn auth-theme-toggle" onClick={toggleTheme} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>{isDark ? <Sun size={18} /> : <Moon size={18} />}</button><div className="auth-grid"><section className="auth-story"><div className="story-orb orb-one" /><div className="story-orb orb-two" /><span className="eyebrow eyebrow-light"><Sparkles size={15} />The calmer way to learn</span><h1>Make progress<br /><em>feel possible.</em></h1><p>One focused workspace for courses, practice, feedback, and the next small win.</p><div className="story-quote"><div className="avatar avatar-sm">AS</div><div><strong>“The clarity I needed to keep going.”</strong><span>— Aanya, Computer Science student</span></div></div></section><section className="auth-card-wrap"><div className="auth-card"><div className="auth-card-head"><span className="eyebrow">Welcome back</span><h2>Sign in to your workspace</h2><p>Continue where you left off and keep your learning momentum.</p></div>{error && <div className="form-error">{error}</div>}<form onSubmit={submit} className="form-stack"><label className="field"><span>Email address</span><div className="field-input"><Mail size={17} /><input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></div></label><label className="field"><span>Password</span><div className="field-input"><LockKeyhole size={17} /><input required type={showPassword ? 'text' : 'password'} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Enter your password" /><button type="button" className="field-action" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></label><div className="form-row"><label className="check-label"><input type="checkbox" defaultChecked /> Keep me signed in</label><a href="#forgot" className="text-link">Forgot password?</a></div><button className="button button-primary button-large" disabled={loading}>{loading ? <span className="spinner spinner-light" /> : <>Sign in <ArrowRight size={17} /></>}</button></form><div className="auth-divider"><span>New to Learnova?</span></div><Link to="/register" className="button button-secondary button-large">Create an account</Link><p className="demo-hint">Demo: student@learnova.local / Student@123</p></div></section></div></div>
}
