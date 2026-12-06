import { ArrowUpRight, BookOpen, Clock3, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProgressBar from './ProgressBar'

export default function CourseCard({ course, enrolled = false, compact = false, onEnroll, manage = false }) {
  return <article className={`course-card ${compact ? 'course-card-compact' : ''}`}>
    <div className="course-cover"><img src={course.image_url} alt="" /><span className="course-category">{course.category}</span><span className="course-level">{course.level}</span></div>
    <div className="course-card-body"><div className="course-card-heading"><div><h3>{course.title}</h3><p className="course-instructor">with {course.teacher?.name || 'Learnova faculty'}</p></div><Link to={`/courses/${course.id}`} className="course-arrow" aria-label={`Open ${course.title}`}><ArrowUpRight size={17} /></Link></div><p className="course-description">{course.description}</p><div className="course-meta"><span><BookOpen size={15} />{course.lesson_count || 0} lessons</span><span><Clock3 size={15} />{course.duration}</span><span><Users size={15} />{course.enrollment_count || 0}</span></div>{enrolled ? <><ProgressBar value={course.progress} label="Your progress" /><Link to={`/courses/${course.id}`} className="button button-secondary button-full"><span className="button-link">Continue learning <ArrowUpRight size={16} /></span></Link></> : manage ? <Link to={`/teacher/courses/${course.id}/edit`} className="button button-primary button-full"><span className="button-link">Manage course <ArrowUpRight size={16} /></span></Link> : onEnroll ? <button className="button button-primary button-full" onClick={() => onEnroll(course)}>Enroll now</button> : <Link to={`/courses/${course.id}`} className="button button-primary button-full"><span className="button-link">View course <ArrowUpRight size={16} /></span></Link>}</div>
  </article>
}
