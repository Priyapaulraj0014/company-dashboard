import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { login, clearError } from '../../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isLoading, error, isAuthenticated } = useSelector((state) => state.auth)

  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard')
  }, [isAuthenticated])

  useEffect(() => {
    if (error) {
      toast.error(error)
      dispatch(clearError())
    }
  }, [error])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      toast.error('Please fill in all fields')
      return
    }
    dispatch(login(form))
  }

  return (
    <div className="login-page">
      <div className="login-card">

        {/* Logo */}
        <div className="login-logo">C</div>

        {/* Title */}
        <h4 className="text-center fw-bold mb-1" style={{ color: '#1a1f2e' }}>
          Welcome back
        </h4>
        <p className="text-center text-muted mb-4" style={{ fontSize: '14px' }}>
          Sign in to your company dashboard
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>
              Email Address
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-envelope text-muted"></i>
              </span>
              <input
                type="email"
                name="email"
                className="form-control border-start-0 ps-0"
                placeholder="admin@company.com"
                value={form.email}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>
              Password
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-lock text-muted"></i>
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                className="form-control border-start-0 border-end-0 ps-0"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                disabled={isLoading}
              />
              <span
                className="input-group-text bg-light border-start-0 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
                style={{ cursor: 'pointer' }}
              >
                <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} text-muted`}></i>
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn w-100 fw-semibold py-2"
            style={{ background: '#4f6ef7', color: 'white', borderRadius: '10px' }}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Signing in...
              </>
            ) : (
              <>
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Sign In
              </>
            )}
          </button>
        </form>

        {/* Demo credentials */}
        <div className="mt-4 p-3 rounded-3" style={{ background: '#f8f9fa' }}>
          <p className="mb-2 fw-semibold" style={{ fontSize: '12px', color: '#6c757d' }}>
            DEMO CREDENTIALS
          </p>
          <div style={{ fontSize: '12px', color: '#495057' }}>
            <div className="mb-1">
              <i className="bi bi-person-fill me-1" style={{ color: '#4f6ef7' }}></i>
              <strong>Admin:</strong> admin@company.com / password
            </div>
            <div className="mb-1">
              <i className="bi bi-person-fill me-1" style={{ color: '#10b981' }}></i>
              <strong>Manager:</strong> manager@company.com / password
            </div>
            <div>
              <i className="bi bi-person-fill me-1" style={{ color: '#f59e0b' }}></i>
              <strong>Employee:</strong> employee@company.com / password
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}