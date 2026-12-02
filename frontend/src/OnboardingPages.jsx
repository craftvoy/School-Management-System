import { useEffect, useState } from 'react'
import './OnboardingPages.css'

const pages = {
  '/onboarding/customer': {
    key: 'CUSTOMER',
    title: 'School Onboarding',
    subtitle: 'Create an account for your school community.',
    roles: [
      ['SCHOOL_ADMIN', 'School Admin'],
      ['INSTITUTION', 'School / Institution'],
      ['TEACHER', 'Teacher'],
      ['PARENT', 'Parent'],
      ['STUDENT', 'Student'],
    ],
  },
  '/onboarding/partner': {
    key: 'PARTNER',
    title: 'Partner Onboarding',
    subtitle: 'Register your organization as a partner.',
    roles: [['PARTNER', 'Partner']],
  },
  '/onboarding/workforce': {
    key: 'WORKFORCE',
    title: 'Workforce Onboarding',
    subtitle: 'Request access to operations.',
    roles: [
      ['SYSTEM_ADMIN', 'Super Admin'],
      ['OPERATION_SUPPORT', 'Operation Support Team'],
      ['CONTRACTOR', 'Contractor'],
    ],
  },
}

const blank = {
  fullName: '',
  email: '',
  password: '',
  phone: '',
  organizationName: '',
  schoolCode: '',
  details: '',
}

