import { ArrowUpRight, BookOpen, CheckCircle2, Clock3, GraduationCap, Percent, Users } from 'lucide-react'

const iconMap = { courses: BookOpen, completed: CheckCircle2, pending: Clock3, score: Percent, attendance: GraduationCap, users: Users }
const colorMap = { violet: 'stat-violet', mint: 'stat-mint', amber: 'stat-amber', blue: 'stat-blue' }

export default function StatCard({ label, value, helper, trend, icon = 'courses', tone = 'violet' }) {
  const Icon = iconMap[icon] || BookOpen
  return <article className={`stat-card ${colorMap[tone] || colorMap.violet}`}><div className="stat-card-top"><span className="stat-icon"><Icon size={19} /></span>{trend && <span className="trend"><ArrowUpRight size={14} />{trend}</span>}</div><div className="stat-value">{value}</div><div className="stat-label">{label}</div>{helper && <div className="stat-helper">{helper}</div>}</article>
}
