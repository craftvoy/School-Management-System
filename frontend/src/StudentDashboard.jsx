
import { useEffect, useState } from 'react'
const curriculum = [
  {
    name: 'Tamil',
    icon: '📖',
    color: '#fff0e8',
    description: 'Language, literature and grammar',
    terms: [
      {
        name: 'Term 1',
        units: [
          {
            name: 'Unit 1 — Language and Literature',
            chapters: [
              { title: 'Reading and Comprehension', type: 'Reading' },
              { title: 'Poetry and Prose', type: 'Literature' },
              { title: 'Tamil Grammar Basics', type: 'Grammar' },
            ],
          },
          {
            name: 'Unit 2 — Writing Skills',
            chapters: [
              { title: 'Paragraph Writing', type: 'Writing' },
              { title: 'Vocabulary Practice', type: 'Practice' },
            ],
          },
        ],
      },
      {
        name: 'Term 2',
        units: [
          {
            name: 'Unit 3 — Literature',
            chapters: [
              { title: 'Story Reading', type: 'Literature' },
              { title: 'Poetry Appreciation', type: 'Literature' },
            ],
          },
        ],
      },
      {
        name: 'Term 3',
        units: [
          {
            name: 'Unit 4 — Revision',
            chapters: [
              { title: 'Grammar Revision', type: 'Revision' },
              { title: 'Writing Practice', type: 'Practice' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'English',
    icon: '🔤',
    color: '#eaf2ff',
    description: 'Reading, writing and communication',
    terms: [
      {
        name: 'Term 1',
        units: [
          {
            name: 'Unit 1 — Reading',
            chapters: [
              { title: 'Reading Comprehension', type: 'Reading' },
              { title: 'Prose and Poetry', type: 'Literature' },
            ],
          },
          {
            name: 'Unit 2 — Language Skills',
            chapters: [
              { title: 'Parts of Speech', type: 'Grammar' },
              { title: 'Sentence Formation', type: 'Grammar' },
              { title: 'Paragraph Writing', type: 'Writing' },
            ],
          },
        ],
      },
      {
        name: 'Term 2',
        units: [
          {
            name: 'Unit 3 — Communication',
            chapters: [
              { title: 'Letter Writing', type: 'Writing' },
              { title: 'Vocabulary Building', type: 'Practice' },
            ],
          },
        ],
      },
      {
        name: 'Term 3',
        units: [
          {
            name: 'Unit 4 — Revision',
            chapters: [
              { title: 'Grammar Revision', type: 'Revision' },
              { title: 'Reading Practice', type: 'Practice' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Mathematics',
    icon: '📐',
    color: '#e9f8ef',
    description: 'Numerical skills and problem-solving',
    terms: [
      {
        name: 'Term 1',
        units: [
          {
            name: 'Unit 1 — Number Systems',
            chapters: [
              { title: 'Numbers and Place Value', type: 'Concept' },
              { title: 'Basic Arithmetic', type: 'Practice' },
            ],
          },
          {
            name: 'Unit 2 — Mathematical Operations',
            chapters: [
              { title: 'Fractions and Decimals', type: 'Concept' },
              { title: 'Word Problems', type: 'Practice' },
            ],
          },
        ],
      },
      {
        name: 'Term 2',
        units: [
          {
            name: 'Unit 3 — Geometry',
            chapters: [
              { title: 'Lines and Angles', type: 'Concept' },
              { title: 'Shapes and Properties', type: 'Practice' },
            ],
          },
        ],
      },
      {
        name: 'Term 3',
        units: [
          {
            name: 'Unit 4 — Revision',
            chapters: [
              { title: 'Mixed Problems', type: 'Practice' },
              { title: 'Revision Exercises', type: 'Revision' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Science',
    icon: '🔬',
    color: '#fff5df',
    description: 'Scientific concepts and discoveries',
    terms: [
      {
        name: 'Term 1',
        units: [
          {
            name: 'Unit 1 — Scientific Foundations',
            chapters: [
              { title: 'Introduction to Science', type: 'Concept' },
              { title: 'Observation and Experiments', type: 'Activity' },
            ],
          },
          {
            name: 'Unit 2 — Natural World',
            chapters: [
              { title: 'Living and Non-living Things', type: 'Concept' },
              { title: 'Plants and Animals', type: 'Concept' },
            ],
          },
        ],
      },
      {
        name: 'Term 2',
        units: [
          {
            name: 'Unit 3 — Physical World',
            chapters: [
              { title: 'Matter and Materials', type: 'Concept' },
              { title: 'Force and Motion', type: 'Concept' },
            ],
          },
        ],
      },
      {
        name: 'Term 3',
        units: [
          {
            name: 'Unit 4 — Revision and Activities',
            chapters: [
              { title: 'Science Activities', type: 'Activity' },
              { title: 'Concept Revision', type: 'Revision' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Social Science',
    icon: '🌍',
    color: '#f2eaff',
    description: 'History, geography and civics',
    terms: [
      {
        name: 'Term 1',
        units: [
          {
            name: 'Unit 1 — History',
            chapters: [
              { title: 'Understanding the Past', type: 'Reading' },
              { title: 'Historical Sources', type: 'Concept' },
            ],
          },
          {
            name: 'Unit 2 — Geography',
            chapters: [
              { title: 'Maps and Directions', type: 'Activity' },
              { title: 'Earth and Environment', type: 'Concept' },
            ],
          },
        ],
      },
      {
        name: 'Term 2',
        units: [
          {
            name: 'Unit 3 — Civics',
            chapters: [
              { title: 'Community and Society', type: 'Concept' },
              { title: 'Rights and Responsibilities', type: 'Reading' },
            ],
          },
        ],
      },
      {
        name: 'Term 3',
        units: [
          {
            name: 'Unit 4 — Revision',
            chapters: [
              { title: 'History Revision', type: 'Revision' },
              { title: 'Geography Revision', type: 'Revision' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Computer Science',
    icon: '💻',
    color: '#e5f7fa',
    description: 'Digital literacy and computing',
    terms: [
      {
        name: 'Term 1',
        units: [
          {
            name: 'Unit 1 — Computer Fundamentals',
            chapters: [
              { title: 'Introduction to Computers', type: 'Concept' },
              { title: 'Hardware and Software', type: 'Concept' },
            ],
          },
          {
            name: 'Unit 2 — Digital Skills',
            chapters: [
              { title: 'Files and Folders', type: 'Activity' },
              { title: 'Internet Safety', type: 'Reading' },
            ],
          },
        ],
      },
      {
        name: 'Term 2',
        units: [
          {
            name: 'Unit 3 — Computational Thinking',
            chapters: [
              { title: 'Algorithms and Flowcharts', type: 'Concept' },
              { title: 'Introduction to Coding', type: 'Practice' },
            ],
          },
        ],
      },
      {
        name: 'Term 3',
        units: [
          {
            name: 'Unit 4 — Practical Learning',
            chapters: [
              { title: 'Basic Coding Exercises', type: 'Practice' },
              { title: 'Mini Project', type: 'Activity' },
            ],
          },
        ],
      },
    ],
  },
]

const menuItems = [
  { name: 'Dashboard', icon: '⌂' },
  { name: 'My Profile', icon: '♙' },
  { name: 'My Courses', icon: '▤' },
  { name: 'Syllabus', icon: '▥' },
  { name: 'Study Materials', icon: '▧' },
  { name: 'Timetable', icon: '▦' },
  { name: 'Assignments', icon: '✎' },
  { name: 'Marks', icon: '▥' },
  { name: 'Attendance', icon: '✓' },
  { name: 'Announcements', icon: '⚑' },
]

const demoAttendance = [
  { date: '2026-10-19', day: 'Monday', status: 'Present' },
  { date: '2026-10-20', day: 'Tuesday', status: 'Present' },
  { date: '2026-10-21', day: 'Wednesday', status: 'Absent' },
  { date: '2026-10-22', day: 'Thursday', status: 'Present' },
  { date: '2026-10-23', day: 'Friday', status: 'Present' },
]

const demoMarks = [
  { subject: 'Tamil', exam: 'Unit Test 1', obtained: 42, maximum: 50 },
  { subject: 'English', exam: 'Unit Test 1', obtained: 40, maximum: 50 },
  { subject: 'Mathematics', exam: 'Unit Test 1', obtained: 46, maximum: 50 },
  { subject: 'Science', exam: 'Unit Test 1', obtained: 43, maximum: 50 },
  { subject: 'Social Science', exam: 'Unit Test 1', obtained: 41, maximum: 50 },
]

const demoMaterials = [
  {
    id: 1,
    subject: 'Tamil',
    title: 'Tamil Class Notes',
    type: 'PDF',
    file: '/materials/10_Tamil_Sample_Practice.pdf',
  },
  {
    id: 2,
    subject: 'English',
    title: 'English Grammar Worksheet',
    type: 'PDF',
    file: '/materials/10_English_Sample_Practice.pdf',
  },
  {
    id: 3,
    subject: 'Mathematics',
    title: 'Mathematics Practice Worksheet',
    type: 'PDF',
    file: '/materials/10_Mathematics_Sample_Practice.pdf',
  },
  {
    id: 4,
    subject: 'Science',
    title: 'Science Study Notes',
    type: 'PDF',
    file: '/materials/10_Science_Sample_Practice.pdf',
  },
  {
    id: 5,
    subject: 'Social Science',
    title: 'Social Science Sample Practice',
    type: 'PDF',
    file: '/materials/10_Social_Science_Sample_Practice.pdf',
  },
]

const demoAssignments = [
  {
    id: 1,
    subject: 'Tamil',
    title: 'Write a paragraph in Tamil',
    description: 'Complete the paragraph writing exercise in your notebook.',
    dueDate: '2026-10-28',
  },
  {
    id: 2,
    subject: 'English',
    title: 'Grammar Worksheet',
    description: 'Complete the parts of speech exercises.',
    dueDate: '2026-10-29',
  },
  {
    id: 3,
    subject: 'Mathematics',
    title: 'Fractions Practice',
    description: 'Solve 10 fraction problems.',
    dueDate: '2026-10-30',
  },
]

const tableStyles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    background: '#fff',
    fontSize: '13px',
  },
  cell: {
    padding: '13px 12px',
    borderBottom: '1px solid #e7ebf2',
    textAlign: 'left',
    whiteSpace: 'nowrap',
  },
}

export default function StudentDashboard() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [timetableRecords, setTimetableRecords] = useState([])
const [timetableMessage, setTimetableMessage] = useState('')
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [selectedTerm, setSelectedTerm] = useState('Term 1')
  const [selectedChapter, setSelectedChapter] = useState(null)
  const [completed, setCompleted] = useState({})
  const [search, setSearch] = useState('')
  const [assignmentStatus, setAssignmentStatus] = useState({})
  const [submissionFiles, setSubmissionFiles] = useState({})
  const [materialSearch, setMaterialSearch] = useState('')

  let user = {}
  try {
    user = JSON.parse(sessionStorage.getItem('schoolUser') || '{}')
  } catch {
    user = {}
  }

  const allChapters = curriculum.flatMap((subject) =>
    subject.terms.flatMap((term) =>
      term.units.flatMap((unit) =>
        unit.chapters.map((chapter) => ({
          ...chapter,
          subject: subject.name,
          term: term.name,
          unit: unit.name,
        })),
      ),
    ),
  )

  const completedCount = allChapters.filter(
    (chapter) => completed[`${chapter.subject}-${chapter.title}`],
  ).length

  const attendancePresent = demoAttendance.filter(
    (record) => record.status === 'Present',
  ).length

  const attendanceAbsent = demoAttendance.filter(
    (record) => record.status === 'Absent',
  ).length

  const attendancePercentage = demoAttendance.length
    ? Math.round((attendancePresent / demoAttendance.length) * 100)
    : 0

  const marksTotal = demoMarks.reduce(
    (total, mark) => total + mark.obtained,
    0,
  )

  const marksMaximum = demoMarks.reduce(
    (total, mark) => total + mark.maximum,
    0,
  )

  function openSubject(subject) {
    setSelectedSubject(subject)
    setSelectedTerm('Term 1')
    setSelectedChapter(null)
    setActivePage('Syllabus')
  }

  function toggleComplete(chapter) {
    const key = `${selectedSubject.name}-${chapter.title}`
    setCompleted((previous) => ({
      ...previous,
      [key]: !previous[key],
    }))
  }

  function logout() {
    sessionStorage.removeItem('schoolUser')
    window.location.href = '/'
  }

  function renderSubjectCards() {
    const filtered = curriculum.filter((subject) =>
      subject.name.toLowerCase().includes(search.toLowerCase()),
    )

    return (
      <div className="subject-grid">
        {filtered.map((subject) => {
          const count = subject.terms.reduce(
            (sum, term) =>
              sum +
              term.units.reduce(
                (unitSum, unit) => unitSum + unit.chapters.length,
                0,
              ),
            0,
          )

          return (
            <button
              className="subject-card"
              key={subject.name}
              onClick={() => openSubject(subject)}
            >
              <span
                className="subject-icon"
                style={{ background: subject.color }}
              >
                {subject.icon}
              </span>
              <h3>{subject.name}</h3>
              <p>{subject.description}</p>
              <span className="subject-meta">
                {subject.terms.length} terms · {count} sample chapters
              </span>
              <span className="subject-link">Explore syllabus →</span>
            </button>
          )
        })}
        {filtered.length === 0 && <p>No subjects match your search.</p>}
      </div>
    )
  }

  function renderSyllabus() {
    if (!selectedSubject) {
      return (
        <>
          <div className="section-intro">
            <span className="eyebrow">CURRICULUM</span>
            <h2>Subjects & Syllabus</h2>
            <p>Select a subject to explore terms, units, and chapters.</p>
          </div>

          <input
            className="search-box"
            placeholder="Search subjects..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {renderSubjectCards()}
        </>
      )
    }

    const term = selectedSubject.terms.find(
      (item) => item.name === selectedTerm,
    )

    return (
      <>
        <button
          className="back-button"
          onClick={() => {
            setSelectedSubject(null)
            setSelectedChapter(null)
          }}
        >
          ← All subjects
        </button>

        <div className="subject-banner">
          <span
            className="subject-icon large"
            style={{ background: selectedSubject.color }}
          >
            {selectedSubject.icon}
          </span>
          <div>
            <span className="eyebrow">SUBJECT SYLLABUS</span>
            <h2>{selectedSubject.name}</h2>
            <p>{selectedSubject.description}</p>
          </div>
        </div>

        <div className="term-tabs">
          {selectedSubject.terms.map((item) => (
            <button
              key={item.name}
              className={
                selectedTerm === item.name ? 'term-tab active' : 'term-tab'
              }
              onClick={() => {
                setSelectedTerm(item.name)
                setSelectedChapter(null)
              }}
            >
              {item.name}
            </button>
          ))}
        </div>

        {term?.units.map((unit) => (
          <section className="unit-card" key={unit.name}>
            <h3>{unit.name}</h3>

            {unit.chapters.map((chapter, index) => {
              const key = `${selectedSubject.name}-${chapter.title}`
              const isComplete = Boolean(completed[key])

              return (
                <div className="chapter-row" key={chapter.title}>
                  <span className="chapter-number">
                    {isComplete ? '✓' : String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="chapter-info">
                    <strong>{chapter.title}</strong>
                    <span>{chapter.type}</span>
                  </div>

                  <button
                    className="small-button"
                    onClick={() => setSelectedChapter(chapter)}
                  >
                    Walkthrough
                  </button>

                  <button
                    className={
                      isComplete ? 'complete-button done' : 'complete-button'
                    }
                    onClick={() => toggleComplete(chapter)}
                  >
                    {isComplete ? 'Completed' : 'Mark done'}
                  </button>
                </div>
              )
            })}
          </section>
        ))}

        {selectedChapter && (
          <section className="walkthrough-panel">
            <button
              className="close-button"
              onClick={() => setSelectedChapter(null)}
            >
              Close ✕
            </button>

            <span className="eyebrow">CHAPTER WALKTHROUGH</span>
            <h2>{selectedChapter.title}</h2>
            <p>
              Subject: <strong>{selectedSubject.name}</strong>
            </p>
            <p>
              Learning type: <strong>{selectedChapter.type}</strong>
            </p>

            <div className="lesson-note">
              <h3>Learning objectives</h3>
              <p>
                Understand the key ideas in this chapter, review the concepts
                taught by your teacher, and practice the related exercises.
              </p>

              <h3>Study steps</h3>
              <ol>
                <li>Read the chapter from your approved textbook.</li>
                <li>Write down important definitions and concepts.</li>
                <li>Review class notes and examples.</li>
                <li>Complete the exercises assigned by your teacher.</li>
              </ol>

              <p className="demo-note">
                Sample walkthrough template. Add the school's approved chapter
                explanation and materials when available.
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => toggleComplete(selectedChapter)}
            >
              {completed[
                `${selectedSubject.name}-${selectedChapter.title}`
              ]
                ? 'Mark as not completed'
                : '✓ Mark chapter as completed'}
            </button>
          </section>
        )}
      </>
    )
  }

  function renderMaterials() {
    const filteredMaterials = demoMaterials.filter((item) =>
      `${item.subject} ${item.title}`
        .toLowerCase()
        .includes(materialSearch.toLowerCase()),
    )

    return (
      <>
        <div className="section-intro">
          <span className="eyebrow">LEARNING RESOURCES</span>
          <h2>Study Materials</h2>
          <p>Find your subject-wise notes and worksheets.</p>
        </div>

        <input
          className="search-box"
          placeholder="Search subject or material..."
          value={materialSearch}
          onChange={(event) => setMaterialSearch(event.target.value)}
        />

        <div className="subject-grid">
          {filteredMaterials.map((item) => (
            <section className="unit-card" key={item.id}>
              <span className="stat-icon">📄</span>
              <p className="muted">{item.subject}</p>
              <h3>{item.title}</h3>
              <p>{item.type} study material</p>
              <a
                className="material-download"
                href={item.file}
                target="_blank"
                rel="noreferrer"
              >
                Open / Download ↗
              </a>
            </section>
          ))}
        </div>

        {filteredMaterials.length === 0 && (
          <p>No study materials match your search.</p>
        )}

        <p className="demo-note">
          Sample study materials. PDF links work when the files in
          frontend/public/materials use the filenames shown in this list.
        </p>
      </>
    )
  }

  function renderAssignments() {
    return (
      <>
        <div className="section-intro">
          <span className="eyebrow">YOUR CLASSWORK</span>
          <h2>Assignments</h2>
          <p>View instructions, deadlines, and choose your completed file.</p>
        </div>

        {demoAssignments.map((item) => (
          <section className="unit-card" key={item.id}>
            <span className="eyebrow">{item.subject}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p>
              <strong>Due date:</strong> {item.dueDate}
            </p>
            <p>
              <strong>Status: </strong>
              <span
                style={{
                  color:
                    assignmentStatus[item.id] === 'Submitted'
                      ? '#16804a'
                      : '#b7791f',
                }}
              >
                {assignmentStatus[item.id] || 'Pending'}
              </span>
            </p>

            {assignmentStatus[item.id] !== 'Submitted' && (
              <>
                <label className="file-label">
                  Select your assignment file
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={(event) =>
                      setSubmissionFiles((previous) => ({
                        ...previous,
                        [item.id]: event.target.files?.[0] || null,
                      }))
                    }
                  />
                </label>

                {submissionFiles[item.id] && (
                  <p className="muted">
                    Selected: {submissionFiles[item.id].name}
                  </p>
                )}

                <button
                  className="primary-button"
                  style={{ marginTop: 10 }}
                  disabled={!submissionFiles[item.id]}
                  onClick={() =>
                    setAssignmentStatus((previous) => ({
                      ...previous,
                      [item.id]: 'Submitted',
                    }))
                  }
                >
                  Submit Assignment
                </button>
              </>
            )}

            {assignmentStatus[item.id] === 'Submitted' && (
              <p className="demo-note">
                Demo submission marked. The file has not been uploaded to the
                school server.
              </p>
            )}
          </section>
        ))}
      </>
    )
  }

  return (
    <div className="student-app">
      <style>{`
        * { box-sizing: border-box; }
        .student-app { min-height: 100vh; display: flex; background: #0a1020; color: #edf3ff; font-family: Inter, "Segoe UI", Arial, sans-serif; }
        .student-sidebar { width: 270px; min-width: 250px; flex-shrink: 0; background: #0d1528; border-right: 1px solid #25344d; padding: 20px 14px; display: flex; flex-direction: column; }
        .school-brand { font-size: 20px; font-weight: 800; margin: 0 0 6px; color: #f3f6ff; }
        .portal-label, .eyebrow { font-size: 10px; font-weight: 800; letter-spacing: 1.6px; color: #8eb8ff; }
        .portal-label { margin: 0 0 25px; color: #6f83a6; }
        .student-sidebar nav { flex: 1; }
        .nav-button { display: flex; align-items: center; gap: 12px; width: 100%; border: 1px solid transparent; border-radius: 9px; padding: 12px; margin: 3px 0; background: transparent; color: #9aabc7; font-size: 13px; text-align: left; cursor: pointer; transition: background .18s ease, color .18s ease; }
        .nav-button:hover { background: #15233b; color: #f4f7ff; }
        .nav-button.active { border-color: #315da5; background: linear-gradient(100deg, #1b3970, #172d51); color: #dceaff; font-weight: 700; box-shadow: inset 3px 0 #5a99ff; }
        .nav-symbol { width: 20px; text-align: center; font-size: 17px; }
        .logout-button { margin-top: auto; padding: 12px; border: 1px solid #2a3a53; border-radius: 9px; text-align: left; color: #ffb9be; background: #301b28; cursor: pointer; }
        .logout-button:hover { background: #452633; }
        .student-main { flex: 1; min-width: 0; padding: 28px; }
        .topbar { display: flex; align-items: center; justify-content: space-between; gap: 15px; flex-wrap: wrap; margin-bottom: 27px; padding: 20px 24px; margin: -28px -28px 27px; background: #0d1527; border-bottom: 1px solid #1e2a40; }
        .topbar h1 { margin: 0; font-size: 27px; color: #f3f6ff; }
        .muted { color: #91a2bf; font-size: 13px; }
        .user-chip { display: flex; gap: 10px; align-items: center; }
        .user-chip strong { color: #eaf1ff; }
        .user-avatar { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 12px; border: 1px solid #34517b; background: #1b2d4b; color: #b4d0ff; font-size: 22px; }
        .welcome-banner { border: 1px solid #29466f; border-radius: 16px; padding: 30px 34px; margin-bottom: 22px; background: radial-gradient(ellipse at 83% 25%, #234d83a0 0, transparent 36%), linear-gradient(115deg, #142747, #15233b 60%, #17294b); }
        .welcome-banner h2 { margin: 13px 0 10px; font-size: 26px; color: #f6f8ff; }
        .welcome-banner p { margin: 0; color: #a9bbd8; line-height: 1.8; }
        .eyebrow { display: block; margin-bottom: 9px; }
        .section-intro { margin-bottom: 22px; }
        .section-intro h2, .subject-banner h2 { margin: 0 0 7px; font-size: 24px; color: #edf3ff; }
        .section-intro p, .subject-banner p { color: #91a2bf; margin: 0; font-size: 13px; }
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 15px; margin-bottom: 22px; }
        .stat-card, .content-panel, .subject-card, .unit-card, .walkthrough-panel { background: #111c30; color: #edf3ff; border: 1px solid #263750; border-radius: 13px; }
        .stat-card { padding: 20px; }
        .stat-icon { font-size: 23px; }
        .stat-card h3 { margin: 12px 0 5px; font-size: 24px; color: #f3f6ff; }
        .stat-card p { margin: 0; color: #91a2bf; font-size: 12px; }
        .content-panel { padding: 22px; margin-bottom: 18px; }
        .content-panel h3 { margin-top: 0; color: #edf3ff; }
        .subject-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
        .subject-card { padding: 20px; text-align: left; cursor: pointer; color: #e8efff; transition: transform .15s, box-shadow .15s, border-color .15s; }
        .subject-card:hover { transform: translateY(-2px); border-color: #3e6193; box-shadow: 0 8px 25px #00000020; background: #15243b; }
        .subject-icon { display: inline-grid; place-items: center; width: 48px; height: 48px; border-radius: 12px; font-size: 24px; margin-bottom: 12px; }
        .subject-icon.large { width: 60px; height: 60px; flex-shrink: 0; margin: 0; }
        .subject-card h3 { margin: 0 0 7px; color: #edf3ff; }
        .subject-card p { min-height: 34px; color: #91a2bf; font-size: 12px; }
        .subject-meta { display: block; font-size: 11px; color: #91a2bf; margin: 16px 0; }
        .subject-link { color: #8bb7ff; font-size: 12px; font-weight: 700; }
        .search-box { width: 100%; max-width: 380px; padding: 12px 14px; border: 1px solid #2b3a54; border-radius: 9px; margin-bottom: 20px; font-size: 13px; background: #101b2f; color: #eaf1ff; }
        .search-box::placeholder { color: #7385a5; }
        .subject-banner { display: flex; align-items: center; gap: 16px; padding: 20px; background: #111c30; color: #edf3ff; border: 1px solid #263750; border-radius: 13px; margin: 17px 0; }
        .term-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0; }
        .term-tab { border: 1px solid #2b3a54; background: #121f33; border-radius: 8px; padding: 10px 16px; color: #aebdd5; cursor: pointer; }
        .term-tab.active { background: #2863db; border-color: #417cf0; color: white; }
        .unit-card { padding: 19px; margin-bottom: 15px; }
        .unit-card h3 { margin: 0 0 14px; font-size: 15px; color: #edf3ff; }
        .chapter-row, .material-row { display: flex; align-items: center; gap: 12px; border-top: 1px solid #263750; padding: 13px 0; }
        .chapter-number { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 9px; background: #18355e; color: #8cbaff; font-size: 11px; font-weight: 700; flex-shrink: 0; }
        .chapter-info { flex: 1; min-width: 80px; }
        .chapter-info strong, .chapter-info span { display: block; }
        .chapter-info strong { font-size: 13px; color: #e8efff; }
        .chapter-info span { margin-top: 5px; color: #91a2bf; font-size: 11px; }
        .small-button, .complete-button, .back-button, .primary-button, .close-button { border-radius: 7px; padding: 9px 11px; font-size: 11px; font-weight: 700; cursor: pointer; }
        .small-button { border: 1px solid #315da5; background: #18355e; color: #a5c7ff; }
        .complete-button { border: 1px solid #2b3a54; background: #121f33; color: #aebdd5; }
        .complete-button.done { border-color: #285849; background: #14382f; color: #7be0b0; }
        .back-button { border: 0; background: transparent; color: #8bb7ff; padding-left: 0; }
        .walkthrough-panel { position: relative; padding: 24px; margin: 22px 0; }
        .walkthrough-panel h2 { margin-top: 0; color: #edf3ff; }
        .close-button { float: right; border: 0; background: #17243a; color: #b9c9e5; }
        .lesson-note { background: #0d1728; border: 1px solid #263750; color: #cbd7eb; border-radius: 10px; padding: 18px; margin: 17px 0; line-height: 1.7; font-size: 13px; }
        .lesson-note h3 { margin-bottom: 5px; color: #edf3ff; }
        .primary-button { border: 1px solid #417cf0; background: #2863db; color: white; padding: 12px 16px; }
        .primary-button:hover { background: #3778f3; }
        .demo-note { color: #ffc58b; font-size: 11px; line-height: 1.6; }
        .profile-row { padding: 13px 0; border-bottom: 1px solid #263750; font-size: 13px; color: #cbd7eb; }
        .material-download { display: inline-block; margin-top: 12px; padding: 10px 14px; border-radius: 8px; background: #2863db; color: white; text-decoration: none; font-size: 12px; font-weight: 700; }
        .material-download:hover { background: #3778f3; }
        .primary-button:disabled { opacity: 0.5; cursor: not-allowed; }
        .file-label { display: block; margin: 12px 0 6px; font-size: 13px; font-weight: 600; color: #cbd7eb; }
        .file-label input { display: block; margin-top: 8px; max-width: 100%; font-size: 12px; color: #eaf1ff; }
        @media (max-width: 760px) {
          .student-app { display: block; }
          .student-sidebar { width: 100%; min-width: 0; padding: 16px; }
          .student-sidebar nav { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .logout-button { margin-top: 12px; }
          .student-main { padding: 17px; }
          .topbar { margin: -17px -17px 22px; padding: 18px 17px; }
          .topbar h1 { font-size: 23px; }
          .chapter-row { flex-wrap: wrap; }
          .chapter-info { flex-basis: 65%; }
          .subject-banner { align-items: flex-start; }
        }
      `}</style>

      <aside className="student-sidebar">
        <h2 className="school-brand">🎓 CraftVoy</h2>
        <p className="portal-label">STUDENT LEARNING PORTAL</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={
                activePage === item.name ? 'nav-button active' : 'nav-button'
              }
              onClick={() => {
                setActivePage(item.name)
                setSelectedSubject(null)
                setSelectedChapter(null)
                setSearch('')
              }}
            >
              <span className="nav-symbol">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <button className="logout-button" onClick={logout}>
          ↪ Log out
        </button>
      </aside>

      <main className="student-main">
        <header className="topbar">
          <div>
            <h1>
              {selectedSubject && activePage === 'Syllabus'
                ? selectedSubject.name
                : activePage}
            </h1>
            <p className="muted">Your learning journey, all in one place.</p>
          </div>

          <div className="user-chip">
            <span className="user-avatar">🎓</span>
            <div>
              <strong>{user.fullName || 'Student'}</strong>
              <p className="muted">{user.email || 'Student account'}</p>
            </div>
          </div>
        </header>

        {activePage === 'Dashboard' && (
          <>
            <section className="welcome-banner">
              <span className="eyebrow">STUDENT SPACE</span>
              <h2>Welcome back, {user.fullName || 'Student'}! 👋</h2>
              <p>
                Explore your subjects, learn each chapter, and track your progress.
              </p>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <span className="stat-icon">📚</span>
                <h3>{curriculum.length}</h3>
                <p>Sample subjects</p>
              </div>
              <div className="stat-card">
                <span className="stat-icon">📖</span>
                <h3>{allChapters.length}</h3>
                <p>Sample chapters</p>
              </div>
              <div className="stat-card">
                <span className="stat-icon">✓</span>
                <h3>{completedCount}</h3>
                <p>Chapters completed this session</p>
              </div>
              <div className="stat-card">
                <span className="stat-icon">🎯</span>
                <h3>
                  {allChapters.length
                    ? Math.round((completedCount / allChapters.length) * 100)
                    : 0}%
                </h3>
                <p>Sample curriculum progress</p>
              </div>
            </section>

            <section className="content-panel">
              <h3>Explore your curriculum</h3>
              <p className="muted">
                Open a subject to view its terms, units, and chapter walkthroughs.
              </p>
              {renderSubjectCards()}
            </section>
          </>
        )}

        {activePage === 'My Profile' && (
          <section className="content-panel">
            <span className="eyebrow">PERSONAL DETAILS</span>
            <h2>My Profile</h2>
            <div className="profile-row">
              <strong>Name:</strong> {user.fullName || 'Not available'}
            </div>
            <div className="profile-row">
              <strong>Email:</strong> {user.email || 'Not available'}
            </div>
            <div className="profile-row">
              <strong>Role:</strong> {user.role || 'STUDENT'}
            </div>
            <p className="demo-note">
              Admission number and personal details will need to come from the student API.
            </p>
          </section>
        )}

        {activePage === 'My Courses' && (
          <>
            <div className="section-intro">
              <span className="eyebrow">MY LEARNING</span>
              <h2>My Courses & Subjects</h2>
              <p>Select a subject to explore its sample curriculum.</p>
            </div>
            {renderSubjectCards()}
          </>
        )}

        {activePage === 'Syllabus' && renderSyllabus()}

        {activePage === 'Study Materials' && renderMaterials()}

        {activePage === 'Attendance' && (
          <section className="content-panel">
            <span className="eyebrow">ATTENDANCE RECORD</span>
            <h2>My Attendance</h2>
            <p className="muted">
              Sample attendance data for the React UI preview only.
            </p>

            <section className="stats-grid">
              <div className="stat-card">
                <span className="stat-icon">✅</span>
                <h3>{attendancePresent}</h3>
                <p>Present</p>
              </div>
              <div className="stat-card">
                <span className="stat-icon">❌</span>
                <h3>{attendanceAbsent}</h3>
                <p>Absent</p>
              </div>
              <div className="stat-card">
                <span className="stat-icon">📊</span>
                <h3>{attendancePercentage}%</h3>
                <p>Sample attendance</p>
              </div>
            </section>

            <h3>Recent Attendance</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyles.table}>
                <thead>
                  <tr>
                    <th style={tableStyles.cell}>Date</th>
                    <th style={tableStyles.cell}>Day</th>
                    <th style={tableStyles.cell}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {demoAttendance.map((record) => (
                    <tr key={record.date}>
                      <td style={tableStyles.cell}>{record.date}</td>
                      <td style={tableStyles.cell}>{record.day}</td>
                      <td style={tableStyles.cell}>
                        <strong
                          style={{
                            color:
                              record.status === 'Present' ? '#16804a' : '#c0392b',
                          }}
                        >
                          {record.status}
                        </strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="demo-note">
              Demo records only. Connect the attendance API for actual school records.
            </p>
          </section>
        )}

        {activePage === 'Marks' && (
          <section className="content-panel">
            <span className="eyebrow">ACADEMIC PERFORMANCE</span>
            <h2>My Marks & Results</h2>
            <p className="muted">
              Sample marks for the React UI preview only.
            </p>

            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyles.table}>
                <thead>
                  <tr>
                    <th style={tableStyles.cell}>Subject</th>
                    <th style={tableStyles.cell}>Exam</th>
                    <th style={tableStyles.cell}>Marks Obtained</th>
                    <th style={tableStyles.cell}>Maximum Marks</th>
                    <th style={tableStyles.cell}>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {demoMarks.map((mark) => (
                    <tr key={mark.subject}>
                      <td style={tableStyles.cell}>{mark.subject}</td>
                      <td style={tableStyles.cell}>{mark.exam}</td>
                      <td style={tableStyles.cell}>{mark.obtained}</td>
                      <td style={tableStyles.cell}>{mark.maximum}</td>
                      <td style={tableStyles.cell}>
                        {Math.round((mark.obtained / mark.maximum) * 100)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <section className="stats-grid" style={{ marginTop: 20 }}>
              <div className="stat-card">
                <span className="stat-icon">📝</span>
                <h3>{marksTotal} / {marksMaximum}</h3>
                <p>Total sample marks</p>
              </div>
              <div className="stat-card">
                <span className="stat-icon">📈</span>
                <h3>
                  {marksMaximum
                    ? ((marksTotal / marksMaximum) * 100).toFixed(1)
                    : '0.0'}%
                </h3>
                <p>Sample average</p>
              </div>
            </section>

            <p className="demo-note">
              Demo marks only. Connect the marks API for actual examination results.
            </p>
          </section>
        )}

{activePage === 'Timetable' && (
  <section className="content-panel">
    <h2>My Timetable</h2>
    <p className="muted">
      View the timetable entries published by your school.
    </p>

    {timetableMessage && (
      <p role="alert">{timetableMessage}</p>
    )}

    {!timetableMessage && timetableRecords.length === 0 && (
      <p>No timetable entries have been added yet.</p>
    )}

    {timetableRecords.length > 0 && (
      <div style={{ overflowX: 'auto' }}>
        <table style={tableStyles.table}>
          <thead>
            <tr>
              <th style={tableStyles.cell}>Class</th>
              <th style={tableStyles.cell}>Day</th>
              <th style={tableStyles.cell}>Subject</th>
              <th style={tableStyles.cell}>Teacher</th>
              <th style={tableStyles.cell}>Start Time</th>
              <th style={tableStyles.cell}>End Time</th>
            </tr>
          </thead>
          <tbody>
            {timetableRecords.map(record => (
              <tr key={record.id}>
                <td style={tableStyles.cell}>{record.grade}</td>
                <td style={tableStyles.cell}>{record.day}</td>
                <td style={tableStyles.cell}>{record.subject}</td>
                <td style={tableStyles.cell}>{record.teacher}</td>
                <td style={tableStyles.cell}>{record.startTime}</td>
                <td style={tableStyles.cell}>{record.endTime}</td>
              </tr>
            ))}
          </tbody>
                </table>
      </div>
    )}
  </section>
)}
      </main>
    </div>
  )
}