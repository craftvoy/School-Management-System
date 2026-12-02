import { useEffect, useMemo, useState } from 'react'
import './AdminDashboard.css'

const initialStudents = [
  { id: 'VN001', name: 'Arun Kumar', grade: 'Grade 10', section: 'A', parent: 'Ramesh Kumar', status: 'Active' },
  { id: 'VN002', name: 'Priya Sharma', grade: 'Grade 9', section: 'B', parent: 'Meena Sharma', status: 'Active' },
  { id: 'VN003', name: 'Rahul Raj', grade: 'Grade 8', section: 'A', parent: 'Raj Kumar', status: 'Active' },
  { id: 'VN004', name: 'Divya S', grade: 'Grade 10', section: 'C', parent: 'Suresh S', status: 'Pending' },
]

const initialTeachers = [
  { id: 'T001', name: 'Anitha Devi', subject: 'Mathematics', department: 'Science', phone: '9876543210', status: 'Active' },
  { id: 'T002', name: 'Joseph Raj', subject: 'English', department: 'Languages', phone: '9876501234', status: 'Active' },
  { id: 'T003', name: 'Meena Lakshmi', subject: 'Computer Science', department: 'Computer Science', phone: '9876512340', status: 'Active' },
  { id: 'T004', name: 'Karthik S', subject: 'Physics', department: 'Science', phone: '9876523451', status: 'On Leave' },
]

const menu = [
  ['▦', 'Overview'],
  ['▣', 'Applications'],
  ['♙', 'Students & Parents'],
  ['♧', 'Teachers'],
  ['✓', 'Attendance'],
  ['▦', 'Timetable'],
  ['⚑', 'Announcements'],
  ['₹', 'Fees'],
  ['▤', 'Reports'],
  ['⚙', 'Settings'],
]

const today = new Date().toISOString().slice(0, 10)

const roleOptions = {
  CUSTOMER: ['SCHOOL_ADMIN', 'INSTITUTION', 'TEACHER', 'PARENT', 'STUDENT'],
  PARTNER: ['PARTNER'],
  WORKFORCE: ['OPERATION_SUPPORT', 'CONTRACTOR'],
}

