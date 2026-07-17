import { NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../features/auth/authSlice'
import toast from 'react-hot-toast'

const navItems = [
  { section: 'Main' },
  { path: '/dashboard', icon: 'bi-grid-1x2-fill', label: 'Dashboard' },
  { path: '/employees', icon: 'bi-people-fill', label: 'Employees' },
  { path: '/projects', icon: 'bi-kanban-fill', label: 'Projects' },
  { path: '/tasks', icon: 'bi-check2-square', label: 'Tasks' },
  { path: '/calendar', icon: 'bi-calendar3', label: 'Calendar' },
  { section: 'Reports' },
  { path: '/analytics', icon: 'bi-bar-chart-fill', label: 'Analytics' },
  { path: '/activity', icon: 'bi-clock-history', label: 'Activity Log' },
  { section: 'System' },
  { path: '/notifications', icon: 'bi-bell-fill', label: 'Notifications', badge: 3 },
  { path: '/files', icon: 'bi-folder-fill', label: 'File Manager' },
  { path: '/settings', icon: 'bi-gear-fill', label: 'Settings' },
]

export default function Sidebar({ onClose }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap()
    } catch {
      localStorage.removeItem('auth_token')
    } finally {
      navigate('/login', { replace: true })
      toast.success('Logged out!')
    }
  }

  const handleNavClick = () => {
    if (onClose) onClose()
  }

  return (
    <>
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-icon">C</div>
        <span className="brand-name">CorpHQ</span>
        <button
          className="btn btn-sm ms-auto d-lg-none"
          style={{ color: 'rgba(255,255,255,0.5)', padding: '2px 6px' }}
          onClick={onClose}
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav" style={{ paddingBottom: '80px' }}>
        {navItems.map((item, index) => {
          if (item.section) {
            return (
              <div key={index} className="nav-section-title">
                {item.section}
              </div>
            )
          }
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <i className={`bi ${item.icon}`}></i>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span
                  className="badge rounded-pill"
                  style={{ background: '#ef4444', fontSize: '10px' }}
                >
                  {item.badge}
                </span>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* User Footer */}
      <div className="sidebar-footer">
        <div className="avatar avatar-sm" style={{ background: '#4f6ef7' }}>
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: '13px', fontWeight: 600, color: '#fff',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
          }}>
            {user?.name || 'User'}
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>
            {user?.roles?.[0]?.name || 'Member'}
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="btn btn-sm"
          style={{ color: 'rgba(255,255,255,0.5)', padding: '4px 8px' }}
          title="Logout"
        >
          <i className="bi bi-box-arrow-right"></i>
        </button>
      </div>
    </>
  )
}