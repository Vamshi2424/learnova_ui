import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  GraduationCap,
  Layers,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { courseApi } from '../services/api'

const highlights = [
  {
    icon: Bot,
    tone: 'violet',
    title: 'Gemini AI Study Copilot',
    text: 'Ask questions grounded in your course syllabus, get step-by-step explanations, and generate interactive practice quizzes on demand.',
  },
  {
    icon: BookOpen,
    tone: 'mint',
    title: 'Structured Course Paths',
    text: 'Follow video lessons, downloadable study resources, and clear progress tracking from orientation to capstone.',
  },
  {
    icon: CheckCircle2,
    tone: 'amber',
    title: 'Quizzes & Graded Assignments',
    text: 'Test your recall with timed check-ins, instant automatic scoring, and detailed instructor feedback.',
  },
  {
    icon: Users,
    tone: 'blue',
    title: 'Unified Role Workspaces',
    text: 'Dedicated tools for students, teachers, and administrators—each tailored to focus on what matters next.',
  },
]

export default function Landing() {
  const { user } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const [courses, setCourses] = useState([])
  const [loadingCourses, setLoadingCourses] = useState(true)

  useEffect(() => {
    courseApi
      .list()
      .then(({ data }) => setCourses((data.courses || []).slice(0, 3)))
      .catch(() => setCourses([]))
      .finally(() => setLoadingCourses(false))
  }, [])

  const dashboardPath = user ? (user.role === 'admin' ? '/admin/dashboard' : `/${user.role}/dashboard`) : '/login'

  return (
    <div className="landing-page">
      <header className="landing-nav">
        <div className="landing-container landing-nav-inner">
          <Link to="/" className="brand-lockup">
            <span className="brand-mark">
              <GraduationCap size={21} strokeWidth={2.5} />
            </span>
            <span>
              <strong>Learnova</strong>
              <small>AI-powered LMS</small>
            </span>
          </Link>

          <nav className="landing-links">
            <a href="#features">Features</a>
            <a href="#courses">Courses</a>
            <a href="#roles">Workspaces</a>
          </nav>

          <div className="landing-nav-actions">
            <button
              type="button"
              className="icon-btn theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {user ? (
              <Link to={dashboardPath} className="button button-primary">
                Open dashboard <ArrowRight size={15} />
              </Link>
            ) : (
              <>
                <Link to="/login" className="button button-secondary">
                  Sign in
                </Link>
                <Link to="/register" className="button button-primary">
                  Get started <ArrowRight size={15} />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-orb landing-orb-1" />
          <div className="landing-orb landing-orb-2" />
          <div className="landing-container landing-hero-grid">
            <div className="landing-hero-copy">
              <span className="hero-pill">
                <Sparkles size={14} /> Powered by Google Gemini AI
              </span>
              <h1>
                A calmer, smarter way to <em>master every course.</em>
              </h1>
              <p>
                Learnova brings together structured video lessons, quizzes, assignments, and an integrated Gemini AI
                study copilot—helping students stay consistent and instructors teach with clarity.
              </p>
              <div className="landing-cta-row">
                <Link to={user ? dashboardPath : '/register'} className="button button-primary button-large">
                  {user ? 'Go to your workspace' : 'Start learning free'} <ArrowRight size={17} />
                </Link>
                <Link to={user ? '/courses' : '/login'} className="button button-secondary button-large">
                  {user ? 'Browse catalog' : 'Sign in with demo account'}
                </Link>
              </div>
              <div className="landing-metrics">
                <div>
                  <strong>Gemini LLM</strong>
                  <span>Live AI tutor & quizzes</span>
                </div>
                <div>
                  <strong>3 Roles</strong>
                  <span>Student, Teacher, Admin</span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>Real-time progress sync</span>
                </div>
              </div>
            </div>

            <div className="landing-preview-card">
              <div className="preview-window-head">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="preview-model-chip">
                  <Sparkles size={12} /> Gemini AI Tutor
                </span>
              </div>
              <div className="preview-chat-demo">
                <div className="preview-bubble user">
                  Explain React component composition like I&apos;m building my first dashboard.
                </div>
                <div className="preview-bubble ai">
                  <strong>Learnova AI</strong>
                  <p>
                    Think of components like Lego bricks: keep a reusable <code>CourseCard</code> small, pass data in
                    via props, and compose pages from focused pieces.
                  </p>
                  <div className="preview-chips">
                    <span>Show an example</span>
                    <span>Quiz me (3 Qs)</span>
                  </div>
                </div>
              </div>
              <div className="preview-progress-strip">
                <div>
                  <small>Weekly momentum</small>
                  <strong>84% goal completed</strong>
                </div>
                <span className="status-pill status-success">
                  <TrendingUp size={13} /> +12% this week
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="landing-section">
          <div className="landing-container">
            <div className="landing-section-head">
              <span className="eyebrow eyebrow-accent">
                <Layers size={14} /> Built for focused learning
              </span>
              <h2>Everything you need in one cohesive workspace</h2>
              <p>Designed to remove clutter so learners spend energy on understanding, practice, and progress.</p>
            </div>
            <div className="landing-feature-grid">
              {highlights.map(({ icon: Icon, tone, title, text }) => (
                <article key={title} className="panel landing-feature-card">
                  <span className={`manager-icon ${tone}`}>
                    <Icon size={20} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="courses" className="landing-section landing-section-alt">
          <div className="landing-container">
            <div className="landing-section-row">
              <div>
                <span className="eyebrow eyebrow-accent">
                  <BookOpen size={14} /> Course catalog
                </span>
                <h2>Featured courses ready to explore</h2>
              </div>
              <Link to={user ? '/courses' : '/login'} className="text-link">
                {user ? 'View all courses' : 'Sign in to enroll'} <ArrowRight size={15} />
              </Link>
            </div>

            {loadingCourses ? (
              <div className="loading-grid">
                {[1, 2, 3].map((item) => (
                  <div className="skeleton-card" key={item} />
                ))}
              </div>
            ) : courses.length ? (
              <div className="course-grid">
                {courses.map((course) => (
                  <article key={course.id} className="course-card">
                    <div className="course-cover">
                      <img src={course.image_url} alt={course.title} />
                      <span className="course-category">{course.category}</span>
                      <span className="course-level">{course.level}</span>
                    </div>
                    <div className="course-card-body">
                      <h3>{course.title}</h3>
                      <p className="course-instructor">with {course.teacher?.name || 'Learnova faculty'}</p>
                      <p className="course-description">{course.description}</p>
                      <div className="course-meta">
                        <span>
                          <BookOpen size={14} /> {course.lesson_count || 0} lessons
                        </span>
                        <span>
                          <Users size={14} /> {course.enrollment_count || 0} learners
                        </span>
                      </div>
                      <Link to={user ? `/courses/${course.id}` : '/login'} className="button button-primary button-full">
                        {user ? 'Open course' : 'Sign in to start'} <ArrowRight size={15} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="panel landing-empty-courses">
                <p>Sign in or create a teacher account to publish your first course into the catalog.</p>
                <Link to="/register" className="button button-primary">
                  Create account
                </Link>
              </div>
            )}
          </div>
        </section>

        <section id="roles" className="landing-section">
          <div className="landing-container">
            <div className="landing-section-head">
              <span className="eyebrow eyebrow-accent">
                <ShieldCheck size={14} /> Role-based experience
              </span>
              <h2>Tailored for every person in the classroom</h2>
            </div>
            <div className="landing-roles-grid">
              <article className="panel landing-role-card">
                <span className="role-badge role-student">Student</span>
                <h3>Learn & practice with AI</h3>
                <p>Track lesson progress, take quizzes, submit assignments, and ask Gemini AI when you get stuck.</p>
              </article>
              <article className="panel landing-role-card">
                <span className="role-badge role-teacher">Teacher</span>
                <h3>Author & grade effortlessly</h3>
                <p>Create courses, upload lessons and study resources, build quizzes, and review learner performance.</p>
              </article>
              <article className="panel landing-role-card">
                <span className="role-badge role-admin">Admin</span>
                <h3>Govern & announce at scale</h3>
                <p>Approve courses, manage user access, monitor enrollments, and broadcast campus-wide announcements.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="landing-cta-banner">
          <div className="landing-container landing-cta-inner">
            <div>
              <span className="eyebrow eyebrow-light">
                <Award size={14} /> Ready when you are
              </span>
              <h2>Bring AI-assisted clarity to your learning today.</h2>
            </div>
            <div className="landing-cta-row">
              <Link to={user ? dashboardPath : '/register'} className="button button-primary button-large">
                {user ? 'Open dashboard' : 'Create free account'} <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
