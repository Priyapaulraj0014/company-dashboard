import { useState } from 'react'
import toast from 'react-hot-toast'

const files = [
  { id: 1, name: 'Q3 Budget Report.pdf', type: 'pdf', size: '2.4 MB', uploadedBy: 'Admin User', date: '2026-04-10', color: '#ef4444' },
  { id: 2, name: 'Platform Redesign Mockups.fig', type: 'design', size: '15.2 MB', uploadedBy: 'Marcus Lee', date: '2026-04-09', color: '#8b5cf6' },
  { id: 3, name: 'Employee Handbook 2026.docx', type: 'doc', size: '1.8 MB', uploadedBy: 'Emma Wilson', date: '2026-04-08', color: '#4f6ef7' },
  { id: 4, name: 'Team Photo - Q1.jpg', type: 'image', size: '3.1 MB', uploadedBy: 'Admin User', date: '2026-04-07', color: '#10b981' },
  { id: 5, name: 'API Documentation.pdf', type: 'pdf', size: '0.9 MB', uploadedBy: 'Sarah Chen', date: '2026-04-06', color: '#ef4444' },
  { id: 6, name: 'Sales Data Q3.xlsx', type: 'excel', size: '4.2 MB', uploadedBy: 'David Johnson', date: '2026-04-05', color: '#10b981' },
  { id: 7, name: 'Security Audit Report.pdf', type: 'pdf', size: '1.1 MB', uploadedBy: 'Tom Kim', date: '2026-04-04', color: '#ef4444' },
  { id: 8, name: 'Company Logo.png', type: 'image', size: '0.5 MB', uploadedBy: 'Admin User', date: '2026-04-03', color: '#f59e0b' },
]

const typeIcons = {
  pdf: { icon: 'bi-file-earmark-pdf', color: '#ef4444', bg: '#fee2e2' },
  doc: { icon: 'bi-file-earmark-word', color: '#4f6ef7', bg: '#e0e7ff' },
  excel: { icon: 'bi-file-earmark-excel', color: '#10b981', bg: '#d1fae5' },
  image: { icon: 'bi-file-earmark-image', color: '#f59e0b', bg: '#fef3c7' },
  design: { icon: 'bi-file-earmark-richtext', color: '#8b5cf6', bg: '#ede9fe' },
}

export default function Files() {
  const [fileList, setFileList] = useState(files)
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [filterType, setFilterType] = useState('all')

  const filtered = fileList.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase())
    const matchType = filterType === 'all' || f.type === filterType
    return matchSearch && matchType
  })

  const handleDelete = (id) => {
    setFileList(fileList.filter(f => f.id !== id))
    toast.success('File deleted!')
  }

  const handleDownload = (file) => {
    toast.success(`Downloading ${file.name}...`)
  }

  const totalSize = fileList.reduce((acc, f) => acc + parseFloat(f.size), 0).toFixed(1)

  return (
    <div>
      <div className="page-header d-flex justify-content-between align-items-start">
        <div>
          <h1>File Manager</h1>
          <p>{fileList.length} files · {totalSize} MB total</p>
        </div>
        <button
          className="btn fw-semibold"
          style={{ background: '#4f6ef7', color: 'white', borderRadius: 10 }}
          onClick={() => toast.success('File upload coming soon!')}
        >
          <i className="bi bi-upload me-2"></i>Upload File
        </button>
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
                placeholder="Search files..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-md-5 d-flex gap-2 flex-wrap">
            {['all', 'pdf', 'doc', 'excel', 'image', 'design'].map(type => (
              <button
                key={type}
                className={`btn btn-sm ${filterType === type ? 'btn-primary' : 'btn-outline-secondary'}`}
                style={{ borderRadius: 20, fontSize: 11, textTransform: 'capitalize' }}
                onClick={() => setFilterType(type)}
              >
                {type === 'all' ? 'All' : type.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="col-12 col-md-2 d-flex gap-2 justify-content-md-end">
            <button className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => setViewMode('grid')}>
              <i className="bi bi-grid-3x3-gap"></i>
            </button>
            <button className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => setViewMode('list')}>
              <i className="bi bi-list-ul"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="row g-3">
          {filtered.map(file => (
            <div key={file.id} className="col-6 col-md-4 col-xl-3">
              <div className="dashboard-card text-center h-100" style={{ position: 'relative' }}>
                <div className="d-flex justify-content-end gap-1 mb-2">
                  <button className="btn btn-sm btn-light" onClick={() => handleDownload(file)} title="Download">
                    <i className="bi bi-download" style={{ fontSize: 11 }}></i>
                  </button>
                  <button className="btn btn-sm btn-light" onClick={() => handleDelete(file.id)} style={{ color: '#ef4444' }} title="Delete">
                    <i className="bi bi-trash" style={{ fontSize: 11 }}></i>
                  </button>
                </div>
                <div style={{
                  width: 56, height: 56, borderRadius: 14, margin: '0 auto 12px',
                  background: typeIcons[file.type]?.bg,
                  color: typeIcons[file.type]?.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 26,
                }}>
                  <i className={`bi ${typeIcons[file.type]?.icon}`}></i>
                </div>
                <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--file-text, #1a1f2e)', marginBottom: 4, wordBreak: 'break-word' }}>{file.name}</p>
                <p style={{ fontSize: 11, color: '#6c757d', marginBottom: 2 }}>{file.size}</p>
                <p style={{ fontSize: 10, color: '#adb5bd' }}>{file.date}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="dashboard-card p-0">
          <table className="table table-custom mb-0">
            <thead>
              <tr>
                <th>File Name</th>
                <th>Type</th>
                <th>Size</th>
                <th>Uploaded By</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(file => (
                <tr key={file.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div style={{
                        width: 32, height: 32, borderRadius: 8,
                        background: typeIcons[file.type]?.bg,
                        color: typeIcons[file.type]?.color,
                        display: 'flex', alignItems: 'center',
                        justifyContent: 'center', fontSize: 16, flexShrink: 0,
                      }}>
                        <i className={`bi ${typeIcons[file.type]?.icon}`}></i>
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{file.name}</span>
                    </div>
                  </td>
                  <td><span style={{ fontSize: 11, textTransform: 'uppercase', fontWeight: 600, color: typeIcons[file.type]?.color }}>{file.type}</span></td>
                  <td style={{ fontSize: 13 }}>{file.size}</td>
                  <td style={{ fontSize: 13 }}>{file.uploadedBy}</td>
                  <td style={{ fontSize: 13 }}>{file.date}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <button className="btn btn-sm btn-light" onClick={() => handleDownload(file)}>
                        <i className="bi bi-download"></i>
                      </button>
                      <button className="btn btn-sm btn-light" onClick={() => handleDelete(file.id)} style={{ color: '#ef4444' }}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-5">
          <i className="bi bi-folder-x" style={{ fontSize: 48, color: '#dee2e6' }}></i>
          <h5 className="mt-3 text-muted">No files found</h5>
        </div>
      )}
    </div>
  )
}