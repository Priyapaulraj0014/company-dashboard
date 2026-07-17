import { useState } from 'react'
import toast from 'react-hot-toast'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December']

const events = [
  { date: '2026-07-05', title: 'Team Standup', color: '#4f6ef7', time: '9:00 AM' },
  { date: '2026-07-10', title: 'Project Review', color: '#10b981', time: '2:00 PM' },
  { date: '2026-07-15', title: 'Client Meeting', color: '#f59e0b', time: '11:00 AM' },
  { date: '2026-07-15', title: 'Sprint Planning', color: '#8b5cf6', time: '3:00 PM' },
  { date: '2026-07-17', title: 'Product Demo', color: '#ef4444', time: '10:00 AM' },
  { date: '2026-07-20', title: 'Design Review', color: '#0ea5e9', time: '2:00 PM' },
  { date: '2026-07-25', title: 'Team Lunch', color: '#0ea5e9', time: '1:00 PM' },
  { date: '2026-07-28', title: 'Security Audit', color: '#ef4444', time: '9:00 AM' },
]

export default function Calendar() {
  const today = new Date()
  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  )
  const [selectedDay, setSelectedDay] = useState(today.getDate())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
    setSelectedDay(null)
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
    setSelectedDay(null)
  }

  const getEventsForDay = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return events.filter(e => e.date === dateStr)
  }

  const isToday = (day) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear()

  const isSelected = (day) => day === selectedDay

  const upcomingEvents = events
    .filter(e => new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5)

  // Build calendar grid — exactly 6 rows x 7 cols = 42 cells
  const totalCells = 42
  const cells = []
  for (let i = 0; i < totalCells; i++) {
    const dayNum = i - firstDay + 1
    if (dayNum < 1 || dayNum > daysInMonth) {
      cells.push(null) // empty cell
    } else {
      cells.push(dayNum)
    }
  }

  return (
    <div>
      <div className="page-header">
        <h1>Calendar</h1>
        <p>Schedule and manage your events</p>
      </div>

      <div className="row g-4">
        {/* Calendar Grid */}
        <div className="col-12 col-xl-8">
          <div className="dashboard-card">
            {/* Header */}
            <div className="d-flex align-items-center justify-content-between mb-4">
              <button
                className="btn btn-light btn-sm"
                onClick={prevMonth}
                style={{ width: 32, height: 32, padding: 0 }}
              >
                <i className="bi bi-chevron-left"></i>
              </button>
              <h5 className="fw-bold mb-0">
                {MONTHS[month]} {year}
              </h5>
              <button
                className="btn btn-light btn-sm"
                onClick={nextMonth}
                style={{ width: 32, height: 32, padding: 0 }}
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>

            {/* Day Headers */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                marginBottom: 8,
              }}
            >
              {DAYS.map(day => (
                <div
                  key={day}
                  style={{
                    textAlign: 'center',
                    fontSize: 11,
                    fontWeight: 600,
                    color: '#6c757d',
                    padding: '4px 0',
                  }}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Cells */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: 4,
              }}
            >
              {cells.map((day, index) => {
                if (day === null) {
                  return <div key={`empty-${index}`} style={{ height: 52 }} />
                }

                const dayEvents = getEventsForDay(day)
                const todayCell = isToday(day)
                const selectedCell = isSelected(day)

                return (
                  <div
                    key={`day-${day}`}
                    onClick={() => setSelectedDay(day)}
                    style={{
                      height: 52,
                      borderRadius: 10,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'flex-start',
                      paddingTop: 6,
                      cursor: 'pointer',
                      background: todayCell
                        ? '#4f6ef7'
                        : selectedCell
                        ? '#eef1fe'
                        : 'transparent',
                      border: selectedCell && !todayCell
                        ? '1.5px solid #4f6ef7'
                        : '1.5px solid transparent',
                      transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => {
                      if (!todayCell && !selectedCell) {
                        e.currentTarget.style.background = 'rgba(79,110,247,0.08)'
                      }
                    }}
                    onMouseLeave={e => {
                      if (!todayCell && !selectedCell) {
                        e.currentTarget.style.background = 'transparent'
                      }
                    }}
                  >
                    {/* Day Number */}
                    <span style={{
                      fontSize: 13,
                      fontWeight: todayCell ? 700 : 500,
                      color: todayCell
                        ? 'white'
                        : selectedCell
                        ? '#4f6ef7'
                        : 'inherit',
                      lineHeight: 1,
                    }}>
                      {day}
                    </span>

                    {/* Event Dots */}
                    <div style={{
                      display: 'flex',
                      gap: 2,
                      marginTop: 4,
                      flexWrap: 'wrap',
                      justifyContent: 'center',
                    }}>
                      {dayEvents.slice(0, 3).map((event, idx) => (
                        <div
                          key={idx}
                          style={{
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            background: todayCell ? 'white' : event.color,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Selected Day Events */}
            {selectedDay && getEventsForDay(selectedDay).length > 0 && (
              <div style={{
                marginTop: 20,
                paddingTop: 16,
                borderTop: '1px solid #e9ecef',
              }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: '#6c757d', marginBottom: 10 }}>
                  EVENTS ON {MONTHS[month].toUpperCase()} {selectedDay}
                </p>
                <div className="d-flex flex-column gap-2">
                  {getEventsForDay(selectedDay).map((event, idx) => (
                    <div
                      key={idx}
                      className="d-flex align-items-center gap-3 p-2 rounded-3"
                      style={{ background: event.color + '15' }}
                    >
                      <div style={{
                        width: 4, height: 36,
                        background: event.color,
                        borderRadius: 4, flexShrink: 0,
                      }} />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{event.title}</div>
                        <div style={{ fontSize: 11, color: '#6c757d' }}>
                          <i className="bi bi-clock me-1"></i>{event.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Events Sidebar */}
        <div className="col-12 col-xl-4">
          <div className="dashboard-card">
            <div className="card-header-custom mb-3">
              <span className="card-title-custom">Upcoming Events</span>
              <button
                className="btn btn-sm fw-semibold"
                style={{
                  background: '#4f6ef7', color: 'white',
                  borderRadius: 8, fontSize: 12, padding: '4px 12px',
                }}
                onClick={() => toast.success('Add event coming soon!')}
              >
                <i className="bi bi-plus me-1"></i>Add
              </button>
            </div>

            {upcomingEvents.length === 0 ? (
              <div className="text-center py-4">
                <i className="bi bi-calendar-x" style={{ fontSize: 32, color: '#dee2e6' }}></i>
                <p className="mt-2 text-muted" style={{ fontSize: 13 }}>No upcoming events</p>
              </div>
            ) : (
              <div className="d-flex flex-column gap-3">
                {upcomingEvents.map((event, index) => {
                  const eventDate = new Date(event.date)
                  return (
                    <div
                      key={index}
                      className="d-flex gap-3 align-items-start p-2 rounded-3"
                      style={{
                        cursor: 'pointer',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(79,110,247,0.06)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      {/* Date Box */}
                      <div style={{
                        flexShrink: 0,
                        width: 44,
                        textAlign: 'center',
                        background: event.color + '15',
                        borderRadius: 10,
                        padding: '6px 0',
                        border: `1.5px solid ${event.color}30`,
                      }}>
                        <div style={{
                          fontSize: 18,
                          fontWeight: 700,
                          color: event.color,
                          lineHeight: 1,
                        }}>
                          {eventDate.getDate()}
                        </div>
                        <div style={{
                          fontSize: 9,
                          color: event.color,
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          marginTop: 2,
                        }}>
                          {MONTHS[eventDate.getMonth()].slice(0, 3)}
                        </div>
                      </div>

                      {/* Event Info */}
                      <div style={{ flex: 1 }}>
                        <div style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: 'inherit',
                          marginBottom: 3,
                        }}>
                          {event.title}
                        </div>
                        <div style={{ fontSize: 11, color: '#6c757d' }}>
                          <i className="bi bi-clock me-1"></i>{event.time}
                        </div>
                      </div>

                      {/* Color Bar */}
                      <div style={{
                        width: 4,
                        alignSelf: 'stretch',
                        background: event.color,
                        borderRadius: 4,
                        flexShrink: 0,
                      }} />
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Mini Stats */}
          <div className="dashboard-card mt-3">
            <div className="card-title-custom mb-3">This Month</div>
            <div className="d-flex flex-column gap-2">
              <div className="d-flex justify-content-between align-items-center">
                <span style={{ fontSize: 13, color: '#6c757d' }}>
                  <i className="bi bi-calendar-event me-2" style={{ color: '#4f6ef7' }}></i>
                  Total Events
                </span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{events.length}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <span style={{ fontSize: 13, color: '#6c757d' }}>
                  <i className="bi bi-calendar-check me-2" style={{ color: '#10b981' }}></i>
                  Upcoming
                </span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{upcomingEvents.length}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <span style={{ fontSize: 13, color: '#6c757d' }}>
                  <i className="bi bi-people me-2" style={{ color: '#f59e0b' }}></i>
                  Team Events
                </span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}