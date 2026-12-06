import { useEffect, useState } from 'react'
import { BookOpen, Filter, Search, SlidersHorizontal, Sparkles } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import CourseCard from '../components/CourseCard'
import EmptyState from '../components/EmptyState'
import { courseApi } from '../services/api'
import { getApiError, useToast } from '../hooks/useToast'

export default function Courses() {
  const [searchParams] = useSearchParams()
  const [courses, setCourses] = useState([])
  const [search, setSearch] = useState(() => searchParams.get('search') || '')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { toast, notify, clearToast } = useToast()

  useEffect(() => {
    const paramSearch = searchParams.get('search') || ''
    if (paramSearch) setSearch(paramSearch)
  }, [searchParams])
  const load = () => { setLoading(true); courseApi.list({ search, category, level }).then(({ data }) => setCourses(data.courses || [])).catch((err) => setError(getApiError(err))).finally(() => setLoading(false)) }
  useEffect(() => { const timer = window.setTimeout(load, 200); return () => window.clearTimeout(timer) }, [search, category, level])
  const enroll = async (course) => { try { await courseApi.enroll(course.id); notify(`You’re enrolled in ${course.title}`); load() } catch (err) { notify(getApiError(err), 'error') } }
  const categories = [...new Set(courses.map((course) => course.category))]
  return <div className="page-stack courses-page"><section className="page-heading-row"><div><span className="eyebrow eyebrow-accent"><Sparkles size={15} />Build your learning path</span><h2>Explore courses</h2><p>Find a focused path, learn at your pace, and keep your progress visible.</p></div><div className="catalog-stat"><span><BookOpen size={18} /></span><div><strong>{courses.length}</strong><small>courses available</small></div></div></section><section className="catalog-toolbar"><label className="catalog-search"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search courses, skills, or topics" /></label><div className="filter-row"><label className="select-wrap"><Filter size={15} /><select value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label className="select-wrap"><SlidersHorizontal size={15} /><select value={level} onChange={(event) => setLevel(event.target.value)}><option>All</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label></div></section>{toast && <div className={`inline-toast ${toast.type}`}><span>{toast.message}</span><button onClick={clearToast}>×</button></div>}{loading ? <div className="loading-grid">{[1, 2, 3].map((item) => <div className="skeleton-card" key={item} />)}</div> : error ? <div className="error-panel"><h3>Could not load the catalog</h3><p>{error}</p><button className="button button-primary" onClick={load}>Try again</button></div> : courses.length ? <div className="course-grid">{courses.map((course) => <CourseCard key={course.id} course={course} onEnroll={enroll} />)}</div> : <EmptyState title="No courses match that search" message="Try another skill or broaden your filters." />}</div>
}
