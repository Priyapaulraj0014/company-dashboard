import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchProjects, createProject,
  updateProject, deleteProject,
  setSelectedProject
} from '../features/projects/projectsSlice'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const statusColors = {
  planning:  { bg: '#e0e7ff', text: '#3730a3', label: 'Planning' },
  active:    { bg: '#d1fae5', text: '#065f46', label: 'Active' },
  on_hold:   { bg: '#fef3c7', text: '#92400e', label: 'On Hold' },
  completed: { bg: '#dcfce7', text: '#166534', label: 'Completed' },
  cancelled: { bg: '#fee2e2', text: '#991b1b', label: 'Cancelled' },
}

const priorityColors = {
  low:      { bg: '#f1f5f9', text: '#64748b', label: 'Low' },
  medium:   { bg: '#fef3c7', text: '#92400e', label: 'Medium' },
  high:     { bg: '#fee2e2', text: '#991b1b', label: 'High' },
  critical: { bg: '#fce7f3', text: '#9d174d', label: 'Critical' },
}

const emptyForm = {
  name: '', description: '', status: 'planning',
  priority: 'medium', start_date: '', due_date: '',
  color: '#4f6ef7',
}

const projectColors = [
  '#4f6ef7', '#10b981', '#f59e0b',
  '#8b5cf6', '#ef4444', '#0ea5e9',
  '#ec4899', '#14b8a6',
]

