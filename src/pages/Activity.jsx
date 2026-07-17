import { useState } from 'react'

const activities = [
  { id: 1, user: 'Admin User', initials: 'AU', color: '#4f6ef7', action: 'logged in', target: '', type: 'auth', time: '2 min ago', date: 'Today' },
  { id: 2, user: 'Admin User', initials: 'AU', color: '#4f6ef7', action: 'added employee', target: 'John Smith', type: 'employee', time: '15 min ago', date: 'Today' },
  { id: 3, user: 'Sarah Chen', initials: 'SC', color: '#10b981', action: 'completed task', target: 'API Auth Module', type: 'task', time: '1 hr ago', date: 'Today' },
  { id: 4, user: 'Marcus Lee', initials: 'ML', color: '#f59e0b', action: 'updated project', target: 'Platform Redesign', type: 'project', time: '2 hr ago', date: 'Today' },
  { id: 5, user: 'Admin User', initials: 'AU', color: '#4f6ef7', action: 'created project', target: 'Security Audit', type: 'project', time: '5 hr ago', date: 'Today' },
  { id: 6, user: 'Tom Kim', initials: 'TK', color: '#8b5cf6', action: 'deleted task', target: 'Old API endpoints', type: 'task', time: '1 day ago', date: 'Yesterday' },
  { id: 7, user: 'Emma Wilson', initials: 'EW', color: '#ef4444', action: 'updated employee', target: 'Priya Rao', type: 'employee', time: '1 day ago', date: 'Yesterday' },
  { id: 8, user: 'Admin User', initials: 'AU', color: '#4f6ef7', action: 'changed role', target: 'Marcus Lee → Manager', type: 'auth', time: '2 days ago', date: '2 days ago' },
  { id: 9, user: 'Sarah Chen', initials: 'SC', color: '#10b981', action: 'uploaded file', target: 'Q3 Budget Report.pdf', type: 'file', time: '2 days ago', date: '2 days ago' },
  { id: 10, user: 'David Johnson', initials: 'DJ', color: '#0ea5e9', action: 'created task', target: 'Sales Pipeline Review', type: 'task', time: '3 days ago', date: '3 days ago' },
]

const typeConfig = {
  auth:     { icon: 'bi-shield-check', color: '#4f6ef7', bg: '#e0e7ff' },
  employee: { icon: 'bi-person', color: '#10b981', bg: '#d1fae5' },
  project:  { icon: 'bi-kanban', color: '#f59e0b', bg: '#fef3c7' },
  task:     { icon: 'bi-check2-square', color: '#8b5cf6', bg: '#ede9fe' },
  file:     { icon: 'bi-file-earmark', color: '#0ea5e9', bg: '#e0f2fe' },
}

export default function Activity() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = activities.filter(a => {
    const matchType = filter === 'all' || a.type === filter
    const matchSearch = a.user.toLowerCase().includes(search.toLowerCase()) ||
                       a.action.toLowerCase().includes(search.toLowerCase()) ||
                       a.target.toLowerCase().includes(search.toLowerCase())
    return matchType && matchSearch
  })

  const grouped = filtered.reduce((acc, activity) => {
    if (!acc[activity.date]) acc[activity.date] = []
    acc[activity.date].push(activity)
    return acc
  }, {})

  return (
    <div>
      <div className="page-header">
        <h1>Activity Log</h1>
        <p>Complete audit trail of all system activities</p>
      </div>

      {/* Filters */}
      <div className="dashboard-card mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-5">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-search text-muted"></i>
              </span>
              <input
                className="form-control border-start-0"
                placeholder="Search by user or action..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-md-7">
            <div className="d-flex gap-2 flex-wrap">
              {['all', 'auth', 'employee', 'project', 'task', 'file'].map((type) => (
                <button
                  key={type}
                  className={`btn btn-sm ${filter === type ? 'btn-primary' : 'btn-outline-secondary'}`}
                  style={{ borderRadius: 20, fontSize: 11, textTransform: 'capitalize' }}
                  onClick={() => setFilter(type)}
                >
                  {type === 'all' ? 'All' : type}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="dashboard-card">
        {Object.entries(grouped).map(([date, items]) => (
          <div key={date} className="mb-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span style={{
                fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: '#6c757d',
                background: '#f8f9fa', padding: '3px 10px',
                borderRadius: 20, border: '1px solid #e9ecef'
              }}>
                {date}
              </span>
              <div style={{ flex: 1, height: 1, background: '#f0f2f5' }} />
            </div>

            {items.map((activity, index) => (
              <div
                key={activity.id}
                className="d-flex align-items-start gap-3 py-3"
                style={{ borderBottom: index < items.length - 1 ? '1px solid #f8f9fa' : 'none' }}
              >
                {/* Type Icon */}
                <div style={{
                  width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                  background: typeConfig[activity.type]?.bg,
                  color: typeConfig[activity.type]?.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 15,
                }}>
                  <i className={`bi ${typeConfig[activity.type]?.icon}`}></i>
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: '#1a1f2e' }}>
                    <div
                      className="avatar avatar-sm d-inline-flex align-items-center justify-content-center me-1"
                      style={{
                        background: activity.color,
                        width: 20, height: 20, fontSize: 8,
                        verticalAlign: 'middle',
                      }}
                    >
                      {activity.initials}
                    </div>
                    <strong>{activity.user}</strong>
                    <span className="text-muted"> {activity.action} </span>
                    {activity.target && (
                      <span style={{ color: typeConfig[activity.type]?.color, fontWeight: 500 }}>
                        "{activity.target}"
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 11, color: '#adb5bd', marginTop: 3 }}>
                    <i className="bi bi-clock me-1"></i>{activity.time}
                  </div>
                </div>

                {/* Badge */}
                <span style={{
                  fontSize: 10, fontWeight: 600, textTransform: 'capitalize',
                  background: typeConfig[activity.type]?.bg,
                  color: typeConfig[activity.type]?.color,
                  padding: '2px 8px', borderRadius: 20, flexShrink: 0,
                }}>
                  {activity.type}
                </span>
              </div>
            ))}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-clock-history" style={{ fontSize: 48, color: '#dee2e6' }}></i>
            <h5 className="mt-3 text-muted">No activities found</h5>
          </div>
        )}
      </div>
    </div>
  )
}