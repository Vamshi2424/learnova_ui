import { useState } from 'react'
import { Bell, Menu, Moon, Search, Sun } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

export default function Navbar({ onMenu, title = 'Good morning' }) {
  const { user } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const handleSearch = (event) => {
    event.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/courses?search=${encodeURIComponent(trimmed)}` : '/courses')
  }

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-btn menu-toggle" onClick={onMenu} aria-label="Open navigation">
          <Menu size={22} />
        </button>
        <div>
          <p className="eyebrow">{title}</p>
          <h1>
            {user?.name?.split(' ')[0] || 'Learner'} <span className="wave">✦</span>
          </h1>
        </div>
      </div>
      <div className="topbar-actions">
        <form className="topbar-search" onSubmit={handleSearch}>
          <Search size={17} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search courses..."
            aria-label="Search courses"
          />
        </form>
        <button
          type="button"
          className="icon-btn notification-btn"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <Link to="/notifications" className="icon-btn notification-btn" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot" />
        </Link>
        <Link to="/profile" className="avatar avatar-sm avatar-link">
          {user?.name
            ?.split(' ')
            .map((x) => x[0])
            .join('')
            .slice(0, 2)
            .toUpperCase()}
        </Link>
      </div>
    </header>
  )
}