function AdminDashboard() {
  const [active, setActive] = useState('Overview')
  const [search, setSearch] = useState('')
  const [students, setStudents] = useState(initialStudents)
  const [teachers, setTeachers] = useState(initialTeachers)
  const [showStudentForm, setShowStudentForm] = useState(false)
  const [showTeacherForm, setShowTeacherForm] = useState(false)
  const [studentName, setStudentName] = useState('')
  const [studentGrade, setStudentGrade] = useState('Grade 6')
  const [parentName, setParentName] = useState('')
  const [teacherName, setTeacherName] = useState('')
  const [teacherSubject, setTeacherSubject] = useState('')
  const [teacherDepartment, setTeacherDepartment] = useState('')
  const [teacherPhone, setTeacherPhone] = useState('')
  const [attendanceDate, setAttendanceDate] = useState(today)
  const [attendance, setAttendance] = useState({})
  const [feeSearch, setFeeSearch] = useState('')
  const [feeRecords, setFeeRecords] = useState([
    { id: 'F001', student: 'Arun Kumar', grade: 'Grade 10', amount: 25000, paid: 25000, dueDate: '2026-10-10' },
    { id: 'F002', student: 'Priya Sharma', grade: 'Grade 9', amount: 22000, paid: 12000, dueDate: '2026-10-25' },
    { id: 'F003', student: 'Rahul Raj', grade: 'Grade 8', amount: 20000, paid: 10000, dueDate: '2026-10-30' },
    { id: 'F004', student: 'Divya S', grade: 'Grade 10', amount: 25000, paid: 0, dueDate: '2026-10-20' },
  ])
  const [schoolName, setSchoolName] = useState('CraftVoy School')
  const [schoolAddress, setSchoolAddress] = useState('Madurai, Tamil Nadu')
  const [academicYear, setAcademicYear] = useState('2026–2027')
  const [settingsSaved, setSettingsSaved] = useState(false)

  const [timetableForm, setTimetableForm] = useState({
    grade: '',
    day: '',
    subject: '',
    teacher: '',
    startTime: '',
    endTime: '',
  })

  const [timetableRecords, setTimetableRecords] = useState([])
  const [timetableMessage, setTimetableMessage] = useState('')
  const [savingTimetable, setSavingTimetable] = useState(false)

  // Application approval state
  const [applications, setApplications] = useState([])
  const [applicationMessage, setApplicationMessage] = useState('')
  const [applicationRoles, setApplicationRoles] = useState({})
  const [loadingApplications, setLoadingApplications] = useState(false)
  const [processingApplicationId, setProcessingApplicationId] = useState(null)

  useEffect(() => {
    fetch('/api/timetables')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to load timetable')
        }
        return response.json()
      })
      .then(data => setTimetableRecords(data))
      .catch(() => {
        setTimetableMessage('Could not load timetable records.')
      })
  }, [])

  const visibleStudents = useMemo(() => students.filter(student =>
    `${student.id} ${student.name} ${student.parent} ${student.grade}`.toLowerCase().includes(search.toLowerCase())
  ), [students, search])

  const visibleTeachers = useMemo(() => teachers.filter(teacher =>
    `${teacher.id} ${teacher.name} ${teacher.subject} ${teacher.department}`.toLowerCase().includes(search.toLowerCase())
  ), [teachers, search])

  const filteredFees = useMemo(() => feeRecords.filter(record =>
    `${record.id} ${record.student} ${record.grade}`.toLowerCase().includes(feeSearch.toLowerCase())
  ), [feeRecords, feeSearch])

  async function loadApplications() {
    setLoadingApplications(true)
    setApplicationMessage('')

    try {
      const response = await fetch('/api/onboarding/applications?status=PENDING')

      if (!response.ok) {
        throw new Error('Failed to load applications')
      }

      const data = await response.json()

      // Supports either a plain array or a Spring Page response.
      const list = Array.isArray(data) ? data : data.content

      setApplications(Array.isArray(list) ? list : [])

      if (!Array.isArray(list)) {
        setApplicationMessage('The backend returned an unexpected applications response.')
      }
    } catch (error) {
      setApplicationMessage('Could not load applications. Check the backend connection and API response.')
    } finally {
      setLoadingApplications(false)
    }
  }

  useEffect(() => {
    if (active === 'Applications') {
      loadApplications()
    }
  }, [active])

  async function approveApplication(application) {
    const role = applicationRoles[application.id]

    if (!role) {
      setApplicationMessage('Please select a role before approving.')
      return
    }

    setProcessingApplicationId(application.id)
    setApplicationMessage('')

    try {
      const response = await fetch(
        `/api/onboarding/applications/${application.id}/approve`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ role }),
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'Approval failed')
      }

      setApplicationMessage('Application approved successfully.')
      setApplicationRoles(previous => {
        const updated = { ...previous }
        delete updated[application.id]
        return updated
      })

      await loadApplications()
    } catch (error) {
      setApplicationMessage(error.message || 'Could not approve the application.')
    } finally {
      setProcessingApplicationId(null)
    }
  }

  async function rejectApplication(application) {
    const confirmed = window.confirm(
      `Are you sure you want to reject the application for ${application.fullName || application.email}?`
    )

    if (!confirmed) return

    setProcessingApplicationId(application.id)
    setApplicationMessage('')

    try {
      const response = await fetch(
        `/api/onboarding/applications/${application.id}/reject`,
        {
          method: 'POST',
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'Rejection failed')
      }

      setApplicationMessage('Application rejected.')
      await loadApplications()
    } catch (error) {
      setApplicationMessage(error.message || 'Could not reject the application.')
    } finally {
      setProcessingApplicationId(null)
    }
  }

  async function addTimetable(event) {
    event.preventDefault()
    setSavingTimetable(true)
    setTimetableMessage('')

    try {
      const response = await fetch('/api/timetables', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(timetableForm),
      })

      if (!response.ok) {
        throw new Error('Failed to save timetable')
      }

      const savedRecord = await response.json()

      setTimetableRecords(previous => [...previous, savedRecord])
      setTimetableForm({
        grade: '',
        day: '',
        subject: '',
        teacher: '',
        startTime: '',
        endTime: '',
      })
      setTimetableMessage('Timetable saved successfully!')
    } catch (error) {
      setTimetableMessage('Could not save timetable. Please check the backend connection.')
    } finally {
      setSavingTimetable(false)
    }
  }

  function addStudent(event) {
    event.preventDefault()
    if (!studentName.trim()) return

    setStudents(previous => [...previous, {
      id: `VN${String(previous.length + 1).padStart(3, '0')}`,
      name: studentName.trim(),
      grade: studentGrade,
      section: 'A',
      parent: parentName.trim() || 'Not provided',
      status: 'Active',
    }])

    setStudentName('')
    setParentName('')
    setShowStudentForm(false)
  }

  function addTeacher(event) {
    event.preventDefault()
    if (!teacherName.trim() || !teacherSubject.trim()) return

    setTeachers(previous => [...previous, {
      id: `T${String(previous.length + 1).padStart(3, '0')}`,
      name: teacherName.trim(),
      subject: teacherSubject.trim(),
      department: teacherDepartment.trim() || 'General',
      phone: teacherPhone.trim() || 'Not provided',
      status: 'Active',
    }])

    setTeacherName('')
    setTeacherSubject('')
    setTeacherDepartment('')
    setTeacherPhone('')
    setShowTeacherForm(false)
  }

  function markAttendance(studentId, status) {
    setAttendance(previous => ({
      ...previous,
      [attendanceDate]: {
        ...(previous[attendanceDate] || {}),
        [studentId]: status,
      },
    }))
  }

  function recordFeePayment(recordId) {
    setFeeRecords(previous => previous.map(record =>
      record.id === recordId ? { ...record, paid: record.amount } : record
    ))
  }

  const presentCount = students.filter(student => attendance[attendanceDate]?.[student.id] === 'Present').length
  const absentCount = students.filter(student => attendance[attendanceDate]?.[student.id] === 'Absent').length
  const paidTotal = feeRecords.reduce((sum, record) => sum + record.paid, 0)
  const dueTotal = feeRecords.reduce((sum, record) => sum + Math.max(record.amount - record.paid, 0), 0)
  const collectedTotal = feeRecords.reduce((sum, record) => sum + record.paid, 0)
  const currency = amount => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

  return (
    <div className="school-app">
      <aside className="school-sidebar">
        <div className="school-brand">
          <div className="school-logo">VN</div>
          <div><h2>Craftvoy</h2><span>School Management</span></div>
        </div>

        <p className="school-nav-label">MAIN MENU</p>
        <nav className="school-nav">
          {menu.map(([icon, label]) => (
            <button
              key={label}
              className={`school-nav-item ${active === label ? 'selected' : ''}`}
              onClick={() => {
                setActive(label)
                setSearch('')
                setApplicationMessage('')
              }}
            >
              <span className="school-nav-icon">{icon}</span>
              <span>{label}</span>
              {label === 'Students & Parents' && <small>{students.length}</small>}
              {label === 'Teachers' && <small>{teachers.length}</small>}
              {label === 'Applications' && applications.length > 0 && <small>{applications.length}</small>}
            </button>
          ))}
        </nav>

        <div className="school-sidebar-bottom">
          <div className="school-help-icon">?</div>
          <div><strong>Need help?</strong><p>Contact school support</p></div>
        </div>

        <button className="school-logout" onClick={() => {
          sessionStorage.removeItem('schoolUser')
          window.location.href = '/'
        }}>↪ &nbsp; Log out</button>
      </aside>

      <main className="school-main">
        <header className="school-topbar">
          <div><p className="school-breadcrumb">School Portal / Admin</p><h1>{active}</h1></div>
          <div className="school-top-actions">
            <span className="school-date">{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            <button className="school-notification" aria-label="Notifications" onClick={() => window.alert('You are all caught up!')}>♧</button>
            <div className="school-avatar">A</div>
            <div className="school-admin-info"><strong>School Admin</strong><span>Administrator</span></div>
          </div>
        </header>

        {active === 'Overview' && (
          <>
            <section className="school-welcome">
              <div>
                <span className="school-eyebrow">ADMINISTRATION OVERVIEW</span>
                <h2>Welcome back, Admin! 👋</h2>
                <p>Here’s what’s happening at CraftVoy today.</p>
              </div>
              <div className="school-welcome-art">🎓</div>
            </section>

            <section className="school-stat-grid">
              <article className="school-stat-card">
                <div className="school-stat-heading"><span>Total Students</span><i>♙</i></div>
                <strong>{students.length.toLocaleString('en-IN')}</strong>
                <p><b>Demo data</b> in this session</p>
                <div className="school-mini-bar"><span style={{ width: '78%' }} /></div>
              </article>
              <article className="school-stat-card">
                <div className="school-stat-heading"><span>Total Teachers</span><i>♧</i></div>
                <strong>{teachers.length.toLocaleString('en-IN')}</strong>
                <p><b>Demo data</b> in this session</p>
                <div className="school-mini-bar"><span style={{ width: '65%' }} /></div>
              </article>
              <article className="school-stat-card">
                <div className="school-stat-heading"><span>Present Today</span><i>✓</i></div>
                <strong>{presentCount}/{students.length}</strong>
                <p><b>{students.length ? Math.round(presentCount / students.length * 100) : 0}%</b> marked present</p>
                <div className="school-mini-bar"><span style={{ width: `${students.length ? presentCount / students.length * 100 : 0}%` }} /></div>
              </article>
              <article className="school-stat-card">
                <div className="school-stat-heading"><span>Fees Collected</span><i>₹</i></div>
                <strong>{currency(collectedTotal)}</strong>
                <p><b>Demo records</b> only</p>
                <div className="school-mini-bar"><span style={{ width: `${paidTotal + dueTotal ? paidTotal / (paidTotal + dueTotal) * 100 : 0}%` }} /></div>
              </article>
            </section>

            <section className="school-content-grid">
              <article className="school-panel">
                <div className="school-panel-heading">
                  <div><h3>Student Attendance</h3><p>Today's attendance marks</p></div>
                  <span className="school-tag">{attendanceDate}</span>
                </div>
                <div className="school-overview-row"><span className="overview-icon green">✓</span><div><strong>{presentCount}</strong><p>Present</p></div></div>
                <div className="school-overview-row"><span className="overview-icon purple">×</span><div><strong>{absentCount}</strong><p>Absent</p></div></div>
                <p className="school-muted-note">Use the Attendance menu to record student attendance.</p>
              </article>

              <article className="school-panel">
                <div className="school-panel-heading"><div><h3>School Overview</h3><p>Current demo records</p></div></div>
                <div className="school-overview-row"><span className="overview-icon blue">♙</span><div><strong>{students.length}</strong><p>Registered students</p></div></div>
                <div className="school-overview-row"><span className="overview-icon purple">♧</span><div><strong>{teachers.length}</strong><p>Teaching staff</p></div></div>
                <div className="school-overview-row"><span className="overview-icon green">₹</span><div><strong>{currency(dueTotal)}</strong><p>Outstanding demo fees</p></div></div>
              </article>
            </section>
          </>
        )}

        {active === 'Applications' && (
          <section className="school-panel school-students-panel">
            <div className="school-panel-heading">
              <div>
                <h3>Pending Applications</h3>
                <p>Review new account requests and assign an appropriate role.</p>
              </div>
              <button
                className="school-primary-button"
                onClick={loadApplications}
                disabled={loadingApplications}
              >
                {loadingApplications ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>

            {applicationMessage && <p role="status">{applicationMessage}</p>}
            {loadingApplications && <p>Loading applications...</p>}

            {!loadingApplications && applications.length === 0 && (
              <p>No pending applications found.</p>
            )}

            {applications.length > 0 && (
              <div className="school-table-wrap">
                <table className="school-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Application type</th>
                      <th>Assign role</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map(application => {
                      const roles = roleOptions[application.onboardingType] || []
                      const isProcessing = processingApplicationId === application.id

                      return (
                        <tr key={application.id}>
                          <td>{application.fullName || '—'}</td>
                          <td>{application.username || '—'}</td>
                          <td>{application.email || '—'}</td>
                          <td>{application.onboardingType || '—'}</td>
                          <td>
                            <select
                              value={applicationRoles[application.id] || ''}
                              onChange={event =>
                                setApplicationRoles(previous => ({
                                  ...previous,
                                  [application.id]: event.target.value,
                                }))
                              }
                              disabled={isProcessing}
                            >
                              <option value="">Select role</option>
                              {roles.map(role => (
                                <option key={role} value={role}>{role}</option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <button
                              className="school-primary-button"
                              onClick={() => approveApplication(application)}
                              disabled={isProcessing}
                            >
                              {isProcessing ? 'Processing...' : 'Approve'}
                            </button>
                            {' '}
                            <button
                              onClick={() => rejectApplication(application)}
                              disabled={isProcessing}
                            >
                              Reject
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {active === 'Students & Parents' && (
          <section className="school-panel school-students-panel">
            <div className="school-panel-heading">
              <div><h3>Students & Parents</h3><p>Manage student records and parent details</p></div>
              <button className="school-primary-button" onClick={() => setShowStudentForm(!showStudentForm)}>+ Add Student</button>
            </div>

            {showStudentForm && (
              <form className="school-add-form" onSubmit={addStudent}>
                <label>Student name<input value={studentName} onChange={e => setStudentName(e.target.value)} required placeholder="Enter student name" /></label>
                <label>Parent name<input value={parentName} onChange={e => setParentName(e.target.value)} placeholder="Enter parent name" /></label>
                <label>Grade<select value={studentGrade} onChange={e => setStudentGrade(e.target.value)}>{['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12'].map(grade => <option key={grade}>{grade}</option>)}</select></label>
                <button className="school-primary-button" type="submit">Save demo record</button>
              </form>
            )}

            <div className="school-search-row"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search student, ID or parent..." /><span>{visibleStudents.length} records</span></div>
            <div className="school-table-wrap">
              <table className="school-table">
                <thead><tr><th>Student ID</th><th>Student</th><th>Grade</th><th>Parent / Guardian</th><th>Status</th></tr></thead>
                <tbody>
                  {visibleStudents.map(student => (
                    <tr key={student.id}>
                      <td>{student.id}</td><td><strong>{student.name}</strong></td><td>{student.grade} - {student.section}</td><td>{student.parent}</td>
                      <td><span className={`school-status ${student.status === 'Active' ? 'active' : 'pending'}`}>{student.status}</span></td>
                    </tr>
                  ))}
                  {visibleStudents.length === 0 && <tr><td colSpan="5">No matching students found.</td></tr>}
                </tbody>
              </table>
            </div>
            <p className="school-demo-warning">Demo records only — changes are not saved to PostgreSQL yet.</p>
          </section>
        )}

        {active === 'Teachers' && (
          <section className="school-panel school-students-panel">
            <div className="school-panel-heading">
              <div><h3>Teacher Directory</h3><p>Manage teacher contact and department details</p></div>
              <button className="school-primary-button" onClick={() => setShowTeacherForm(!showTeacherForm)}>+ Add Teacher</button>
            </div>

            {showTeacherForm && (
              <form className="school-add-form" onSubmit={addTeacher}>
                <label>Teacher name<input value={teacherName} onChange={e => setTeacherName(e.target.value)} required placeholder="Enter teacher name" /></label>
                <label>Subject<input value={teacherSubject} onChange={e => setTeacherSubject(e.target.value)} required placeholder="e.g. Mathematics" /></label>
                <label>Department<input value={teacherDepartment} onChange={e => setTeacherDepartment(e.target.value)} placeholder="e.g. Science" /></label>
                <label>Phone<input value={teacherPhone} onChange={e => setTeacherPhone(e.target.value)} placeholder="Contact number" /></label>
                <button className="school-primary-button" type="submit">Save demo teacher</button>
              </form>
            )}

            <div className="school-search-row"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search teacher, ID, subject..." /><span>{visibleTeachers.length} records</span></div>
            <div className="school-table-wrap">
              <table className="school-table">
                <thead><tr><th>Teacher ID</th><th>Name</th><th>Subject</th><th>Department</th><th>Phone</th><th>Status</th></tr></thead>
                <tbody>
                  {visibleTeachers.map(teacher => (
                    <tr key={teacher.id}>
                      <td>{teacher.id}</td><td><strong>{teacher.name}</strong></td><td>{teacher.subject}</td><td>{teacher.department}</td><td>{teacher.phone}</td>
                      <td><span className={`school-status ${teacher.status === 'Active' ? 'active' : 'pending'}`}>{teacher.status}</span></td>
                    </tr>
                  ))}
                  {visibleTeachers.length === 0 && <tr><td colSpan="6">No matching teachers found.</td></tr>}
                </tbody>
              </table>
            </div>
            <p className="school-demo-warning">Demo records only — changes are not saved to PostgreSQL yet.</p>
          </section>
        )}

        {active === 'Attendance' && (
          <section className="school-panel school-students-panel">
            <div className="school-panel-heading">
              <div><h3>Daily Attendance</h3><p>Mark each student's attendance for a selected date</p></div>
              <label>Attendance date<input type="date" value={attendanceDate} onChange={e => setAttendanceDate(e.target.value)} /></label>
            </div>
            <div className="school-overview-row"><span className="overview-icon green">✓</span><div><strong>{presentCount}</strong><p>Present</p></div><span className="overview-percent">{students.length ? Math.round(presentCount / students.length * 100) : 0}%</span></div>
            <div className="school-overview-row"><span className="overview-icon purple">×</span><div><strong>{absentCount}</strong><p>Absent</p></div><span className="overview-percent">{students.length ? Math.round(absentCount / students.length * 100) : 0}%</span></div>
            <div className="school-table-wrap">
              <table className="school-table">
                <thead><tr><th>Student ID</th><th>Student</th><th>Class</th><th>Mark attendance</th></tr></thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.id}>
                      <td>{student.id}</td><td><strong>{student.name}</strong></td><td>{student.grade} - {student.section}</td>
                      <td><select value={attendance[attendanceDate]?.[student.id] || ''} onChange={e => e.target.value && markAttendance(student.id, e.target.value)}><option value="">Not marked</option><option value="Present">Present</option><option value="Absent">Absent</option></select></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="school-demo-warning">Attendance is stored in this browser session only, not in PostgreSQL.</p>
          </section>
        )}

        {active === 'Fees' && (
          <section className="school-panel school-students-panel">
            <div className="school-panel-heading"><div><h3>Fee Management</h3><p>Review fee payments and outstanding balances</p></div></div>
            <section className="school-stat-grid">
              <article className="school-stat-card"><div className="school-stat-heading"><span>Total billed</span><i>₹</i></div><strong>{currency(feeRecords.reduce((sum, r) => sum + r.amount, 0))}</strong></article>
              <article className="school-stat-card"><div className="school-stat-heading"><span>Collected</span><i>✓</i></div><strong>{currency(paidTotal)}</strong></article>
              <article className="school-stat-card"><div className="school-stat-heading"><span>Outstanding</span><i>!</i></div><strong>{currency(dueTotal)}</strong></article>
            </section>
            <div className="school-search-row"><input value={feeSearch} onChange={e => setFeeSearch(e.target.value)} placeholder="Search student or fee ID..." /><span>{filteredFees.length} records</span></div>
            <div className="school-table-wrap">
              <table className="school-table">
                <thead><tr><th>Fee ID</th><th>Student</th><th>Class</th><th>Amount</th><th>Paid</th><th>Balance</th><th>Due date</th><th>Action</th></tr></thead>
                <tbody>
                  {filteredFees.map(record => (
                    <tr key={record.id}>
                      <td>{record.id}</td><td><strong>{record.student}</strong></td><td>{record.grade}</td><td>{currency(record.amount)}</td><td>{currency(record.paid)}</td><td>{currency(Math.max(record.amount - record.paid, 0))}</td><td>{record.dueDate}</td>
                      <td>{record.paid >= record.amount ? <span className="school-status active">Paid</span> : <button className="school-primary-button" onClick={() => recordFeePayment(record.id)}>Mark paid</button>}</td>
                    </tr>
                  ))}
                  {filteredFees.length === 0 && <tr><td colSpan="8">No matching fee records found.</td></tr>}
                </tbody>
              </table>
            </div>
            <p className="school-demo-warning">Sample fee data only. “Mark paid” is a demo action and does not process real payments or update PostgreSQL.</p>
          </section>
        )}

        {active === 'Reports' && (
          <section className="school-panel school-students-panel">
            <div className="school-panel-heading"><div><h3>School Reports</h3><p>Summary based on the current demo records</p></div><button className="school-primary-button" onClick={() => window.print()}>Print report</button></div>
            <section className="school-stat-grid">
              <article className="school-stat-card"><div className="school-stat-heading"><span>Students</span><i>♙</i></div><strong>{students.length}</strong><p>Student records in session</p></article>
              <article className="school-stat-card"><div className="school-stat-heading"><span>Teachers</span><i>♧</i></div><strong>{teachers.length}</strong><p>Teacher records in session</p></article>
              <article className="school-stat-card"><div className="school-stat-heading"><span>Present today</span><i>✓</i></div><strong>{presentCount}</strong><p>Attendance marks</p></article>
              <article className="school-stat-card"><div className="school-stat-heading"><span>Fees outstanding</span><i>₹</i></div><strong>{currency(dueTotal)}</strong><p>Sample balances</p></article>
            </section>
            <h3>Attendance detail — {attendanceDate}</h3>
            <div className="school-table-wrap">
              <table className="school-table">
                <thead><tr><th>Student</th><th>Attendance</th></tr></thead>
                <tbody>{students.map(student => <tr key={student.id}><td>{student.name}</td><td>{attendance[attendanceDate]?.[student.id] || 'Not marked'}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="school-demo-warning">Reports reflect demo data held in this session and are not official school reports.</p>
          </section>
        )}

        {active === 'Timetable' && (
          <section className="school-panel school-students-panel">
            <div className="school-panel-heading">
              <div><h3>Timetable Management</h3><p>Create a class timetable</p></div>
            </div>

            <form className="school-add-form" onSubmit={addTimetable}>
              <label>
                Class
                <select required value={timetableForm.grade} onChange={e => setTimetableForm({ ...timetableForm, grade: e.target.value })}>
                  <option value="">Select class</option>
                  {Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`).map(grade => <option key={grade} value={grade}>{grade}</option>)}
                </select>
              </label>
              <label>
                Day
                <select required value={timetableForm.day} onChange={e => setTimetableForm({ ...timetableForm, day: e.target.value })}>
                  <option value="">Select day</option>
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => <option key={day} value={day}>{day}</option>)}
                </select>
              </label>
              <label>Subject<input required value={timetableForm.subject} onChange={e => setTimetableForm({ ...timetableForm, subject: e.target.value })} placeholder="e.g. Mathematics" /></label>
              <label>Teacher<input required value={timetableForm.teacher} onChange={e => setTimetableForm({ ...timetableForm, teacher: e.target.value })} placeholder="Enter teacher name" /></label>
              <label>Start time<input type="time" required value={timetableForm.startTime} onChange={e => setTimetableForm({ ...timetableForm, startTime: e.target.value })} /></label>
              <label>End time<input type="time" required value={timetableForm.endTime} onChange={e => setTimetableForm({ ...timetableForm, endTime: e.target.value })} /></label>
              <button className="school-primary-button" type="submit" disabled={savingTimetable}>
                {savingTimetable ? 'Saving...' : 'Add Timetable Entry'}
              </button>
              {timetableMessage && <p role="status">{timetableMessage}</p>}
            </form>

            <div className="school-table-wrap" style={{ marginTop: 24 }}>
              <h3>Saved Timetable Entries</h3>
              {timetableRecords.length === 0 ? (
                <p>No entries added in this session yet.</p>
              ) : (
                <table className="school-table">
                  <thead><tr><th>Class</th><th>Day</th><th>Subject</th><th>Teacher</th><th>Start Time</th><th>End Time</th></tr></thead>
                  <tbody>
                    {timetableRecords.map(record => (
                      <tr key={record.id}>
                        <td>{record.grade}</td><td>{record.day}</td><td>{record.subject}</td><td>{record.teacher}</td><td>{record.startTime}</td><td>{record.endTime}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        )}

        {active === 'Announcements' && (
          <section className="school-panel school-students-panel">
            <div className="school-panel-heading">
              <div><h3>Announcements Management</h3><p>Share updates with students</p></div>
            </div>
            <p>Announcement management form will be added here.</p>
          </section>
        )}

        {active === 'Settings' && (
          <section className="school-panel school-students-panel">
            <div className="school-panel-heading"><div><h3>School Settings</h3><p>Edit the school details shown in this demo</p></div></div>
            <form className="school-add-form" onSubmit={event => { event.preventDefault(); setSettingsSaved(true) }}>
              <label>School name<input value={schoolName} onChange={e => { setSchoolName(e.target.value); setSettingsSaved(false) }} required /></label>
              <label>School address<input value={schoolAddress} onChange={e => { setSchoolAddress(e.target.value); setSettingsSaved(false) }} required /></label>
              <label>Academic year<input value={academicYear} onChange={e => { setAcademicYear(e.target.value); setSettingsSaved(false) }} required /></label>
              <button className="school-primary-button" type="submit">Save settings</button>
              {settingsSaved && <p role="status">Settings saved for this session.</p>}
            </form>
            <p className="school-demo-warning">These settings are kept in React state only; they are not saved to the server or PostgreSQL.</p>
          </section>
        )}

        <footer className="school-footer">
          <span>© {new Date().getFullYear()} {schoolName || 'CraftVoy'}</span>
          <span>Powered by CraftVoy</span>
        </footer>
      </main>
    </div>
  )
}

export default AdminDashboard