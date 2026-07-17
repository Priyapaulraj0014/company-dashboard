import { useSelector } from 'react-redux'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts'

const activityData = [
  { month: 'Jan', tasks: 65, completed: 45 },
  { month: 'Feb', tasks: 89, completed: 72 },
  { month: 'Mar', tasks: 75, completed: 58 },
  { month: 'Apr', tasks: 110, completed: 95 },
  { month: 'May', tasks: 92, completed: 78 },
  { month: 'Jun', tasks: 125, completed: 108 },
  { month: 'Jul', tasks: 98, completed: 85 },
  { month: 'Aug', tasks: 140, completed: 120 },
  { month: 'Sep', tasks: 115, completed: 98 },
  { month: 'Oct', tasks: 155, completed: 132 },
]

const projectData = [
  { name: 'Platform Redesign', progress: 78, color: '#4f6ef7' },
  { name: 'Mobile App v2', progress: 62, color: '#10b981' },
  { name: 'API Integration', progress: 45, color: '#f59e0b' },
  { name: 'Data Pipeline', progress: 91, color: '#8b5cf6' },
  { name: 'Security Audit', progress: 30, color: '#ef4444' },
]

const recentActivity = [
  { icon: 'bi-check-circle-fill', color: '#10b981', bg: '#d1fae5', text: 'Sarah Chen completed task "API Auth Module"', time: '2 min ago' },
  { icon: 'bi-person-plus-fill', color: '#4f6ef7', bg: '#e0e7ff', text: 'Marcus Lee joined project "Platform Redesign"', time: '18 min ago' },
  { icon: 'bi-file-earmark-fill', color: '#f59e0b', bg: '#fef3c7', text: 'Q3 Budget Report uploaded to Files', time: '1 hr ago' },
  { icon: 'bi-star-fill', color: '#8b5cf6', bg: '#ede9fe', text: 'Mobile App v2 milestone reached — 60%', time: '3 hr ago' },
  { icon: 'bi-exclamation-circle-fill', color: '#ef4444', bg: '#fee2e2', text: 'Security Audit deadline approaching', time: '5 hr ago' },
]

const teamMembers = [
  { name: 'Sarah Chen', role: 'Engineering', status: 'online', color: '#4f6ef7' },
  { name: 'Marcus Lee', role: 'Design', status: 'online', color: '#10b981' },
  { name: 'Priya Rao', role: 'Product', status: 'away', color: '#f59e0b' },
  { name: 'Tom Kim', role: 'DevOps', status: 'online', color: '#8b5cf6' },
  { name: 'Alice Brown', role: 'Marketing', status: 'offline', color: '#6c757d' },
]

const statusColor = { online: '#10b981', away: '#f59e0b', offline: '#dee2e6' }

export default function Dashboard() {
  const { user } = useSelector((state) => state.auth)

  const stats = [
    { label: 'Total Employees', value: '248', change: '+12', changeType: 'up', icon: 'bi-people-fill', bg: '#e0e7ff', color: '#4f6ef7' },
    { label: 'Active Projects', value: '34', change: '+3', changeType: 'up', icon: 'bi-kanban-fill', bg: '#d1fae5', color: '#10b981' },
    { label: 'Tasks Completed', value: '1,204', change: '+8%', changeType: 'up', icon: 'bi-check2-all', bg: '#ede9fe', color: '#8b5cf6' },
    { label: 'Pending Reviews', value: '18', change: '+4', changeType: 'down', icon: 'bi-hourglass-split', bg: '#fef3c7', color: '#f59e0b' },
  ]

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <h1>Good morning, {user?.name?.split(' ')[0]} 👋</h1>
        <p>Here's what's happening across your company today.</p>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        {stats.map((stat) => (
          <div key={stat.label} className="col-12 col-sm-6 col-xl-3">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: stat.bg, color: stat.color }}>
                <i className={`bi ${stat.icon}`}></i>
              </div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className={`stat-change ${stat.changeType === 'up' ? 'text-success' : 'text-danger'}`}>
                <i className={`bi bi-arrow-${stat.changeType} me-1`}></i>
                {stat.change} this month
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="row g-3 mb-4">
        {/* Area Chart */}
        <div className="col-12 col-xl-8">
          <div className="dashboard-card">
            <div className="card-header-custom">
              <span className="card-title-custom">Monthly Activity Overview</span>
              <div className="d-flex gap-3" style={{ fontSize: '12px' }}>
                <span><span style={{ display: 'inline-block', width: 10, height: 10, background: '#4f6ef7', borderRadius: 2, marginRight: 4 }}></span>Tasks</span>
                <span><span style={{ display: 'inline-block', width: 10, height: 10, background: '#10b981', borderRadius: 2, marginRight: 4 }}></span>Completed</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f6ef7" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#4f6ef7" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f5" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6c757d' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#6c757d' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e9ecef', fontSize: 12 }} />
                <Area type="monotone" dataKey="tasks" stroke="#4f6ef7" strokeWidth={2} fill="url(#colorTasks)" />
                <Area type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2} fill="url(#colorCompleted)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Progress */}
        <div className="col-12 col-xl-4">
          <div className="dashboard-card h-100">
            <div className="card-header-custom">
              <span className="card-title-custom">Project Progress</span>
              <span style={{ fontSize: '12px', color: '#6c757d' }}>This month</span>
            </div>
            <div className="d-flex flex-column gap-3">
              {projectData.map((project) => (
                <div key={project.name}>
                  <div className="d-flex justify-content-between mb-1">
                    <span style={{ fontSize: '13px', fontWeight: 500, color: 'inherit' }}>{project.name}</span>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: project.color }}>{project.progress}%</span>
                  </div>
                  <div className="progress-custom">
                    <div
                      className="progress-bar"
                      style={{
                        width: `${project.progress}%`,
                        background: project.color,
                        height: '6px',
                        borderRadius: '10px',
                        transition: 'width 0.5s ease'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="row g-3">
        {/* Recent Activity */}
        <div className="col-12 col-xl-8">
          <div className="dashboard-card">
            <div className="card-header-custom">
              <span className="card-title-custom">Recent Activity</span>
              <a href="/activity" style={{ fontSize: '12px', color: '#4f6ef7', textDecoration: 'none' }}>View all</a>
            </div>
            <div>
              {recentActivity.map((item, index) => (
                <div
                  key={index}
                  className="d-flex align-items-start gap-3 py-2"
                  style={{ borderBottom: index < recentActivity.length - 1 ? '1px solid var(--border-color, #f0f2f5)' : 'none' }}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: item.bg, color: item.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, fontSize: 14
                  }}>
                    <i className={`bi ${item.icon}`}></i>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', color: 'inherit' }}>{item.text}</div>
                    <div style={{ fontSize: '11px', color: '#8b949e', marginTop: 2 }}>{item.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Online */}
        <div className="col-12 col-xl-4">
          <div className="dashboard-card">
            <div className="card-header-custom">
              <span className="card-title-custom">Team Online</span>
              <span className="badge" style={{ background: '#d1fae5', color: '#065f46', fontSize: '11px' }}>
                3 online
              </span>
            </div>
            <div className="d-flex flex-column gap-1">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="d-flex align-items-center gap-3 p-2 rounded-3"
                  style={{ cursor: 'pointer', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f8f9fa'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div className="avatar avatar-sm" style={{ background: member.color }}>
                    {member.name.charAt(0)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: 500, color: 'inherit' }}>{member.name}</div>
                    <div style={{ fontSize: '11px', color: '#8b949e' }}>{member.role}</div>
                  </div>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: statusColor[member.status]
                  }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}