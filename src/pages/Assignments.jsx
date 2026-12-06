import { useEffect, useState } from 'react'
import { ArrowRight, ClipboardCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import AssignmentCard from '../components/AssignmentCard'
import EmptyState from '../components/EmptyState'
import { assessmentApi } from '../services/api'
import { getApiError } from '../hooks/useToast'

export default function Assignments() {
  const [assignments, setAssignments] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  useEffect(() => { assessmentApi.listAssignments().then(({ data }) => setAssignments(data.assignments || [])).catch((err) => setError(getApiError(err))).finally(() => setLoading(false)) }, [])
  if (loading) return <div className="page-loader"><span className="spinner" /> Loading your assignments…</div>
  const pending = assignments.filter((x) => !x.submission); const completed = assignments.filter((x) => x.submission)
  return <div className="page-stack"><section className="page-heading-row"><div><span className="eyebrow eyebrow-accent"><Sparkles size={15} />Stay ahead of your deadlines</span><h2>Assignments</h2><p>Turn your course ideas into something you can share.</p></div><div className="catalog-stat"><span><ClipboardCheck size={18} /></span><div><strong>{pending.length}</strong><small>to complete</small></div></div></section>{error ? <div className="error-panel"><h3>Could not load assignments</h3><p>{error}</p></div> : <><section className="section-block"><div className="section-heading"><div><span className="eyebrow">Needs attention</span><h3>Pending assignments</h3></div><span className="section-count">{pending.length}</span></div>{pending.length ? <div className="assignment-list assignment-list-wide">{pending.map((assignment) => <AssignmentCard key={assignment.id} assignment={assignment} />)}</div> : <EmptyState title="You’re all caught up" message="No pending assignments in your enrolled courses." action={<Link className="button button-primary" to="/courses">Explore more courses <ArrowRight size={15} /></Link>} />}</section><section className="section-block"><div className="section-heading"><div><span className="eyebrow">Learning history</span><h3>Submitted work</h3></div><span className="section-count">{completed.length}</span></div>{completed.length ? <div className="assignment-list assignment-list-wide">{completed.map((assignment) => <AssignmentCard key={assignment.id} assignment={assignment} />)}</div> : <EmptyState title="Your submission history is empty" message="Your completed work will show here." />}</section></>}</div>
}
