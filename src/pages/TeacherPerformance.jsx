import { useEffect, useState } from 'react'
import { BarChart3, CheckCircle2, TrendingUp, Users } from 'lucide-react'
import ProgressBar from '../components/ProgressBar'
import EmptyState from '../components/EmptyState'
import StatCard from '../components/StatCard'
import { dashboardApi } from '../services/api'
import { getApiError } from '../hooks/useToast'

export default function TeacherPerformance() {
  const [performance, setPerformance] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  useEffect(() => { dashboardApi.performance().then(({ data }) => setPerformance(data.performance || [])).catch((err) => setError(getApiError(err))).finally(() => setLoading(false)) }, [])
  if (loading) return <div className="page-loader"><span className="spinner" /> Calculating course performance…</div>
  if (error) return <div className="error-panel"><h2>Performance unavailable</h2><p>{error}</p></div>
  const learners = performance.reduce((sum, item) => sum + item.students, 0); const avgCompletion = performance.length ? Math.round(performance.reduce((sum, item) => sum + item.completion, 0) / performance.length) : 0; const avgScore = performance.length ? Math.round(performance.reduce((sum, item) => sum + item.average_score, 0) / performance.length) : 0
  return <div className="page-stack"><section className="page-heading-row"><div><span className="eyebrow eyebrow-accent"><TrendingUp size={15} />See what’s working</span><h2>Performance</h2><p>Use learner momentum and feedback to strengthen your courses.</p></div></section><section className="stats-grid"><StatCard label="Learners reached" value={learners} helper="Across your teaching library" icon="users" tone="violet" /><StatCard label="Average completion" value={`${avgCompletion}%`} helper="Course progress" icon="completed" tone="mint" /><StatCard label="Average score" value={`${avgScore}%`} helper="Graded assessments" icon="score" tone="blue" /><StatCard label="Courses measured" value={performance.length} helper="With active learners" icon="courses" tone="amber" /></section><section className="panel performance-panel"><div className="panel-head"><div><span className="eyebrow">Course insights</span><h3>How learners are moving</h3></div><BarChart3 size={18} className="muted-icon" /></div>{performance.length ? <div className="performance-list">{performance.map((item) => <div className="performance-row" key={item.course_id}><div className="performance-title"><span className="course-mini-icon"><CheckCircle2 size={16} /></span><span><strong>{item.course_title}</strong><small><Users size={13} />{item.students} learners</small></span></div><div className="performance-metric"><span>Completion</span><ProgressBar value={item.completion} tone="mint" showValue={false} /><strong>{item.completion}%</strong></div><div className="performance-score"><span>Avg. score</span><strong>{item.average_score}%</strong></div></div>)}</div> : <EmptyState title="No course data yet" message="Performance insights will appear once learners join your courses." />}</section></div>
}
