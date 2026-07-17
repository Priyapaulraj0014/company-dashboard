import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee
} from '../features/employees/employeesSlice'
import toast from 'react-hot-toast'

const departments = ['Engineering', 'Design', 'Product', 'Marketing', 'HR', 'Finance', 'Sales', 'Analytics']
const avatarColors = ['#4f6ef7', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#0ea5e9', '#ec4899', '#14b8a6']

const emptyForm = {
  first_name: '', last_name: '', email: '', phone: '',
  department: '', position: '', hire_date: '', salary: '',
  status: 'active', bio: '', location: '',
}

export default function Employees() {
  const dispatch = useDispatch()
  const { list: employees, meta, isLoading } = useSelector((state) => state.employees)

  const [search, setSearch] = useState('')
  const [filterDept, setFilterDept] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [viewMode, setViewMode] = useState('grid')

  useEffect(() => {
    dispatch(fetchEmployees({ search, department: filterDept, status: filterStatus }))
  }, [search, filterDept, filterStatus])

  const handleOpenAdd = () => {
    setSelectedEmployee(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  const handleOpenEdit = (employee) => {
    setSelectedEmployee(employee)
    setForm({
      first_name: employee.first_name,
      last_name: employee.last_name,
      email: employee.email,
      phone: employee.phone || '',
      department: employee.department,
      position: employee.position,
      hire_date: employee.hire_date,
      salary: employee.salary || '',
      status: employee.status,
      bio: employee.bio || '',
      location: employee.location || '',
    })
    setShowModal(true)
  }

  const handleOpenDelete = (employee) => {
    setSelectedEmployee(employee)
    setShowDeleteModal(true)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      if (selectedEmployee) {
        await dispatch(updateEmployee({ id: selectedEmployee.id, formData: form })).unwrap()
        toast.success('Employee updated successfully!')
      } else {
        await dispatch(createEmployee(form)).unwrap()
        toast.success('Employee added successfully!')
      }
      setShowModal(false)
      dispatch(fetchEmployees({ search, department: filterDept, status: filterStatus }))
    } catch (error) {
      toast.error(error || 'Something went wrong')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    try {
      await dispatch(deleteEmployee(selectedEmployee.id)).unwrap()
      toast.success('Employee deleted successfully!')
      setShowDeleteModal(false)
    } catch (error) {
      toast.error('Failed to delete employee')
    }
  }

  const getAvatarColor = (name) => {
    const index = name?.charCodeAt(0) % avatarColors.length
    return avatarColors[index] || '#4f6ef7'
  }

  const getStatusBadge = (status) => {
    const map = {
      active: { label: 'Active', class: 'badge-active' },
      inactive: { label: 'Inactive', class: 'badge-inactive' },
      on_leave: { label: 'On Leave', class: 'badge-on-leave' },
    }
    return map[status] || map.active
  }

  return (
    <div>
      {/* Page Header */}
      <div className="page-header d-flex justify-content-between align-items-start">
        <div>
          <h1>Employee Directory</h1>
          <p>{meta?.total || 0} employees across all departments</p>
        </div>
        <button
          className="btn fw-semibold"
          style={{ background: '#4f6ef7', color: 'white', borderRadius: '10px' }}
          onClick={handleOpenAdd}
        >
          <i className="bi bi-plus-lg me-2"></i>Add Employee
        </button>
      </div>

      {/* Filters */}
      <div className="dashboard-card mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-search text-muted"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Search by name, email, position..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <select
              className="form-select"
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
            >
              <option value="">All Departments</option>
              {departments.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <select
              className="form-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="on_leave">On Leave</option>
            </select>
          </div>
          <div className="col-12 col-md-2 d-flex gap-2 justify-content-md-end">
            <button
              className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setViewMode('grid')}
              title="Grid view"
            >
              <i className="bi bi-grid-3x3-gap"></i>
            </button>
            <button
              className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setViewMode('list')}
              title="List view"
            >
              <i className="bi bi-list-ul"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="text-center py-5">
          <div className="spinner-border" style={{ color: '#4f6ef7' }}></div>
          <p className="mt-2 text-muted">Loading employees...</p>
        </div>
      )}

      {/* Grid View */}
      {!isLoading && viewMode === 'grid' && (
        <div className="row g-3">
          {employees.map((emp) => (
            <div key={emp.id} className="col-12 col-sm-6 col-xl-3">
              <div className="dashboard-card text-center h-100" style={{ position: 'relative' }}>
                {/* Actions */}
                <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 4 }}>
                  <button
                    className="btn btn-sm btn-light"
                    onClick={() => handleOpenEdit(emp)}
                    title="Edit"
                  >
                    <i className="bi bi-pencil" style={{ fontSize: 12 }}></i>
                  </button>
                  <button
                    className="btn btn-sm btn-light"
                    onClick={() => handleOpenDelete(emp)}
                    title="Delete"
                    style={{ color: '#ef4444' }}
                  >
                    <i className="bi bi-trash" style={{ fontSize: 12 }}></i>
                  </button>
                </div>

                {/* Avatar */}
                <div
                  className="avatar avatar-lg mx-auto mb-3"
                  style={{ background: getAvatarColor(emp.first_name) }}
                >
                  {emp.initials}
                </div>

                {/* Info */}
                <h6 className="fw-bold mb-1">{emp.full_name}</h6>
                <p className="text-muted mb-1" style={{ fontSize: '13px' }}>{emp.position}</p>
                <p style={{ fontSize: '12px', color: '#6c757d' }} className="mb-2">
                  <i className="bi bi-building me-1"></i>{emp.department}
                </p>

                {/* Status */}
                <span className={`badge ${getStatusBadge(emp.status).class} mb-3`}>
                  {getStatusBadge(emp.status).label}
                </span>

                {/* Contact */}
                <div style={{ borderTop: '1px solid #f0f2f5', paddingTop: 12 }}>
                  <p className="mb-1" style={{ fontSize: '11px', color: '#6c757d' }}>
                    <i className="bi bi-envelope me-1"></i>{emp.email}
                  </p>
                  {emp.location && (
                    <p className="mb-0" style={{ fontSize: '11px', color: '#6c757d' }}>
                      <i className="bi bi-geo-alt me-1"></i>{emp.location}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {!isLoading && viewMode === 'list' && (
        <div className="dashboard-card p-0">
          <div className="table-responsive">
            <table className="table table-custom mb-0">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Position</th>
                  <th>Location</th>
                  <th>Hire Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div className="avatar avatar-sm" style={{ background: getAvatarColor(emp.first_name) }}>
                          {emp.initials}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '13px' }}>{emp.full_name}</div>
                          <div style={{ fontSize: '11px', color: '#6c757d' }}>{emp.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{emp.department}</td>
                    <td>{emp.position}</td>
                    <td>{emp.location || '—'}</td>
                    <td>{emp.hire_date}</td>
                    <td>
                      <span className={`badge ${getStatusBadge(emp.status).class}`}>
                        {getStatusBadge(emp.status).label}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-light" onClick={() => handleOpenEdit(emp)}>
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-light"
                          onClick={() => handleOpenDelete(emp)}
                          style={{ color: '#ef4444' }}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && employees.length === 0 && (
        <div className="text-center py-5">
          <i className="bi bi-people" style={{ fontSize: 48, color: '#dee2e6' }}></i>
          <h5 className="mt-3 text-muted">No employees found</h5>
          <p className="text-muted">Try adjusting your search or filters</p>
          <button
            className="btn mt-2"
            style={{ background: '#4f6ef7', color: 'white' }}
            onClick={handleOpenAdd}
          >
            <i className="bi bi-plus-lg me-2"></i>Add First Employee
          </button>
        </div>
      )}

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content" style={{ borderRadius: 16 }}>
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold">
                  {selectedEmployee ? 'Edit Employee' : 'Add New Employee'}
                </h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>First Name *</label>
                      <input name="first_name" className="form-control" value={form.first_name} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Last Name *</label>
                      <input name="last_name" className="form-control" value={form.last_name} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Email *</label>
                      <input name="email" type="email" className="form-control" value={form.email} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Phone</label>
                      <input name="phone" className="form-control" value={form.phone} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Department *</label>
                      <select name="department" className="form-select" value={form.department} onChange={handleChange} required>
                        <option value="">Select Department</option>
                        {departments.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Position *</label>
                      <input name="position" className="form-control" value={form.position} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Hire Date *</label>
                      <input name="hire_date" type="date" className="form-control" value={form.hire_date} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Salary</label>
                      <input name="salary" type="number" className="form-control" value={form.salary} onChange={handleChange} placeholder="0.00" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Location</label>
                      <input name="location" className="form-control" value={form.location} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Status</label>
                      <select name="status" className="form-select" value={form.status} onChange={handleChange}>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="on_leave">On Leave</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Bio</label>
                      <textarea name="bio" className="form-control" rows={3} value={form.bio} onChange={handleChange} placeholder="Brief description..." />
                    </div>
                  </div>
                  <div className="d-flex justify-content-end gap-2 mt-4">
                    <button type="button" className="btn btn-light" onClick={() => setShowModal(false)}>
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn fw-semibold"
                      style={{ background: '#4f6ef7', color: 'white' }}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</>
                      ) : (
                        <><i className="bi bi-check-lg me-2"></i>{selectedEmployee ? 'Update Employee' : 'Add Employee'}</>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{ borderRadius: 16 }}>
              <div className="modal-body text-center p-5">
                <div style={{ width: 64, height: 64, background: '#fee2e2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 28, color: '#ef4444' }}>
                  <i className="bi bi-trash"></i>
                </div>
                <h5 className="fw-bold mb-2">Delete Employee?</h5>
                <p className="text-muted mb-4">
                  Are you sure you want to delete <strong>{selectedEmployee?.full_name}</strong>?
                  This action cannot be undone.
                </p>
                <div className="d-flex gap-2 justify-content-center">
                  <button className="btn btn-light px-4" onClick={() => setShowDeleteModal(false)}>
                    Cancel
                  </button>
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