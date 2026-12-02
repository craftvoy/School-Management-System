
import { useState } from 'react'
import './App.css'
import AdminDashboard from './AdminDashboard.jsx'
import StudentDashboard from './StudentDashboard.jsx'
import TeacherDashboard from './TeacherDashboard.jsx'
import OnboardingPages from './OnboardingPages.jsx'
import WelcomeOnboarding from './WelcomeOnboarding.jsx'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('ADMIN')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const currentPath = window.location.pathname
  if (currentPath === '/') {
  return <WelcomeOnboarding />
}
if (currentPath === '/login') {
  return <OnboardingPages />
}
  if (currentPath.startsWith('/onboarding/') || currentPath === '/admin-onboarding-approvals') {
    return <OnboardingPages />
  }

  // Admin React Dashboard
  if (
    currentPath === '/admin-dashboard' ||
    currentPath === '/admin-dashboard/'
  ) {
    return <AdminDashboard />
  }

  // Student React Dashboard
  if (
    currentPath === '/student-dashboard' ||
    currentPath === '/student-dashboard/'
  ) {
    return <StudentDashboard />
  }

  // Teacher React Dashboard
if (
  currentPath === '/teacher-dashboard' ||
  currentPath === '/teacher-dashboard/'
) {
  return <TeacherDashboard />
}

  async function handleLogin(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/user/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
          role,
        }),
      })

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        setError(
          result.message ||
            result.error ||
            'Login failed. Please check your email, password and role.',
        )
        return
      }

      // Store the logged-in user's basic session details.
      sessionStorage.setItem(
        'schoolUser',
        JSON.stringify({
          id: result.userId ?? result.id,
          fullName: result.fullName,
          email: result.email,
          role: result.role,
        }),
      )
console.log('LOGIN API RESPONSE:', result)
console.log('BACKEND ROLE:', result.role)
      const userRole = String(result.role || '').toUpperCase()

      // Redirect according to the user's role.
      if (userRole === 'ADMIN' || userRole === 'SYSTEM_ADMIN' || userRole === 'SCHOOL_ADMIN') {
        window.location.href = '/admin-dashboard'
      } else if (userRole === 'TEACHER') {
        window.location.href = '/teacher-dashboard'
      } else if (userRole === 'STUDENT') {
        window.location.href = '/student-dashboard'
      } else if (userRole === 'PARENT') {
        window.location.href = '/parent-dashboard'
      } else if (userRole === 'STAFF') {
        window.location.href = '/staff-dashboard'
      } else if (userRole === 'MANAGER') {
        window.location.href = '/manager-dashboard'
      } else {
        setError(
          'Login succeeded, but a dashboard is not configured for this role.',
        )
      }
    } catch (err) {
      console.error('Login request failed:', err)
      setError(
        'Cannot connect to the server. Please check whether Spring Boot is running.',
      )
    } finally {
      setLoading(false)
    }
  }

  // Login page
  return (
    <main className="login-page">
      <section className="login-card">
        <header className="brand">
          <div className="brand-logo">CV</div>
          <h1>CraftVoy</h1>
          <p>School Management System</p>
        </header>

        <section className="welcome">
          <h2>Welcome Back!</h2>
          <p>Sign in to access your school portal.</p>
        </section>

        <form onSubmit={handleLogin}>
          <label htmlFor="role">Login As</label>
          <select
            id="role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            required
          >
            <option value="ADMIN">Admin</option>
            <option value="TEACHER">Teacher</option>
            <option value="STUDENT">Student</option>
            <option value="PARENT">Parent</option>
            <option value="STAFF">Staff</option>
            <option value="MANAGER">Manager</option>
            <option value="SYSTEM_ADMIN">System Admin</option>
            <option value="SCHOOL_ADMIN">School Admin</option>
            <option value="INSTITUTION">School / Institution</option>
            <option value="PARTNER">Partner</option>
            <option value="OPERATION_SUPPORT">Operation Support Team</option>
            <option value="CONTRACTOR">Contractor</option>
          </select>

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="username"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <div className="login-options">
            <label className="remember">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>

           <button
  type="button"
  className="text-button"
  onClick={() => {
    window.location.href = '/forgot-password'
  }}
>
  Forgot password?
</button>
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="onboarding-entry"><p>New to the portal?</p><a href="/onboarding/customer">Customer onboarding</a><a href="/onboarding/partner">Partner onboarding</a><a href="/onboarding/workforce">Workforce onboarding</a></div>

        <footer className="login-footer">
          <p>Vidya Niketan Matriculation Higher Secondary School</p>
          <span>Powered by CraftVoy</span>
        </footer>
      </section>
    </main>
  )
}

export default App
