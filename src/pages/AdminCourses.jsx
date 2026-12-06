import { useEffect, useState } from 'react'
import { Archive, BookOpen, CheckCircle2, Clock3, Search, ShieldCheck, XCircle } from 'lucide-react'
import { adminApi } from '../services/api'
import { getApiError, useToast } from '../hooks/useToast'
import EmptyState from '../components/EmptyState'

const statuses = ['pending', 'published', 'approved', 'archived']

export default function AdminCourses() {
  const [courses, setCourses] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { toast, notify, clearToast } = useToast()
  const load = () => { setLoading(true); adminApi.courses().then(({ data }) => setCourses(data.courses || [])).catch((err) => setError(getApiError(err))).finally(() => setLoading(false)) }
  useEffect(() => { load() }, [])
  const updateStatus = async (course, status) => {
    try {
      const { data } = await adminApi.updateCourseStatus(course.id, { status })
      setCourses((items) => items.map((item) => item.id === course.id ? data.course : item))
      notify(`${course.title} is now ${status}`)
    } catch (err) { notify(getApiError(err), 'error') }
  }
  if (loading) return <div className="page-loader"><span className="spinner" /> Loading the course catalog…</div>
  const filtered = courses.filter((course) => `${course.title} ${course.category} ${course.teacher?.name || ''} ${course.status}`.toLowerCase().includes(search.toLowerCase()))
  return <div className="page-stack admin-courses-page">{toast && <div className={`inline-toast ${toast.type}`}><span>{toast.message}</span><button onClick={clearToast}>×</button></div>}<section className="page-heading-row"><div><span className="eyebrow eyebrow-accent"><ShieldCheck size={15} />Catalog governance</span><h2>Course approvals</h2><p>Review new course proposals and keep the learning catalog focused.</p></div><span className="notification-summary"><BookOpen size={15} />{courses.filter((course) => course.status === 'pending').length} pending review</span></section>{error && <div className="form-error">{error}</div>}<section className="panel user-table-panel"><div className="panel-head"><div><span className="eyebrow">Catalog directory</span><h3>All courses</h3></div><label className="table-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search courses or instructors" /></label></div>{filtered.length ? <div className="data-table-wrap"><table className="data-table"><thead><tr><th>Course</th><th>Instructor</th><th>Status</th><th>Enrollment</th><th>Actions</th></tr></thead><tbody>{filtered.map((course) => <tr key={course.id}><td><div className="table-person"><span className="course-mini-icon"><BookOpen size={16} /></span><span><strong>{course.title}</strong><small>{course.category} · {course.level}</small></span></div></td><td>{course.teacher?.name || '—'}</td><td><span className={`status-pill ${course.status === 'published' || course.status === 'approved' ? 'status-success' : course.status === 'pending' ? 'status-warning' : 'type-chip'}`}>{course.status === 'published' || course.status === 'approved' ? <CheckCircle2 size={13} /> : course.status === 'pending' ? <Clock3 size={13} /> : <Archive size={13} />}{course.status}</span></td><td>{course.enrollment_count}</td><td><div className="course-admin-actions">{course.status === 'pending' && <button className="button button-small button-success-soft" onClick={() => updateStatus(course, 'published')}><CheckCircle2 size={13} />Approve</button>}{course.status !== 'archived' && <button className="button button-small button-danger-soft" onClick={() => updateStatus(course, 'archived')}><XCircle size={13} />Archive</button>}{course.status === 'archived' && <button className="button button-small button-secondary" onClick={() => updateStatus(course, 'published')}>Restore</button>}</div></td></tr>)}</tbody></table></div> : <EmptyState title="No courses match this search" message="Try a different course, category, or instructor." />}</section></div>
}
