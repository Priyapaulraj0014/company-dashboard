import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../../features/auth/authSlice'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'

export default function Topbar({ onMenuClick }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    toast.success(`${newTheme === 'dark' ? '🌙 Dark' : '☀️ Light'} mode enabled!`)
  }

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap()
    } catch (error) {
      localStorage.removeItem('auth_token')
    } finally {
      navigate('/login', { replace: true })
      toast.success('Logged out successfully!')
    }
  }

  return (
    <div className="topbar">
      {/* Mobile menu button */}
      <button
        className="btn btn-light btn-sm d-lg-none"
        onClick={onMenuClick}
      >
        <i className="bi bi-list" style={{ fontSize: 18 }}></i>
      </button>

      {/* Search */}
      <div className="search-box d-none d-md-block">
        <div className="input-group">
          <span className="input-group-text border-end-0">
            <i className="bi bi-search text-muted"></i>
          </span>
          <input
            type="text"
            className="form-control border-start-0"
            placeholder="Search..."
          />
        </div>
      </div>

      <div className="ms-auto d-flex align-items-center gap-2">
        {/* Theme Toggle */}
        <button
          className="btn btn-light btn-sm"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
        >
          <i className={`bi bi-${theme === 'dark' ? 'sun-fill' : 'moon-fill'}`}
            style={{ color: theme === 'dark' ? '#f59e0b' : '#4f6ef7' }}
          ></i>
        </button>

        {/* Notifications */}
        <button className="btn btn-light btn-sm position-relative">
          <i className="bi bi-bell"></i>
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            style={{ fontSize: '9px' }}
          >3</span>
        </button>

        {/* User */}
        <div className="d-flex align-items-center gap-2">
          <div className="avatar" style={{ background: '#4f6ef7' }}>
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <span
            className="d-none d-md-block"
            style={{ fontSize: '13px', fontWeight: 600 }}
          >
            {user?.name || 'User'}
          </span>
        </div>

        {/* Logout */}
        <button
          className="btn btn-outline-danger btn-sm"
          onClick={handleLogout}
        >
          <i className="bi bi-box-arrow-right me-1 d-none d-md-inline"></i>
          <span className="d-none d-md-inline">Logout</span>
          <i className="bi bi-box-arrow-right d-md-none"></i>
        </button>
      </div>
    </div>
  )
}