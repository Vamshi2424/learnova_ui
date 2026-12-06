import { NavLink } from 'react-router-dom'
import { BarChart3, BookOpen, ClipboardCheck, FileText, GraduationCap, LayoutDashboard, LogOut, Settings, ShieldCheck, Sparkles, Users, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const items = {
  student: [
    { to: '/student/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/courses', label: 'Explore courses', icon: BookOpen },
    { to: '/student/assignments', label: 'Assignments', icon: ClipboardCheck },
    { to: '/student/results', label: 'Results & progress', icon: BarChart3 },
    { to: '/student/assistant', label: 'AI study assistant', icon: Sparkles },
  ],
  teacher: [
    { to: '/teacher/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/courses', label: 'My courses', icon: BookOpen },
    { to: '/teacher/submissions', label: 'Submissions', icon: ClipboardCheck },
    { to: '/teacher/performance', label: 'Performance', icon: BarChart3 },
    { to: '/assistant', label: 'AI assistant', icon: Sparkles },
  ],
  admin: [
    { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/admin/courses', label: 'Course approvals', icon: BookOpen },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/enrollments', label: 'Enrollments', icon: GraduationCap },
    { to: '/admin/announcements', label: 'Announcements', icon: FileText },
    { to: '/assistant', label: 'AI assistant', icon: Sparkles },
  ],
}

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth()
  const links = items[user?.role] || items.student
  const dashboard = user?.role === 'admin' ? '/admin/dashboard' : `/${user?.role || 'student'}/dashboard`
  const initials = user?.name?.split(' ').map((x) => x[0]).join('').slice(0, 2).toUpperCase()

  return <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
    <div className="sidebar-brand">
      <NavLink to={dashboard} className="brand-lockup" onClick={onClose}>
        <span className="brand-mark"><GraduationCap size={21} strokeWidth={2.5} /></span>
        <span><strong>Learnova</strong><small>Student workspace</small></span>
      </NavLink>
      <button className="icon-btn sidebar-close" onClick={onClose} aria-label="Close navigation"><X size={19} /></button>
    </div>
    <div className="sidebar-profile">
      <div className="avatar avatar-sm">{initials}</div>
      <div><strong>{user?.name}</strong><span>{user?.role}</span></div>
    </div>
    <nav className="sidebar-nav">
      <span className="nav-label">Workspace</span>
      {links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}><Icon size={18} /><span>{label}</span></NavLink>)}
      <span className="nav-label nav-label-spaced">Account</span>
      <NavLink to="/profile" onClick={onClose} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}><Settings size={18} /><span>Profile & settings</span></NavLink>
      <NavLink to="/notifications" onClick={onClose} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}><ShieldCheck size={18} /><span>Notifications</span></NavLink>
    </nav>
    <div className="sidebar-footer">
      <div className="sidebar-tip"><Sparkles size={17} /><div><strong>Keep your streak</strong><span>Small progress adds up.</span></div></div>
      <button className="nav-item logout-item" onClick={logout}><LogOut size={18} /><span>Log out</span></button>
    </div>
  </aside>
}