export default function Projects() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { list: projects, meta, isLoading } = useSelector((state) => state.projects)

  const [showModal, setShowModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedProject, setSelectedProjectLocal] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [filterStatus, setFilterStatus] = useState('')

  useEffect(() => {
    dispatch(fetchProjects({ status: filterStatus }))
  }, [filterStatus])

  const handleOpenAdd = () => {
    setSelectedProjectLocal(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  const handleOpenEdit = (project, e) => {
    e.stopPropagation()
    setSelectedProjectLocal(project)
    setForm({
      name: project.name,
      description: project.description || '',
      status: project.status,
      priority: project.priority,
      start_date: project.start_date || '',
      due_date: project.due_date || '',
      color: project.color,
    })
    setShowModal(true)
  }

  const handleOpenDelete = (project, e) => {
    e.stopPropagation()
    setSelectedProjectLocal(project)
    setShowDeleteModal(true)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      if (selectedProject) {
        await dispatch(updateProject({ id: selectedProject.id, formData: form })).unwrap()
        toast.success('Project updated!')
      } else {
        await dispatch(createProject(form)).unwrap()
        toast.success('Project created!')
      }
      setShowModal(false)
      dispatch(fetchProjects({ status: filterStatus }))
    } catch (error) {
      toast.error(error || 'Something went wrong')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    try {
      await dispatch(deleteProject(selectedProject.id)).unwrap()
      toast.success('Project deleted!')
      setShowDeleteModal(false)
    } catch {
      toast.error('Failed to delete project')
    }
  }

  const handleOpenKanban = (project) => {
    dispatch(setSelectedProject(project))
    navigate(`/tasks?project=${project.id}&name=${encodeURIComponent(project.name)}`)
  }

  return (
    <div>
      {/* Header */}
      <div className="page-header d-flex justify-content-between align-items-start">
        <div>
          <h1>Projects</h1>
          <p>{meta?.total || 0} projects total</p>
        </div>
        <button
          className="btn fw-semibold"
          style={{ background: '#4f6ef7', color: 'white', borderRadius: '10px' }}
          onClick={handleOpenAdd}
        >
          <i className="bi bi-plus-lg me-2"></i>New Project
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="d-flex gap-2 mb-4 flex-wrap">
        {['', 'active', 'planning', 'on_hold', 'completed', 'cancelled'].map((status) => (
          <button
            key={status}
            className={`btn btn-sm ${filterStatus === status ? 'btn-primary' : 'btn-outline-secondary'}`}
            style={{ borderRadius: '20px', fontSize: '12px' }}
            onClick={() => setFilterStatus(status)}
          >
            {status === '' ? 'All Projects' : statusColors[status]?.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="text-center py-5">
          <div className="spinner-border" style={{ color: '#4f6ef7' }}></div>
        </div>
      )}

      {/* Projects Grid */}
      {!isLoading && (
        <div className="row g-3">
          {projects.map((project) => (
            <div key={project.id} className="col-12 col-md-6 col-xl-4">
              <div
                className="dashboard-card h-100"
                style={{ cursor: 'pointer', transition: 'all 0.2s', borderTop: `3px solid ${project.color}` }}
                onClick={() => handleOpenKanban(project)}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                {/* Card Header */}
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div
                    style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: project.color + '20',
                      display: 'flex', alignItems: 'center',
                      justifyContent: 'center', color: project.color,
                      fontSize: 18, fontWeight: 700,
                    }}
                  >
                    {project.name.charAt(0)}
                  </div>
                  <div className="d-flex gap-1">
                    <button
                      className="btn btn-sm btn-light"
                      onClick={(e) => handleOpenEdit(project, e)}
                    >
                      <i className="bi bi-pencil" style={{ fontSize: 11 }}></i>
                    </button>
                    <button
                      className="btn btn-sm btn-light"
                      onClick={(e) => handleOpenDelete(project, e)}
                      style={{ color: '#ef4444' }}
                    >
                      <i className="bi bi-trash" style={{ fontSize: 11 }}></i>
                    </button>
                  </div>
                </div>

                {/* Project Name */}
                <h6 className="fw-bold mb-1">{project.name}</h6>
                <p className="text-muted mb-3" style={{ fontSize: '12px', lineHeight: 1.5 }}>
                  {project.description || 'No description'}
                </p>

                {/* Badges */}
                <div className="d-flex gap-2 mb-3 flex-wrap">
                  <span className="badge" style={{
                    background: statusColors[project.status]?.bg,
                    color: statusColors[project.status]?.text,
                    fontSize: '11px'
                  }}>
                    {statusColors[project.status]?.label}
                  </span>
                  <span className="badge" style={{
                    background: priorityColors[project.priority]?.bg,
                    color: priorityColors[project.priority]?.text,
                    fontSize: '11px'
                  }}>
                    {priorityColors[project.priority]?.label}
                  </span>
                </div>

                {/* Progress */}
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span style={{ fontSize: '12px', color: '#6c757d' }}>Progress</span>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: project.color }}>
                      {project.progress}%
                    </span>
                  </div>
                  <div className="progress-custom">
                    <div
                      className="progress-bar"
                      style={{
                        width: `${project.progress}%`,
                        background: project.color,
                        height: '6px',
                        borderRadius: '10px',
                      }}
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="d-flex justify-content-between align-items-center"
                  style={{ borderTop: '1px solid #f0f2f5', paddingTop: 12 }}>
                  <div style={{ fontSize: '12px', color: '#6c757d' }}>
                    <i className="bi bi-check2-square me-1"></i>
                    {project.completed_tasks_count || 0}/{project.tasks_count || 0} tasks
                  </div>
                  {project.due_date && (
                    <div style={{ fontSize: '11px', color: '#6c757d' }}>
                      <i className="bi bi-calendar3 me-1"></i>
                      {project.due_date}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && projects.length === 0 && (
        <div className="text-center py-5">
          <i className="bi bi-kanban" style={{ fontSize: 48, color: '#dee2e6' }}></i>
          <h5 className="mt-3 text-muted">No projects found</h5>
          <button
            className="btn mt-2"
            style={{ background: '#4f6ef7', color: 'white' }}
            onClick={handleOpenAdd}
          >
            <i className="bi bi-plus-lg me-2"></i>Create First Project
          </button>
        </div>
      )}

      {/* ADD/EDIT MODAL */}
      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content" style={{ borderRadius: 16 }}>
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold">
                  {selectedProject ? 'Edit Project' : 'New Project'}
                </h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Project Name *</label>
                      <input name="name" className="form-control" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Description</label>
                      <textarea name="description" className="form-control" rows={3} value={form.description} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Status</label>
                      <select name="status" className="form-select" value={form.status} onChange={handleChange}>
                        <option value="planning">Planning</option>
                        <option value="active">Active</option>
                        <option value="on_hold">On Hold</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Priority</label>
                      <select name="priority" className="form-select" value={form.priority} onChange={handleChange}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Start Date</label>
                      <input name="start_date" type="date" className="form-control" value={form.start_date} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Due Date</label>
                      <input name="due_date" type="date" className="form-control" value={form.due_date} onChange={handleChange} />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Project Color</label>
                      <div className="d-flex gap-2 flex-wrap">
                        {projectColors.map((color) => (
                          <div
                            key={color}
                            onClick={() => setForm({ ...form, color })}
                            style={{
                              width: 32, height: 32, borderRadius: '50%',
                              background: color, cursor: 'pointer',
                              border: form.color === color ? '3px solid #1a1f2e' : '3px solid transparent',
                              transition: 'all 0.15s',
                            }}
                          />
                        ))}
                      </div>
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
                        ? <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</>
                        : <><i className="bi bi-check-lg me-2"></i>{selectedProject ? 'Update' : 'Create Project'}</>
                      }
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {showDeleteModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{ borderRadius: 16 }}>
              <div className="modal-body text-center p-5">
                <div style={{ width: 64, height: 64, background: '#fee2e2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 28, color: '#ef4444' }}>
                  <i className="bi bi-trash"></i>
                </div>
                <h5 className="fw-bold mb-2">Delete Project?</h5>
                <p className="text-muted mb-4">
                  Are you sure you want to delete <strong>{selectedProject?.name}</strong>?
                  All tasks will be deleted too.
                </p>
                <div className="d-flex gap-2 justify-content-center">
                  <button className="btn btn-light px-4" onClick={() => setShowDeleteModal(false)}>Cancel</button>
                  <button
                    className="btn px-4 fw-semibold"
                    style={{ background: '#ef4444', color: 'white' }}
                    onClick={handleDelete}
                  >
                    <i className="bi bi-trash me-2"></i>Yes, Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}