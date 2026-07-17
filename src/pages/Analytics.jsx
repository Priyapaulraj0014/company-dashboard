import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts'

const monthlyData = [
  { month: 'Jan', employees: 220, projects: 28, tasks: 142 },
  { month: 'Feb', employees: 225, projects: 30, tasks: 189 },
  { month: 'Mar', employees: 230, projects: 29, tasks: 131 },
  { month: 'Apr', employees: 235, projects: 32, tasks: 226 },
  { month: 'May', employees: 238, projects: 31, tasks: 177 },
  { month: 'Jun', employees: 240, projects: 33, tasks: 215 },
  { month: 'Jul', employees: 242, projects: 34, tasks: 163 },
  { month: 'Aug', employees: 245, projects: 35, tasks: 239 },
  { month: 'Sep', employees: 246, projects: 33, tasks: 201 },
  { month: 'Oct', employees: 248, projects: 34, tasks: 252 },
]

const departmentData = [
  { name: 'Engineering', value: 64, color: '#4f6ef7' },
  { name: 'Sales', value: 41, color: '#10b981' },
  { name: 'Finance', value: 28, color: '#f59e0b' },
  { name: 'Design', value: 22, color: '#8b5cf6' },
  { name: 'HR', value: 15, color: '#ef4444' },
  { name: 'Others', value: 78, color: '#0ea5e9' },
]

const taskStatusData = [
  { name: 'Done', value: 45, color: '#10b981' },
  { name: 'In Progress', value: 25, color: '#4f6ef7' },
  { name: 'Review', value: 15, color: '#f59e0b' },
  { name: 'To Do', value: 15, color: '#6c757d' },
]

const projectStatusData = [
  { status: 'Active', count: 34 },
  { status: 'Planning', count: 12 },
  { status: 'Completed', count: 87 },
  { status: 'On Hold', count: 8 },
  { status: 'Cancelled', count: 5 },
]

const stats = [
  { label: 'Total Revenue', value: '$2.4M', change: '+18%', icon: 'bi-currency-dollar', bg: '#e0e7ff', color: '#4f6ef7' },
  { label: 'Productivity', value: '87%', change: '+4pts', icon: 'bi-lightning-fill', bg: '#d1fae5', color: '#10b981' },
  { label: 'Retention Rate', value: '94%', change: '-1%', icon: 'bi-people-fill', bg: '#fef3c7', color: '#f59e0b' },
  { label: 'Open Positions', value: '12', change: '+3', icon: 'bi-briefcase-fill', bg: '#ede9fe', color: '#8b5cf6' },
]

export default function Analytics() {
  return (
    <div>
      <div className="page-header">
        <h1>Analytics</h1>
        <p>Company performance overview — {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        {stats.map((stat) => (
          <div key={stat.label} className="col-6 col-xl-3">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: stat.bg, color: stat.color }}>
                <i className={`bi ${stat.icon}`}></i>
              </div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-change text-success">
                <i className="bi bi-arrow-up me-1"></i>{stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Growth Chart */}
      <div className="row g-3 mb-4">
        <div className="col-12">
          <div className="dashboard-card">
            <div className="card-header-custom">
              <span className="card-title-custom">Company Growth Overview</span>
              <span style={{ fontSize: 12, color: '#6c757d' }}>Last 10 months</span>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="empGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f6ef7" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#4f6ef7" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="taskGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f5" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6c757d' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#6c757d' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e9ecef', fontSize: 12 }} />
                <Legend />
                <Area type="monotone" dataKey="employees" stroke="#4f6ef7" strokeWidth={2} fill="url(#empGrad)" name="Employees" />
                <Area type="monotone" dataKey="tasks" stroke="#10b981" strokeWidth={2} fill="url(#taskGrad)" name="Tasks" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="row g-3 mb-4">
        {/* Department Pie */}
        <div className="col-12 col-xl-4">
          <div className="dashboard-card h-100">
            <div className="card-header-custom">
              <span className="card-title-custom">Team Distribution</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={departmentData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value">
                  {departmentData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} employees`]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="d-flex flex-column gap-2 mt-2">
              {departmentData.map((dept) => (
                <div key={dept.name} className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: dept.color }} />
                    <div style={{ fontSize: 12, color: 'inherit' }}>{dept.name}</div>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'inherit' }}>{dept.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Task Status Pie */}
        <div className="col-12 col-xl-4">
          <div className="dashboard-card h-100">
            <div className="card-header-custom">
              <span className="card-title-custom">Task Status</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={taskStatusData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value">
                  {taskStatusData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="d-flex flex-column gap-2 mt-2">
              {taskStatusData.map((item) => (
                <div key={item.name} className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.color }} />
                    <span style={{ fontSize: 11, color: 'inherit' }}>{item.name}</span>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: 'inherit' }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project Status Bar */}
        <div className="col-12 col-xl-4">
          <div className="dashboard-card h-100">
            <div className="card-header-custom">
              <span className="card-title-custom">Project Status</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={projectStatusData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f5" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#6c757d' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="status" tick={{ fontSize: 11, fill: '#6c757d' }} axisLine={false} tickLine={false} width={70} />
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="count" fill="#4f6ef7" radius={[0, 4, 4, 0]} name="Projects" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}