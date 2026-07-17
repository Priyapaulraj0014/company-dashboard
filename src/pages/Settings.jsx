import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

export default function Settings() {
  const { user } = useSelector((state) => state.auth)
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')
  const [activeTab, setActiveTab] = useState('profile')

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    location: '',
    bio: '',
  })

  const [passwordForm, setPasswordForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  })

  const [companyForm, setCompanyForm] = useState({
    company_name: 'CorpHQ',
    company_email: 'admin@company.com',
    company_phone: '+1-555-0100',
    company_address: 'New York, USA',
    company_website: 'www.corphq.com',
  })

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const handleThemeToggle = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
    toast.success(`${theme === 'light' ? 'Dark' : 'Light'} mode enabled!`)
  }

  const handleProfileSave = (e) => {
    e.preventDefault()
    toast.success('Profile updated successfully!')
  }

  const handlePasswordSave = (e) => {
    e.preventDefault()
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      toast.error('Passwords do not match!')
      return
    }
    toast.success('Password updated successfully!')
    setPasswordForm({ current_password: '', new_password: '', confirm_password: '' })
  }

  const handleCompanySave = (e) => {
    e.preventDefault()
    toast.success('Company settings saved!')
  }

  const tabs = [
    { id: 'profile', icon: 'bi-person', label: 'Profile' },
    { id: 'password', icon: 'bi-lock', label: 'Password' },
    { id: 'company', icon: 'bi-building', label: 'Company' },
    { id: 'appearance', icon: 'bi-palette', label: 'Appearance' },
    { id: 'notifications', icon: 'bi-bell', label: 'Notifications' },
  ]

  return (
    <div>
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your account and company preferences</p>
      </div>

      <div className="row g-4">
        {/* Sidebar Tabs */}
        <div className="col-12 col-md-3">
          <div className="dashboard-card p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className="btn w-100 text-start mb-1"
                style={{
                  padding: '10px 14px',
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  background: activeTab === tab.id ? '#eef1fe' : 'transparent',
                  color: activeTab === tab.id ? '#4f6ef7' : '#495057',
                }}
                onClick={() => setActiveTab(tab.id)}
              >
                <i className={`bi ${tab.icon} me-2`}></i>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="col-12 col-md-9">

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="dashboard-card">
              <h5 className="fw-bold mb-4">Profile Settings</h5>

              {/* Avatar */}
              <div className="d-flex align-items-center gap-4 mb-4 pb-4" style={{ borderBottom: '1px solid #f0f2f5' }}>
                <div className="avatar avatar-lg" style={{ background: '#4f6ef7', width: 72, height: 72, fontSize: 28 }}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h6 className="fw-bold mb-1">{user?.name}</h6>
                  <p className="text-muted mb-2" style={{ fontSize: 13 }}>{user?.email}</p>
                  <button className="btn btn-sm btn-outline-primary">
                    <i className="bi bi-camera me-1"></i>Change Photo
                  </button>
                </div>
              </div>

              <form onSubmit={handleProfileSave}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Full Name</label>
                    <input
                      className="form-control"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Phone</label>
                    <input
                      className="form-control"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      placeholder="+1-555-0000"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Location</label>
                    <input
                      className="form-control"
                      value={profileForm.location}
                      onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                      placeholder="City, Country"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Bio</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <button type="submit" className="btn fw-semibold" style={{ background: '#4f6ef7', color: 'white' }}>
                    <i className="bi bi-check-lg me-2"></i>Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Password Tab */}
          {activeTab === 'password' && (
            <div className="dashboard-card">
              <h5 className="fw-bold mb-4">Change Password</h5>
              <form onSubmit={handlePasswordSave}>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Current Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={passwordForm.current_password}
                      onChange={(e) => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>New Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={passwordForm.new_password}
                      onChange={(e) => setPasswordForm({ ...passwordForm, new_password: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Confirm Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={passwordForm.confirm_password}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirm_password: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <button type="submit" className="btn fw-semibold" style={{ background: '#4f6ef7', color: 'white' }}>
                    <i className="bi bi-lock me-2"></i>Update Password
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Company Tab */}
          {activeTab === 'company' && (
            <div className="dashboard-card">
              <h5 className="fw-bold mb-4">Company Settings</h5>
              <form onSubmit={handleCompanySave}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Company Name</label>
                    <input className="form-control" value={companyForm.company_name} onChange={(e) => setCompanyForm({ ...companyForm, company_name: e.target.value })} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Company Email</label>
                    <input type="email" className="form-control" value={companyForm.company_email} onChange={(e) => setCompanyForm({ ...companyForm, company_email: e.target.value })} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Phone</label>
                    <input className="form-control" value={companyForm.company_phone} onChange={(e) => setCompanyForm({ ...companyForm, company_phone: e.target.value })} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Website</label>
                    <input className="form-control" value={companyForm.company_website} onChange={(e) => setCompanyForm({ ...companyForm, company_website: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Address</label>
                    <input className="form-control" value={companyForm.company_address} onChange={(e) => setCompanyForm({ ...companyForm, company_address: e.target.value })} />
                  </div>
                </div>
                <div className="mt-4">
                  <button type="submit" className="btn fw-semibold" style={{ background: '#4f6ef7', color: 'white' }}>
                    <i className="bi bi-check-lg me-2"></i>Save Company Settings
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Appearance Tab */}
          {activeTab === 'appearance' && (
            <div className="dashboard-card">
              <h5 className="fw-bold mb-4">Appearance</h5>

              {/* Theme Toggle */}
              <div className="d-flex align-items-center justify-content-between p-3 rounded-3 mb-3" style={{ background: '#f8f9fa', border: '1px solid #e9ecef' }}>
                <div>
                  <div className="fw-semibold" style={{ fontSize: 14 }}>
                    <i className={`bi bi-${theme === 'dark' ? 'moon-fill' : 'sun-fill'} me-2`} style={{ color: theme === 'dark' ? '#8b5cf6' : '#f59e0b' }}></i>
                    {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                  </div>
                  <div className="text-muted" style={{ fontSize: 12 }}>
                    {theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                  </div>
                </div>
                <div
                  onClick={handleThemeToggle}
                  style={{
                    width: 48, height: 26, borderRadius: 13,
                    background: theme === 'dark' ? '#4f6ef7' : '#dee2e6',
                    cursor: 'pointer', position: 'relative',
                    transition: 'background 0.3s',
                  }}
                >
                  <div style={{
                    width: 20, height: 20, borderRadius: '50%',
                    background: 'white', position: 'absolute',
                    top: 3, transition: 'left 0.3s',
                    left: theme === 'dark' ? 25 : 3,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  }} />
                </div>
              </div>

              {/* Color Themes */}
              <div className="mt-4">
                <p className="fw-semibold mb-3" style={{ fontSize: 13 }}>Accent Color</p>
                <div className="d-flex gap-3 flex-wrap">
                  {['#4f6ef7', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#0ea5e9'].map((color) => (
                    <div
                      key={color}
                      style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: color, cursor: 'pointer',
                        border: '3px solid transparent',
                        transition: 'all 0.15s',
                      }}
                      onMouseEnter={e => e.target.style.transform = 'scale(1.2)'}
                      onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                      onClick={() => toast.success('Accent color updated!')}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="dashboard-card">
              <h5 className="fw-bold mb-4">Notification Preferences</h5>
              <div className="d-flex flex-column gap-3">
                {[
                  { label: 'Email Notifications', desc: 'Receive notifications via email', icon: 'bi-envelope' },
                  { label: 'Task Assignments', desc: 'When a task is assigned to you', icon: 'bi-check2-square' },
                  { label: 'Project Updates', desc: 'When project status changes', icon: 'bi-kanban' },
                  { label: 'New Employees', desc: 'When new employees are added', icon: 'bi-person-plus' },
                  { label: 'System Alerts', desc: 'Important system notifications', icon: 'bi-exclamation-triangle' },
                  { label: 'Weekly Reports', desc: 'Receive weekly summary reports', icon: 'bi-bar-chart' },
                ].map((item, index) => (
                  <div
                    key={item.label}
                    className="d-flex align-items-center justify-content-between p-3 rounded-3"
                    style={{ background: '#f8f9fa', border: '1px solid #e9ecef' }}
                  >
                    <div className="d-flex align-items-center gap-3">
                      <div style={{
                        width: 36, height: 36, borderRadius: 8,
                        background: '#e0e7ff', color: '#4f6ef7',
                        display: 'flex', alignItems: 'center',
                        justifyContent: 'center', fontSize: 16,
                      }}>
                        <i className={`bi ${item.icon}`}></i>
                      </div>
                      <div>
                        <div className="fw-semibold" style={{ fontSize: 13 }}>{item.label}</div>
                        <div className="text-muted" style={{ fontSize: 11 }}>{item.desc}</div>
                      </div>
                    </div>
                    <div
                      style={{
                        width: 44, height: 24, borderRadius: 12,
                        background: index % 2 === 0 ? '#4f6ef7' : '#dee2e6',
                        cursor: 'pointer', position: 'relative',
                        transition: 'background 0.3s',
                      }}
                      onClick={(e) => {
                        const el = e.currentTarget
                        const isOn = el.style.background === 'rgb(79, 110, 247)'
                        el.style.background = isOn ? '#dee2e6' : '#4f6ef7'
                        el.querySelector('div').style.left = isOn ? '2px' : '22px'
                        toast.success(`${item.label} ${isOn ? 'disabled' : 'enabled'}!`)
                      }}
                    >
                      <div style={{
                        width: 18, height: 18, borderRadius: '50%',
                        background: 'white', position: 'absolute',
                        top: 3, left: index % 2 === 0 ? 22 : 2,
                        transition: 'left 0.3s',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                      }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <button className="btn fw-semibold" style={{ background: '#4f6ef7', color: 'white' }}
                  onClick={() => toast.success('Notification settings saved!')}>
                  <i className="bi bi-check-lg me-2"></i>Save Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}