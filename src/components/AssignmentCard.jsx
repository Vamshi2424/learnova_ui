import { ArrowUpRight, CalendarDays, CheckCircle2, Clock3, FileText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function AssignmentCard({ assignment, onSelect }) {
  const navigate = useNavigate()
  const submitted = Boolean(assignment.submission)
  const due = assignment.due_date ? new Date(assignment.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'No deadline'
  return <article className="assignment-card"><div className="assignment-icon"><FileText size={19} /></div><div className="assignment-info"><div className="assignment-title-row"><div><p className="eyebrow">{assignment.course_title}</p><h3>{assignment.title}</h3></div><span className={`status-pill ${submitted ? 'status-success' : 'status-warning'}`}>{submitted ? <><CheckCircle2 size={13} />Submitted</> : <><Clock3 size={13} />Pending</>}</span></div><div className="assignment-meta"><span><CalendarDays size={14} />Due {due}</span><span>{assignment.max_marks} marks</span></div></div><button className="icon-btn assignment-action" onClick={() => onSelect ? onSelect(assignment) : navigate(`/assignment/${assignment.id}`)} aria-label="Open assignment"><ArrowUpRight size={18} /></button></article>
}
