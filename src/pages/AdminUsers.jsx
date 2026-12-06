import { useEffect, useState } from 'react'
import { CheckCircle2, Search, ShieldCheck, UserRound, Users, XCircle } from 'lucide-react'
import { adminApi } from '../services/api'
import { getApiError, useToast } from '../hooks/useToast'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { toast, notify, clearToast } = useToast()
  const load = () => { setLoading(true); adminApi.users().then(({ data }) => setUsers(data.users || [])).catch((err) => setError(getApiError(err))).finally(() => setLoading(false)) }
  useEffect(() => { load() }, [])
  const toggleStatus = async (user) => { const status = user.status === 'active' ? 'suspended' : 'active'; try { const { data } = await adminApi.updateUserStatus(user.id, { status }); setUsers((items) => items.map((item) => item.id === user.id ? data.user : item)); notify(`${user.name} is now ${status}`) } catch (err) { notify(getApiError(err), 'error') } }
  const filtered = users.filter((user) => `${user.name} ${user.email} ${user.role}`.toLowerCase().includes(search.toLowerCase()))
  if (loading) return <div className="page-loader"><span className="spinner" /> Loading your community…</div>
  return <div className="page-stack admin-users-page">{toast && <div className={`inline-toast ${toast.type}`}><span>{toast.message}</span><button onClick={clearToast}>×</button></div>}<section className="page-heading-row"><div><span className="eyebrow eyebrow-accent"><Users size={15} />Community management</span><h2>Users</h2><p>Keep the learning community healthy, active, and supported.</p></div><span className="notification-summary"><ShieldCheck size={15} />{users.filter((user) => user.status === 'active').length} active</span></section>{error && <div className="form-error">{error}</div>}<section className="panel user-table-panel"><div className="panel-head"><div><span className="eyebrow">Directory</span><h3>All accounts</h3></div><label className="table-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search users" /></label></div><div className="data-table-wrap"><table className="data-table"><thead><tr><th>User</th><th>Role</th><th>Status</th><th>Joined</th><th>Action</th></tr></thead><tbody>{filtered.map((user) => <tr key={user.id}><td><div className="table-person"><span className="avatar avatar-sm">{user.name?.split(' ').map((x) => x[0]).join('').slice(0, 2).toUpperCase()}</span><span><strong>{user.name}</strong><small>{user.email}</small></span></div></td><td><span className={`role-badge role-${user.role}`}>{user.role}</span></td><td><span className={`status-pill ${user.status === 'active' ? 'status-success' : 'status-warning'}`}>{user.status === 'active' ? <CheckCircle2 size={13} /> : <XCircle size={13} />}{user.status}</span></td><td>{user.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}</td><td><button className={`button button-small ${user.status === 'active' ? 'button-danger-soft' : 'button-success-soft'}`} onClick={() => toggleStatus(user)}>{user.status === 'active' ? 'Suspend' : 'Reactivate'}</button></td></tr>)}</tbody></table>{!filtered.length && <div className="table-empty"><UserRound size={19} /><span>No users match this search.</span></div>}</div></section></div>
}
