import { useState } from 'react'
import toast from 'react-hot-toast'

const allNotifications = [
  { id: 1, type: 'task', icon: 'bi-check2-square', color: '#4f6ef7', bg: '#e0e7ff', title: 'Task Assigned', message: 'You have been assigned "API Auth Module" in Platform Redesign', time: '2 min ago', read: false },
  { id: 2, type: 'employee', icon: 'bi-person-plus', color: '#10b981', bg: '#d1fae5', title: 'New Employee', message: 'John Smith joined the Engineering department', time: '1 hr ago', read: false },
  { id: 3, type: 'project', icon: 'bi-kanban', color: '#f59e0b', bg: '#fef3c7', title: 'Project Update', message: 'Platform Redesign progress updated to 78%', time: '3 hr ago', read: false },
  { id: 4, type: 'system', icon: 'bi-exclamation-triangle', color: '#ef4444', bg: '#fee2e2', title: 'System Alert', message: 'Security Audit deadline is approaching in 5 days', time: '5 hr ago', read: true },
  { id: 5, type: 'task', icon: 'bi-check-circle', color: '#8b5cf6', bg: '#ede9fe', title: 'Task Completed', message: 'Sarah Chen completed "Database migrations & seeders"', time: '1 day ago', read: true },
  { id: 6, type: 'project', icon: 'bi-star', color: '#0ea5e9', bg: '#e0f2fe', title: 'Milestone Reached', message: 'Mobile App v2 reached 60% completion milestone', time: '2 days ago', read: true },
  { id: 7, type: 'employee', icon: 'bi-calendar-check', color: '#10b981', bg: '#d1fae5', title: 'Leave Request', message: 'Priya Rao submitted a leave request for next week', time: '2 days ago', read: true },
  { id: 8, type: 'system', icon: 'bi-file-earmark', color: '#6c757d', bg: '#f8f9fa', title: 'Report Ready', message: 'Q3 Analytics Report is ready for download', time: '3 days ago', read: true },
]

export default function Notifications() {
  const [notifications, setNotifications] = useState(allNotifications)
  const [filter, setFilter] = useState('all')

  const unreadCount = notifications.filter(n => !n.read).length

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read
    if (filter === 'read') return n.read
    return true
  })

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
    toast.success('All notifications marked as read!')
  }

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id))
    toast.success('Notification removed!')
  }

  return (
    <div>
      <div className="page-header d-flex justify-content-between align-items-start">
        <div>
          <h1>Notifications</h1>
          <p>{unreadCount} unread notifications</p>
        </div>
        {unreadCount > 0 && (
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={markAllRead}
          >
            <i className="bi bi-check-all me-1"></i>Mark all as read
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="d-flex gap-2 mb-4">
        {['all', 'unread', 'read'].map((f) => (
          <button
            key={f}
            className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline-secondary'}`}
            style={{ borderRadius: 20, fontSize: 12, textTransform: 'capitalize' }}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? `All (${notifications.length})` :
             f === 'unread' ? `Unread (${unreadCount})` :
             `Read (${notifications.length - unreadCount})`}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="dashboard-card p-0">
        {filtered.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-bell-slash" style={{ fontSize: 48, color: '#dee2e6' }}></i>
            <h5 className="mt-3 text-muted">No notifications</h5>
          </div>
        ) : (
          filtered.map((notif, index) => (
            <div
              key={notif.id}
              className="d-flex align-items-start gap-3 p-4"
              style={{
                borderBottom: index < filtered.length - 1 ? '1px solid #f0f2f5' : 'none',
                 background: 'transparent',
                cursor: 'pointer',
                transition: 'background 0.15s',
              }}
              onClick={() => markAsRead(notif.id)}
              onMouseEnter={e => e.currentTarget.style.background = '#f8f9fa'}
              onMouseLeave={e => e.currentTarget.style.background = notif.read ? 'transparent' : '#fafbff'}
            >
              {/* Icon */}
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: notif.bg, color: notif.color,
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: 20,
                flexShrink: 0,
              }}>
                <i className={`bi ${notif.icon}`}></i>
              </div>

              {/* Content */}
              <div style={{ flex: 1 }}>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'inherit' }}>{notif.title}</span>
                  {!notif.read && (
                    <span style={{
                      width: 7, height: 7, borderRadius: '50%',
                      background: '#4f6ef7', display: 'inline-block'
                    }} />
                  )}
                </div>
                <p style={{ fontSize: 13, color: '#8b949e', marginBottom: 4 }}>{notif.message}</p>
                <span style={{ fontSize: 11, color: '#6e7681' }}>
                  <i className="bi bi-clock me-1"></i>{notif.time}
                </span>
              </div>

              {/* Actions */}
              <button
                className="btn btn-sm btn-light"
                style={{ color: '#ef4444', flexShrink: 0 }}
                onClick={(e) => { e.stopPropagation(); deleteNotification(notif.id) }}
                title="Remove"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}