export default function OnboardingPages() {
  const path = window.location.pathname
  const page = pages[path] || pages['/onboarding/customer']

  const [mode, setMode] = useState(
    path === '/login' ? 'signin' : 'signup'
  )

  const [form, setForm] = useState(blank)

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  // LOGIN OTP STATES
  const [loginOtpStep, setLoginOtpStep] = useState(false)
  const [loginOtp, setLoginOtp] = useState('')
  const [loginOtpEmail, setLoginOtpEmail] = useState('')

  // SIGNUP OTP STATES
  const [signupOtpSent, setSignupOtpSent] = useState(false)
  const [signupOtp, setSignupOtp] = useState('')
  const [signupOtpVerified, setSignupOtpVerified] = useState(false)
  const [signupVerificationToken, setSignupVerificationToken] =
    useState('')
  const [signupOtpEmail, setSignupOtpEmail] = useState('')

  // FORGOT PASSWORD STATES
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false)
  const [resetStep, setResetStep] = useState('email')
  const [resetEmail, setResetEmail] = useState('')
  const [resetOtp, setResetOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')

  // ADMIN APPROVAL STATES
  const [adminMode] = useState(
    path === '/admin-onboarding-approvals'
  )

  const [applications, setApplications] = useState([])
  const [assignedRoles, setAssignedRoles] = useState({})

  function clearMessages() {
    setMessage('')
    setError('')
  }

  function resetSignupOtp() {
    setSignupOtpSent(false)
    setSignupOtp('')
    setSignupOtpVerified(false)
    setSignupVerificationToken('')
    setSignupOtpEmail('')
  }

  function resetLoginOtp() {
    setLoginOtpStep(false)
    setLoginOtp('')
    setLoginOtpEmail('')
  }

  function resetPasswordFlow() {
    setForgotPasswordMode(false)
    setResetStep('email')
    setResetEmail('')
    setResetOtp('')
    setNewPassword('')
    setConfirmNewPassword('')
  }

  function handleEmailChange(value) {
    setForm(previous => ({
      ...previous,
      email: value,
    }))

    resetSignupOtp()
    clearMessages()
  }

  // COMPLETE LOGIN AFTER OTP VERIFICATION
  function completeLogin(result) {
    sessionStorage.setItem(
      'schoolUser',
      JSON.stringify({
        id: result.userId ?? result.id,
        fullName: result.fullName ?? result.name ?? '',
        email: result.email,
        role: result.role,
      })
    )

    setMessage('OTP verified successfully. Redirecting...')

    const currentRole = String(result.role || '').toUpperCase()

    setTimeout(() => {
      window.location.href = [
        'ADMIN',
        'SYSTEM_ADMIN',
        'SCHOOL_ADMIN',
      ].includes(currentRole)
        ? '/admin-dashboard'
        : currentRole === 'TEACHER'
          ? '/teacher-dashboard'
          : currentRole === 'STUDENT'
            ? '/student-dashboard'
            : '/'
    }, 700)
  }

  // ----------------------------------------
  // SIGNUP: SEND EMAIL OTP
  // ----------------------------------------

  async function sendSignupOtp() {
    clearMessages()

    const email = form.email.trim().toLowerCase()

    if (!email) {
      setError('Please enter your email address.')
      return
    }

    setBusy(true)

    try {
      const response = await fetch(
        '/api/onboarding/signup/send-otp',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email }),
        }
      )

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.message || 'Unable to send OTP.'
        )
      }

      setSignupOtpSent(true)
      setSignupOtpEmail(email)
      setSignupOtp('')

      setMessage(
        result.message || 'OTP sent. Please check your email.'
      )
    } catch (e) {
      setError(e.message || 'Cannot connect to the server.')
    } finally {
      setBusy(false)
    }
  }

  // ----------------------------------------
  // SIGNUP: VERIFY EMAIL OTP
  // ----------------------------------------

  async function verifySignupOtp(event) {
    event.preventDefault()
    clearMessages()

    if (!/^\d{6}$/.test(signupOtp)) {
      setError('Please enter a valid 6-digit OTP.')
      return
    }

    setBusy(true)

    try {
      const response = await fetch(
        '/api/onboarding/signup/verify-otp',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: signupOtpEmail,
            otp: signupOtp,
          }),
        }
      )

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.message || 'OTP verification failed.'
        )
      }

      if (!result.verificationToken) {
        throw new Error(
          'Verification token was not received from server.'
        )
      }

      setSignupVerificationToken(result.verificationToken)
      setSignupOtpVerified(true)

      setMessage(
        'Email verified successfully. You can submit your application.'
      )
    } catch (e) {
      setError(e.message || 'Unable to verify OTP.')
    } finally {
      setBusy(false)
    }
  }

  // ----------------------------------------
  // SIGNUP: SUBMIT APPLICATION
  // ----------------------------------------

  async function submitApplication(event) {
    event.preventDefault()
    clearMessages()

    if (!signupOtpVerified || !signupVerificationToken) {
      setError('Please verify your email before submitting.')
      return
    }

    if (
      form.email.trim().toLowerCase() !== signupOtpEmail
    ) {
      resetSignupOtp()
      setError('Email changed. Please verify your new email.')
      return
    }

    setBusy(true)

    try {
      const response = await fetch(
        '/api/onboarding/applications',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Email-Verification-Token': signupVerificationToken,
          },
          body: JSON.stringify({
            ...form,
            email: form.email.trim().toLowerCase(),
            onboardingType: page.key,
          }),
        }
      )

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.message || 'Application submission failed.'
        )
      }

      setMessage(
        result.message ||
        'Application submitted successfully. Please wait for administrator approval.'
      )

      setForm(blank)
      resetSignupOtp()
    } catch (e) {
      setError(e.message || 'Unable to submit application.')
    } finally {
      setBusy(false)
    }
  }

  // ----------------------------------------
  // SIGN IN: LOGIN AND SEND OTP
  // ----------------------------------------

  async function submitLogin(event) {
    event.preventDefault()
    clearMessages()

    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password.')
      return
    }

    setBusy(true)

    try {
      const response = await fetch('/api/user/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // No role is sent. Backend identifies role from database.
        body: JSON.stringify({
          email: form.email.trim().toLowerCase(),
          password: form.password,
        }),
      })

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.message || 'Login failed. Please try again.'
        )
      }

      if (result.otpRequired) {
        setLoginOtpEmail(result.email || form.email.trim())
        setLoginOtpStep(true)
        setLoginOtp('')

        setMessage(
          'Login OTP sent successfully. Please check your email.'
        )
      } else {
        throw new Error('OTP verification is required.')
      }
    } catch (e) {
      setError(e.message || 'Cannot connect to the server.')
    } finally {
      setBusy(false)
    }
  }

  // ----------------------------------------
  // SIGN IN: VERIFY LOGIN OTP
  // ----------------------------------------

  async function verifyLoginOtp(event) {
    event.preventDefault()
    clearMessages()

    if (!/^\d{6}$/.test(loginOtp)) {
      setError('Please enter a valid 6-digit OTP.')
      return
    }

    setBusy(true)

    try {
      const response = await fetch('/api/user/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: loginOtpEmail,
          otp: loginOtp,
        }),
      })

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.message || 'Login OTP verification failed.'
        )
      }

      completeLogin(result)
    } catch (e) {
      setError(e.message || 'Unable to verify login OTP.')
    } finally {
      setBusy(false)
    }
  }

  // ----------------------------------------
  // FORGOT PASSWORD: SEND RESET OTP
  // ----------------------------------------

  async function sendResetOtp(event) {
    event.preventDefault()
    clearMessages()

    const email = resetEmail.trim().toLowerCase()

    if (!email) {
      setError('Please enter your email address.')
      return
    }

    setBusy(true)

    try {
      const response = await fetch('/api/user/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.message || 'Unable to send reset OTP.'
        )
      }

      setResetEmail(email)
      setResetStep('otp')
      setResetOtp('')

      setMessage(
        result.message ||
        'If an active account exists, a password reset OTP will be sent.'
      )
    } catch (e) {
      setError(e.message || 'Unable to send reset OTP.')
    } finally {
      setBusy(false)
    }
  }

  // ----------------------------------------
  // FORGOT PASSWORD: VERIFY RESET OTP
  // ----------------------------------------

  async function verifyResetOtp(event) {
    event.preventDefault()
    clearMessages()

    if (!/^\d{6}$/.test(resetOtp)) {
      setError('Please enter a valid 6-digit OTP.')
      return
    }

    setBusy(true)

    try {
      const response = await fetch('/api/user/verify-reset-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: resetEmail,
          otp: resetOtp,
        }),
      })

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.message || 'OTP verification failed.'
        )
      }

      setResetStep('password')

      setMessage(
        'OTP verified successfully. Set your new password.'
      )
    } catch (e) {
      setError(e.message || 'Unable to verify reset OTP.')
    } finally {
      setBusy(false)
    }
  }

  // ----------------------------------------
  // FORGOT PASSWORD: RESET PASSWORD
  // ----------------------------------------

  async function submitNewPassword(event) {
    event.preventDefault()
    clearMessages()

    if (newPassword.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (newPassword !== confirmNewPassword) {
      setError('Passwords do not match.')
      return
    }

    setBusy(true)

    try {
      const response = await fetch('/api/user/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: resetEmail,
          otp: resetOtp,
          newPassword,
          confirmPassword: confirmNewPassword,
        }),
      })

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.message || 'Password reset failed.'
        )
      }

      const completedEmail = resetEmail

      resetPasswordFlow()
      resetLoginOtp()
      setMode('signin')

      setForm(previous => ({
        ...previous,
        email: completedEmail,
        password: '',
      }))

      setMessage(
        result.message ||
        'Password reset successfully. Please sign in.'
      )
    } catch (e) {
      setError(e.message || 'Unable to reset password.')
    } finally {
      setBusy(false)
    }
  }

  function changeMode(nextMode) {
    setMode(nextMode)
    clearMessages()
    resetSignupOtp()
    resetLoginOtp()
    resetPasswordFlow()
  }

  // ----------------------------------------
  // ADMIN: LOAD APPLICATIONS
  // ----------------------------------------

  async function loadApplications() {
    clearMessages()

    try {
      const response = await fetch(
        '/api/onboarding/applications?status=PENDING'
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Could not load applications.'
        )
      }

      setApplications(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e.message || 'Could not load applications.')
    }
  }

  useEffect(() => {
    if (adminMode) {
      loadApplications()
    }
  }, [adminMode])

  function roleOptionsFor(application) {
    const type = String(
      application.onboardingType || ''
    ).toUpperCase()

    if (type === 'CUSTOMER') {
      return [
        ['SCHOOL_ADMIN', 'School Admin'],
        ['INSTITUTION', 'School / Institution'],
        ['TEACHER', 'Teacher'],
        ['PARENT', 'Parent'],
        ['STUDENT', 'Student'],
      ]
    }

    if (type === 'PARTNER') {
      return [['PARTNER', 'Partner']]
    }

    if (type === 'WORKFORCE') {
      return [
        ['OPERATION_SUPPORT', 'Operation Support Team'],
        ['CONTRACTOR', 'Contractor'],
      ]
    }

    return []
  }

  async function decide(id, decision, assignedRole) {
    clearMessages()

    if (decision === 'approve' && !assignedRole) {
      setError('Please select an account role before approving.')
      return
    }

    try {
      const response = await fetch(
        `/api/onboarding/applications/${id}/${decision}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: decision === 'approve'
            ? JSON.stringify({ role: assignedRole })
            : undefined,
        }
      )

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          data.message || `Could not ${decision} application.`
        )
      }

      setMessage(data.message || `Application ${decision}d.`)
      loadApplications()
    } catch (e) {
      setError(e.message || 'Request failed.')
    }
  }

  // ----------------------------------------
  // ADMIN APPROVAL PAGE
  // ----------------------------------------

  if (adminMode) {
    return (
      <main className="onboard-shell">
        <header className="onboard-header">
          <a href="/">← Sign in</a>

          <div className="onboard-brand">
            <span>AO</span>
            <div>
              <strong>Admin Operations</strong>
              <small>Onboarding Management</small>
            </div>
          </div>
        </header>

        <section className="onboard-panel wide">
          <p className="eyebrow">ADMIN REVIEW</p>
          <h1>Onboarding Applications</h1>

          <p className="muted">
            Review pending onboarding requests.
          </p>

          {message && (
            <div className="notice success">{message}</div>
          )}

          {error && (
            <div className="notice error">{error}</div>
          )}

          <button
            className="primary-btn"
            onClick={loadApplications}
          >
            Refresh applications
          </button>

          <div className="application-list">
            {applications.length === 0 ? (
              <p className="muted">
                No pending applications found.
              </p>
            ) : (
              applications.map(application => (
                <article
                  className="application-card"
                  key={application.id}
                >
                  <div>
                    <strong>{application.fullName}</strong>

                    <span>{application.email}</span>

                    <span>
                      {application.onboardingType}
                      {application.organizationName
                        ? ` · ${application.organizationName}`
                        : ''}
                    </span>

                    <small>
                      Submitted{' '}
                      {application.createdAt
                        ? new Date(
                            application.createdAt
                          ).toLocaleString()
                        : ''}
                    </small>
                  </div>

                  <div className="actions">
                    <label className="admin-role-field">
                      Assign account role

                      <select
                        value={assignedRoles[application.id] || ''}
                        onChange={event =>
                          setAssignedRoles(previous => ({
                            ...previous,
                            [application.id]: event.target.value,
                          }))
                        }
                      >
                        <option value="">Select role</option>

                        {roleOptionsFor(application).map(
                          ([value, label]) => (
                            <option value={value} key={value}>
                              {label}
                            </option>
                          )
                        )}
                      </select>
                    </label>

                    <button
                      className="primary-btn"
                      onClick={() =>
                        decide(
                          application.id,
                          'approve',
                          assignedRoles[application.id]
                        )
                      }
                    >
                      Approve
                    </button>

                    <button
                      className="secondary-btn"
                      onClick={() =>
                        decide(application.id, 'reject')
                      }
                    >
                      Reject
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>

          <p className="security-note">
            Admin authorization must be enabled before production use.
          </p>
        </section>
      </main>
    )
  }

  // ----------------------------------------
  // SIGNUP / SIGN IN PAGE
  // ----------------------------------------

  return (
    <main className="onboard-shell">
      <header className="onboard-header">
        <a href="/">← Back to sign in</a>

        <div className="onboard-brand">
          <span>ON</span>
          <div>
            <strong>Account Onboarding</strong>
            <small>Secure Registration</small>
          </div>
        </div>
      </header>

      <div className="onboard-layout">
        <aside className="onboard-side">
          <p className="eyebrow">WELCOME</p>

          <h1>
            One platform for your school management.
          </h1>

          <p>
            A smarter and simpler way to manage your school community.
            Sign in to continue or create an account to request access.
          </p>

          <div
            className="onboard-feature-row"
            aria-label="Platform features"
          >
            <span>Students</span>
            <span>Teachers</span>
            <span>School Operations</span>
          </div>

          <img
            className="onboard-hero-image"
            src="/onboarding-classroom.png"
            alt="A teacher helping students learn together at school"
          />

          <div className="side-foot">
            Secure onboarding
          </div>
        </aside>

        <section className="onboard-panel">
          <p className="eyebrow">ACCOUNT ACCESS</p>

          <h2>
            {forgotPasswordMode
              ? 'Account Recovery'
              : loginOtpStep
                ? 'Verify Your Account'
                : mode === 'signin'
                  ? 'Sign in'
                  : 'Create new account'}
          </h2>

          <p className="muted">
            {mode === 'signup' && !forgotPasswordMode && !loginOtpStep
              ? 'Enter your details and verify your email to request access.'
              : 'Enter your account details to continue.'}
          </p>

          {message && (
            <div className="notice success">{message}</div>
          )}

          {error && (
            <div className="notice error">{error}</div>
          )}

          {/* FORGOT PASSWORD SCREEN */}
          {forgotPasswordMode ? (
            <form
              className="onboard-form"
              onSubmit={
                resetStep === 'email'
                  ? sendResetOtp
                  : resetStep === 'otp'
                    ? verifyResetOtp
                    : submitNewPassword
              }
            >
              <div className="otp-heading">
                <p className="eyebrow">ACCOUNT RECOVERY</p>

                <h2>
                  {resetStep === 'email'
                    ? 'Forgot Password?'
                    : resetStep === 'otp'
                      ? 'Verify Reset OTP'
                      : 'Create New Password'}
                </h2>

                <p className="muted">
                  {resetStep === 'email'
                    ? 'Enter your registered email address.'
                    : resetStep === 'otp'
                      ? `Enter the 6-digit OTP sent to ${resetEmail}.`
                      : 'Enter and confirm your new password.'}
                </p>
              </div>

              {resetStep === 'email' && (
                <label>
                  Email address

                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={e => setResetEmail(e.target.value)}
                    placeholder="name@example.com"
                    autoComplete="email"
                  />
                </label>
              )}

              {resetStep === 'otp' && (
                <label>
                  Enter Reset OTP

                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    required
                    value={resetOtp}
                    onChange={e =>
                      setResetOtp(
                        e.target.value.replace(/\D/g, '').slice(0, 6)
                      )
                    }
                    placeholder="Enter 6-digit OTP"
                  />
                </label>
              )}

              {resetStep === 'password' && (
                <>
                  <label>
                    New Password

                    <input
                      type="password"
                      required
                      minLength={8}
                      value={newPassword}
                      onChange={e => setNewPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      autoComplete="new-password"
                    />
                  </label>

                  <label>
                    Confirm New Password

                    <input
                      type="password"
                      required
                      minLength={8}
                      value={confirmNewPassword}
                      onChange={e =>
                        setConfirmNewPassword(e.target.value)
                      }
                      placeholder="Re-enter new password"
                      autoComplete="new-password"
                    />
                  </label>
                </>
              )}

              <button
                className="primary-btn submit-btn"
                type="submit"
                disabled={
                  busy ||
                  (resetStep === 'otp' && resetOtp.length !== 6)
                }
              >
                {busy
                  ? 'Please wait...'
                  : resetStep === 'email'
                    ? 'Send Reset OTP'
                    : resetStep === 'otp'
                      ? 'Verify OTP'
                      : 'Reset Password'}
              </button>

              {resetStep === 'otp' && (
                <button
                  className="secondary-btn"
                  type="button"
                  onClick={sendResetOtp}
                  disabled={busy}
                >
                  Resend OTP
                </button>
              )}

              <button
                className="secondary-btn"
                type="button"
                disabled={busy}
                onClick={() => {
                  resetPasswordFlow()
                  clearMessages()
                }}
              >
                Back to Sign In
              </button>
            </form>
          ) : loginOtpStep ? (
            /* LOGIN OTP SCREEN */
            <form
              className="onboard-form"
              onSubmit={verifyLoginOtp}
            >
              <div className="otp-heading">
                <p className="eyebrow">LOGIN VERIFICATION</p>
                <h2>Verify your OTP</h2>

                <p className="muted">
                  We sent a 6-digit OTP to:
                </p>

                <strong>{loginOtpEmail}</strong>
              </div>

              <label>
                Enter login OTP

                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                  value={loginOtp}
                  onChange={e =>
                    setLoginOtp(
                      e.target.value.replace(/\D/g, '').slice(0, 6)
                    )
                  }
                  placeholder="Enter 6-digit OTP"
                />
              </label>

              <button
                className="primary-btn submit-btn"
                type="submit"
                disabled={busy || loginOtp.length !== 6}
              >
                {busy ? 'Verifying...' : 'Verify Login OTP'}
              </button>

              <button
                className="secondary-btn"
                type="button"
                onClick={() => {
                  resetLoginOtp()
                  clearMessages()
                }}
                disabled={busy}
              >
                Back to login
              </button>
            </form>
          ) : (
            /* SIGNUP / SIGN IN FORM */
            <form
              className="onboard-form"
              onSubmit={
                mode === 'signup'
                  ? submitApplication
                  : submitLogin
              }
            >
              {mode === 'signup' && (
                <>
                  <label>
                    Full name

                    <input
                      required
                      value={form.fullName}
                      onChange={e =>
                        setForm({
                          ...form,
                          fullName: e.target.value,
                        })
                      }
                      placeholder="Enter full name"
                    />
                  </label>

                  <label>
                    Phone number

                    <input
                      value={form.phone}
                      onChange={e =>
                        setForm({
                          ...form,
                          phone: e.target.value,
                        })
                      }
                      placeholder="Enter phone number"
                    />
                  </label>

                  {page.key !== 'WORKFORCE' && (
                    <label>
                      {page.key === 'CUSTOMER'
                        ? 'School / Institution name'
                        : 'Organization name'}

                      <input
                        value={form.organizationName}
                        onChange={e =>
                          setForm({
                            ...form,
                            organizationName: e.target.value,
                          })
                        }
                        placeholder="Enter organization name"
                      />
                    </label>
                  )}

                  {page.key === 'CUSTOMER' && (
                    <label>
                      School code (if available)

                      <input
                        value={form.schoolCode}
                        onChange={e =>
                          setForm({
                            ...form,
                            schoolCode: e.target.value,
                          })
                        }
                        placeholder="Optional school code"
                      />
                    </label>
                  )}

                  {page.key !== 'CUSTOMER' && (
                    <label>
                      Additional details

                      <textarea
                        value={form.details}
                        onChange={e =>
                          setForm({
                            ...form,
                            details: e.target.value,
                          })
                        }
                        placeholder="Additional information"
                        rows="3"
                      />
                    </label>
                  )}
                </>
              )}

              <label>
                Email address

                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => handleEmailChange(e.target.value)}
                  placeholder="name@example.com"
                  autoComplete="email"
                />
              </label>

              <label>
                Password

                <input
                  type="password"
                  required
                  minLength={8}
                  value={form.password}
                  onChange={e =>
                    setForm({
                      ...form,
                      password: e.target.value,
                    })
                  }
                  placeholder="At least 8 characters"
                  autoComplete={
                    mode === 'signin'
                      ? 'current-password'
                      : 'new-password'
                  }
                />
              </label>

              {/* FORGOT PASSWORD TEXT LINK */}
              {mode === 'signin' && (
                <button
                  type="button"
                  className="forgot-password-link"
                  onClick={() => {
                    setForgotPasswordMode(true)
                    setResetStep('email')
                    setResetEmail(form.email)
                    setResetOtp('')
                    setNewPassword('')
                    setConfirmNewPassword('')
                    clearMessages()
                  }}
                  disabled={busy}
                >
                  Forgot Password?
                </button>
              )}

              {/* SIGNUP EMAIL OTP SECTION */}
              {mode === 'signup' && (
                <>
                  {!signupOtpSent && (
                    <button
                      className="secondary-btn"
                      type="button"
                      onClick={sendSignupOtp}
                      disabled={busy || !form.email.trim()}
                    >
                      {busy ? 'Sending OTP...' : 'Send Email OTP'}
                    </button>
                  )}

                  {signupOtpSent && !signupOtpVerified && (
                    <>
                      <div className="otp-heading">
                        <p className="eyebrow">EMAIL VERIFICATION</p>

                        <p className="muted">
                          OTP sent to {signupOtpEmail}
                        </p>
                      </div>

                      <label>
                        Enter 6-digit email OTP

                        <input
                          type="text"
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          maxLength={6}
                          required
                          value={signupOtp}
                          onChange={e =>
                            setSignupOtp(
                              e.target.value
                                .replace(/\D/g, '')
                                .slice(0, 6)
                            )
                          }
                          placeholder="Enter OTP"
                        />
                      </label>

                      <button
                        className="primary-btn"
                        type="button"
                        onClick={verifySignupOtp}
                        disabled={busy || signupOtp.length !== 6}
                      >
                        {busy ? 'Verifying...' : 'Verify Email OTP'}
                      </button>

                      <button
                        className="secondary-btn"
                        type="button"
                        onClick={sendSignupOtp}
                        disabled={busy}
                      >
                        Resend OTP
                      </button>
                    </>
                  )}

                  {signupOtpVerified && (
                    <div className="notice success">
                      Email verified successfully.
                    </div>
                  )}

                  <p className="form-help">
                    Your account remains pending until an administrator
                    approves your application.
                  </p>
                </>
              )}

              <button
                className="primary-btn submit-btn"
                type="submit"
                disabled={
                  busy ||
                  (mode === 'signup' &&
                    !signupOtpVerified)
                }
              >
                {busy
                  ? 'Please wait...'
                  : mode === 'signup'
                    ? 'Submit for Approval'
                    : 'Sign in'}
              </button>

              {mode === 'signin' && (
                <button
                  className="secondary-btn create-account-btn"
                  type="button"
                  onClick={() => changeMode('signup')}
                  disabled={busy}
                >
                  Create new account
                </button>
              )}

              {mode === 'signup' && (
                <button
                  className="secondary-btn create-account-btn"
                  type="button"
                  onClick={() => changeMode('signin')}
                  disabled={busy}
                >
                  Already have an account? Sign in
                </button>
              )}
            </form>
          )}

          <footer className="panel-footer">
            Secure onboarding
          </footer>
        </section>
      </div>
    </main>
  )
}