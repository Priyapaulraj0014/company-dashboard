import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams, useNavigate } from 'react-router-dom'
import {
  fetchTasks, createTask,
  updateTaskStatus, deleteTask
} from '../features/projects/projectsSlice'
import toast from 'react-hot-toast'

const columns = [
  { id: 'todo',        label: 'To Do',      color: '#6c757d', bg: '#f8f9fa' },
  { id: 'in_progress', label: 'In Progress', color: '#4f6ef7', bg: '#eef1fe' },
  { id: 'review',      label: 'Review',      color: '#f59e0b', bg: '#fef3c7' },
  { id: 'done',        label: 'Done',        color: '#10b981', bg: '#d1fae5' },
]

const priorityConfig = {
  low:      { color: '#10b981', bg: '#d1fae5', label: 'Low' },
  medium:   { color: '#f59e0b', bg: '#fef3c7', label: 'Medium' },
  high:     { color: '#ef4444', bg: '#fee2e2', label: 'High' },
  critical: { color: '#8b5cf6', bg: '#ede9fe', label: 'Critical' },
}

const emptyTaskForm = {
  title: '', description: '',
  priority: 'medium', due_date: '', status: 'todo',
}

export default function Tasks() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const projectId = searchParams.get('project')
  const projectName = searchParams.get('name') || 'Project'

  const { tasks, tasksLoading } = useSelector((state) => state.projects)

  const [showModal, setShowModal] = useState(false)
  const [taskForm, setTaskForm] = useState(emptyTaskForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [draggedTask, setDraggedTask] = useState(null)

  useEffect(() => {
    if (projectId) {
      dispatch(fetchTasks({ project_id: projectId }))
    }
  }, [projectId])

  const getTasksByStatus = (status) =>
    tasks.filter((t) => t.status === status)

  const handleAddTask = (status) => {
    setTaskForm({ ...emptyTaskForm, status })
    setShowModal(true)
  }

  const handleSubmitTask = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await dispatch(createTask({
        ...taskForm,
        project_id: parseInt(projectId),
      })).unwrap()
      toast.success('Task created!')
      setShowModal(false)
    } catch (error) {
      toast.error(error || 'Failed to create task')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteTask = async (taskId, e) => {
    e.stopPropagation()
    try {
      await dispatch(deleteTask(taskId)).unwrap()
      toast.success('Task deleted!')
    } catch {
      toast.error('Failed to delete task')
    }
  }

  // Drag & Drop handlers
  const handleDragStart = (task) => setDraggedTask(task)

  const handleDragOver = (e) => e.preventDefault()

  const handleDrop = async (e, newStatus) => {
    e.preventDefault()
    if (draggedTask && draggedTask.status !== newStatus) {
      try {
        await dispatch(updateTaskStatus({ id: draggedTask.id, status: newStatus })).unwrap()
        toast.success(`Moved to ${columns.find(c => c.id === newStatus)?.label}`)
      } catch {
        toast.error('Failed to update task')
      }
    }
    setDraggedTask(null)
  }

  if (!projectId) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-kanban" style={{ fontSize: 48, color: '#dee2e6' }}></i>
        <h5 className="mt-3 text-muted">No project selected</h5>
        <button
          className="btn mt-2"
          style={{ background: '#4f6ef7', color: 'white' }}
          onClick={() => navigate('/projects')}
        >
          <i className="bi bi-arrow-left me-2"></i>Go to Projects
        </button>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="page-header d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3">
          <button
            className="btn btn-light btn-sm"
            onClick={() => navigate('/projects')}
          >
            <i className="bi bi-arrow-left"></i>
          </button>
          <div>
            <h1 className="mb-0">{decodeURIComponent(projectName)}</h1>
            <p className="mb-0">Kanban Board — {tasks.length} tasks total</p>
          </div>
        </div>
        <button
          className="btn fw-semibold"
          style={{ background: '#4f6ef7', color: 'white', borderRadius: '10px' }}
          onClick={() => handleAddTask('todo')}
        >
          <i className="bi bi-plus-lg me-2"></i>Add Task
        </button>
      </div>

      {/* Loading */}
      {tasksLoading && (
        <div className="text-center py-5">
          <div className="spinner-border" style={{ color: '#4f6ef7' }}></div>
        </div>
      )}

      {/* Kanban Board */}
      {!tasksLoading && (
        <div className="row g-3" style={{ minHeight: '60vh' }}>
          {columns.map((column) => {
            const columnTasks = getTasksByStatus(column.id)
            return (
              <div key={column.id} className="col-12 col-md-6 col-xl-3">
                <div
                  style={{
                    background: column.bg,
                    borderRadius: 12,
                    padding: 12,
                    minHeight: 400,
                    border: `1px solid ${column.color}30`,
                  }}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, column.id)}
                >
                  {/* Column Header */}
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center gap-2">
                      <div style={{
                        width: 10, height: 10,
                        borderRadius: '50%',
                        background: column.color
                      }} />
                      <span style={{ fontWeight: 600, fontSize: 13, color: '#1a1f2e' }}>
                        {column.label}
                      </span>
                      <span style={{
                        background: column.color + '20',
                        color: column.color,
                        borderRadius: 20,
                        padding: '1px 8px',
                        fontSize: 11,
                        fontWeight: 600,
                      }}>
                        {columnTasks.length}
                      </span>
                    </div>
                    <button
                      className="btn btn-sm"
                      style={{ color: column.color, padding: '2px 6px' }}
                      onClick={() => handleAddTask(column.id)}
                      title="Add task"
                    >
                      <i className="bi bi-plus-lg"></i>
                    </button>
                  </div>

                  {/* Task Cards */}
                  <div className="d-flex flex-column gap-2">
                    {columnTasks.map((task) => (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={() => handleDragStart(task)}
                        style={{
                          background: '#fff',
                          borderRadius: 10,
                          padding: 12,
                          border: '1px solid #e9ecef',
                          cursor: 'grab',
                          transition: 'all 0.15s',
                          opacity: draggedTask?.id === task.id ? 0.5 : 1,
                        }}
                        onMouseEnter={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)'}
                        onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                      >
                        {/* Task Title */}
                        <p style={{ fontSize: 13, fontWeight: 500, marginBottom: 8, color: '#1a1f2e', lineHeight: 1.4 }}>
                          {task.title}
                        </p>

                        {/* Task Meta */}
                        <div className="d-flex align-items-center justify-content-between">
                          <span style={{
                            fontSize: 10, fontWeight: 600,
                            background: priorityConfig[task.priority]?.bg,
                            color: priorityConfig[task.priority]?.color,
                            padding: '2px 8px', borderRadius: 20,
                          }}>
                            {priorityConfig[task.priority]?.label}
                          </span>
                          <div className="d-flex align-items-center gap-1">
                            {task.due_date && (
                              <span style={{ fontSize: 10, color: '#6c757d' }}>
                                <i className="bi bi-calendar3 me-1"></i>
                                {task.due_date}
                              </span>
                            )}
                            <button
                              className="btn btn-sm"
                              style={{ padding: '1px 4px', color: '#ef4444', fontSize: 11 }}
                              onClick={(e) => handleDeleteTask(task.id, e)}
                              title="Delete task"
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Empty column state */}
                    {columnTasks.length === 0 && (
                      <div
                        style={{
                          border: '2px dashed ' + column.color + '40',
                          borderRadius: 10,
                          padding: 20,
                          textAlign: 'center',
                          color: column.color + '80',
                          fontSize: 12,
                          cursor: 'pointer',
                        }}
                        onClick={() => handleAddTask(column.id)}
                      >
                        <i className="bi bi-plus-circle me-1"></i>
                        Add a task
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* ADD TASK MODAL */}
      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{ borderRadius: 16 }}>
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold">Add New Task</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmitTask}>
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Task Title *</label>
                      <input
                        className="form-control"
                        value={taskForm.title}
                        onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                        placeholder="What needs to be done?"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Description</label>
                      <textarea
                        className="form-control"
                        rows={3}
                        value={taskForm.description}
                        onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                        placeholder="Add more details..."
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Priority</label>
                      <select
                        className="form-select"
                        value={taskForm.priority}
                        onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Status</label>
                      <select
                        className="form-select"
                        value={taskForm.status}
                        onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value })}
                      >
                        <option value="todo">To Do</option>
                        <option value="in_progress">In Progress</option>
                        <option value="review">Review</option>
                        <option value="done">Done</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Due Date</label>
                      <input
                        type="date"
                        className="form-control"
                        value={taskForm.due_date}
                        onChange={(e) => setTaskForm({ ...taskForm, due_date: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="d-flex justify-content-end gap-2 mt-4">
                    <button type="button" className="btn btn-light" onClick={() => setShowModal(false)}>Cancel</button>
                    <button
                      type="submit"
                      className="btn fw-semibold"
                      style={{ background: '#4f6ef7', color: 'white' }}
                      disabled={isSubmitting}
                    >
                      {isSubmitting
                        ? <><span className="spinner-border spinner-border-sm me-2"></span>Creating...</>
                        : <><i className="bi bi-plus-lg me-2"></i>Add Task</>
                      }
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}