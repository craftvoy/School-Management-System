
import React, { useEffect, useState } from "react";
import "./TeacherDashboard.css";

const navigation = [
  {
    group: "WORKSPACE",
    items: [
      { label: "Dashboard", icon: "⌂" },
      { label: "My Profile", icon: "♙" },
    ],
  },
  {
    group: "ACADEMICS",
    items: [
      { label: "My Classes", icon: "▤" },
      { label: "Students", icon: "♧" },
      { label: "Subjects", icon: "▦" },
      { label: "Study Materials", icon: "▧" },
    ],
  },
  {
    group: "CLASS MANAGEMENT",
    items: [
      { label: "Attendance", icon: "✓" },
      { label: "Assignments", icon: "✎" },
      { label: "Timetable", icon: "▦" },
    ],
  },
  {
    group: "ASSESSMENTS",
    items: [
      { label: "Examinations", icon: "▤" },
      { label: "Marks & Results", icon: "◷" },
    ],
  },
  {
    group: "COMMUNICATION",
    items: [
      { label: "Announcements", icon: "⚑" },
      { label: "Notifications", icon: "♧" },
    ],
  },
];

const modules = [
  {
    title: "My Classes",
    description: "View student records available in the school system.",
    icon: "▤",
    color: "blue",
    target: "My Classes",
  },
  {
    title: "Attendance",
    description: "Review attendance and manage class registers.",
    icon: "✓",
    color: "green",
    target: "Attendance",
  },
  {
    title: "Assignments",
    description: "Organize class assignments and learning tasks.",
    icon: "✎",
    color: "purple",
    target: "Assignments",
  },
  {
    title: "Examinations",
    description: "Manage examination schedules and assessments.",
    icon: "▤",
    color: "orange",
    target: "Examinations",
  },
  {
    title: "Timetable",
    description: "Review your teaching periods and schedule.",
    icon: "▦",
    color: "cyan",
    target: "Timetable",
  },
  {
    title: "Study Materials",
    description: "Access teaching resources and study materials.",
    icon: "▧",
    color: "pink",
    target: "Study Materials",
  },
];

export default function TeacherDashboard() {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [studentError, setStudentError] = useState("");

  const user = JSON.parse(sessionStorage.getItem("schoolUser") || "{}");
  const teacherName = user.name || user.fullName || "Teacher";
  const email = user.email || "Teacher Portal";

  useEffect(() => {
    if (activeSection !== "My Classes" && activeSection !== "Students") {
      return;
    }

    let cancelled = false;

    async function loadStudents() {
      setLoadingStudents(true);
      setStudentError("");

      try {
        const response = await fetch("/api/student");

        if (!response.ok) {
          throw new Error(`Student API returned ${response.status}`);
        }

        const data = await response.json();

        if (!cancelled) {
          setStudents(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (!cancelled) {
          setStudentError(
            "Unable to load student records. Check that the backend is running."
          );
        }
      } finally {
        if (!cancelled) setLoadingStudents(false);
      }
    }

    loadStudents();

    return () => {
      cancelled = true;
    };
  }, [activeSection]);

  const handleLogout = () => {
    sessionStorage.removeItem("schoolUser");
    window.location.href = "/";
  };

  const selectSection = (label) => {
    setActiveSection(label);
    setSearch("");
  };

  const filteredNavigation = navigation
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.label.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((group) => group.items.length > 0);

  const renderStudents = () => (
    <section className="portal-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">ACADEMIC RECORDS</span>
          <h2>{activeSection}</h2>
          <p>Student records currently available in the school database.</p>
        </div>
        <span className="record-count">{students.length} records</span>
      </div>

      {loadingStudents && (
        <div className="portal-empty">
          <span className="loading-dot" />
          <p>Loading student records...</p>
        </div>
      )}

      {!loadingStudents && studentError && (
        <div className="portal-alert" role="alert">
          <strong>Unable to load students</strong>
          <p>{studentError}</p>
          <button
            className="secondary-button"
            type="button"
            onClick={() => selectSection("Dashboard") || selectSection(activeSection)}
          >
            Return to dashboard
          </button>
        </div>
      )}

      {!loadingStudents && !studentError && students.length === 0 && (
        <div className="portal-empty">
          <div className="empty-icon">▤</div>
          <h3>No student records found</h3>
          <p>Student records will appear here when available in the database.</p>
        </div>
      )}

      {!loadingStudents && !studentError && students.length > 0 && (
        <div className="table-scroll">
          <table className="student-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Student name</th>
                <th>Description</th>
                <th>Record status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>STU-{String(student.id).padStart(4, "0")}</td>
                  <td className="student-name">
                    {student.name || "Name not provided"}
                  </td>
                  <td>{student.description || "Not provided"}</td>
                  <td>
                    <span className="status-pill">In database</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="table-note">
            These are general student records. Class assignments are not
            available from the current Student entity.
          </p>
        </div>
      )}
    </section>
  );

  const renderProfile = () => (
    <section className="portal-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">ACCOUNT</span>
          <h2>My Profile</h2>
          <p>Your currently available login information.</p>
        </div>
      </div>
      <div className="profile-card">
        <div className="profile-avatar">♙</div>
        <div className="profile-information">
          <h3>{teacherName}</h3>
          <span className="status-pill">Teacher account</span>
          <div className="profile-fields">
            <div><span>Full name</span><strong>{teacherName}</strong></div>
            <div><span>Email address</span><strong>{email}</strong></div>
            <div><span>Portal role</span><strong>Teacher</strong></div>
          </div>
          <p className="table-note">
            Department, phone number and profile editing are not yet connected
            to the current login response.
          </p>
        </div>
      </div>
    </section>
  );

  const descriptions = {
    Subjects: "Explore the subjects you teach and their academic resources.",
    Attendance: "Review class attendance and daily attendance registers.",
    Assignments: "Organize assignments and student learning tasks.",
    Timetable: "Review your daily teaching periods and schedule.",
    "Study Materials": "Access and organize teaching resources.",
    Examinations: "Review examination schedules and assessment activities.",
    "Marks & Results": "Review assessment marks and student results.",
    Announcements: "Read school notices and important updates.",
    Notifications: "Review alerts and updates for your teacher account.",
  };

  const renderPlaceholder = () => {
    const module = modules.find((item) => item.target === activeSection);

    return (
      <section className="portal-panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">TEACHER WORKSPACE</span>
            <h2>{activeSection}</h2>
            <p>
              {descriptions[activeSection] ||
                "Manage your school activities from this workspace."}
            </p>
          </div>
          {module && (
            <div className={`large-module-icon ${module.color}`}>
              {module.icon}
            </div>
          )}
        </div>

        <div className="portal-empty feature-empty">
          <div className="empty-icon">{module?.icon || "▤"}</div>
          <h3>{activeSection} workspace</h3>
          <p>
            This page layout is ready. Its actual data and actions need to be
            connected to the corresponding school backend module.
          </p>
          <span className="status-pill">Feature integration pending</span>
        </div>
      </section>
    );
  };

  const renderDashboard = () => (
    <>
      <section className="welcome-panel">
        <div className="welcome-copy">
          <span className="eyebrow">TEACHER WORKSPACE</span>
          <h2>Welcome back, {teacherName} <span>✦</span></h2>
          <p>
            Your teaching workspace for classes, student records and daily
            academic activities.
          </p>
          <button
            className="primary-button"
            type="button"
            onClick={() => selectSection("My Classes")}
          >
            Explore student records <span>→</span>
          </button>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />
          <div className="art-cap">🎓</div>
          <div className="art-book">📚</div>
        </div>
      </section>

      <section className="overview-grid">
        <button
          className="overview-card"
          type="button"
          onClick={() => selectSection("My Classes")}
        >
          <span className="overview-icon blue">▤</span>
          <span className="overview-label">Student records</span>
          <strong>{students.length || "—"}</strong>
          <span className="overview-foot">Available records <span>→</span></span>
        </button>
        <button
          className="overview-card"
          type="button"
          onClick={() => selectSection("Attendance")}
        >
          <span className="overview-icon green">✓</span>
          <span className="overview-label">Attendance</span>
          <strong>—</strong>
          <span className="overview-foot">View attendance <span>→</span></span>
        </button>
        <button
          className="overview-card"
          type="button"
          onClick={() => selectSection("Assignments")}
        >
          <span className="overview-icon purple">✎</span>
          <span className="overview-label">Assignments</span>
          <strong>—</strong>
          <span className="overview-foot">Manage tasks <span>→</span></span>
        </button>
        <button
          className="overview-card"
          type="button"
          onClick={() => selectSection("Examinations")}
        >
          <span className="overview-icon orange">▤</span>
          <span className="overview-label">Examinations</span>
          <strong>—</strong>
          <span className="overview-foot">Assessment center <span>→</span></span>
        </button>
      </section>

      <section className="portal-panel workspace-panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">QUICK ACCESS</span>
            <h2>Your teaching workspace</h2>
            <p>Choose a section to continue your school activities.</p>
          </div>
          <span className="panel-tag">Teacher portal</span>
        </div>

        <div className="module-grid">
          {modules.map((module) => (
            <button
              className="module-card"
              type="button"
              key={module.title}
              onClick={() => selectSection(module.target)}
            >
              <span className={`module-icon ${module.color}`}>
                {module.icon}
              </span>
              <span className="module-title">{module.title}</span>
              <span className="module-description">{module.description}</span>
              <span className="module-link">Open section <span>→</span></span>
            </button>
          ))}
        </div>
      </section>

      <section className="portal-panel lower-panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">SCHOOL COMMUNICATION</span>
            <h2>Stay connected</h2>
            <p>Open your school communication and account sections.</p>
          </div>
        </div>
        <div className="communication-row">
          <button type="button" onClick={() => selectSection("Announcements")}>
            <span className="communication-icon">⚑</span>
            <span><strong>Announcements</strong><small>School notices and updates</small></span>
            <span className="row-arrow">→</span>
          </button>
          <button type="button" onClick={() => selectSection("Notifications")}>
            <span className="communication-icon">♧</span>
            <span><strong>Notifications</strong><small>Teacher account alerts</small></span>
            <span className="row-arrow">→</span>
          </button>
          <button type="button" onClick={() => selectSection("My Profile")}>
            <span className="communication-icon">♙</span>
            <span><strong>My Profile</strong><small>Review your account details</small></span>
            <span className="row-arrow">→</span>
          </button>
        </div>
      </section>
    </>
  );

  return (
    <div className={`portal-layout ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}>
      <aside className="portal-sidebar">
        <div className="portal-brand">
          <div className="brand-mark">VN</div>
          {!sidebarCollapsed && (
            <div className="brand-copy">
              <strong>Vidya Niketan</strong>
              <span>SCHOOL MANAGEMENT</span>
            </div>
          )}
          <button
            className="sidebar-toggle"
            type="button"
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? "»" : "«"}
          </button>
        </div>

        {!sidebarCollapsed && (
          <div className="portal-school-label">TEACHER PORTAL</div>
        )}

        {!sidebarCollapsed && (
          <div className="sidebar-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Find a section..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search navigation"
            />
            <kbd>/</kbd>
          </div>
        )}

        <nav className="portal-navigation">
          {filteredNavigation.map((group) => (
            <div className="navigation-group" key={group.group}>
              {!sidebarCollapsed && (
                <div className="navigation-heading">{group.group}</div>
              )}
              {group.items.map((item) => (
                <button
                  type="button"
                  key={item.label}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`portal-nav-item ${
                    activeSection === item.label ? "active" : ""
                  }`}
                  onClick={() => selectSection(item.label)}
                >
                  <span className="nav-symbol">{item.icon}</span>
                  {!sidebarCollapsed && <span>{item.label}</span>}
                  {!sidebarCollapsed && activeSection === item.label && (
                    <span className="nav-active-dot" />
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user-avatar">♙</div>
          {!sidebarCollapsed && (
            <div className="sidebar-user-copy">
              <strong>{teacherName}</strong>
              <span>Teacher account</span>
            </div>
          )}
          {!sidebarCollapsed && (
            <button
              className="logout-icon"
              title="Logout"
              type="button"
              onClick={handleLogout}
            >
              ↗
            </button>
          )}
        </div>
      </aside>

      <main className="portal-main">
        <header className="portal-topbar">
          <div className="topbar-title">
            <div className="breadcrumb">
              <span>Vidya Niketan</span><span>/</span><strong>{activeSection}</strong>
            </div>
            <h1>{activeSection}</h1>
            <p>
              {activeSection === "Dashboard"
                ? "Your teaching workspace, organized in one place."
                : `Manage your ${activeSection.toLowerCase()} workspace.`}
            </p>
          </div>

          <div className="topbar-actions">
            <span className="role-chip"><span /> Teacher Portal</span>
            <button
              className="topbar-icon-button"
              type="button"
              title="Notifications"
              onClick={() => selectSection("Notifications")}
            >
              ♧
            </button>
            <div className="topbar-user">
              <div className="topbar-avatar">♙</div>
              <div>
                <strong>{teacherName}</strong>
                <span>{email}</span>
              </div>
            </div>
            <button className="topbar-logout" type="button" onClick={handleLogout}>
              Logout <span>↗</span>
            </button>
          </div>
        </header>

        <div className="portal-content">
          {activeSection === "Dashboard" && renderDashboard()}
          {activeSection === "My Profile" && renderProfile()}
          {(activeSection === "My Classes" || activeSection === "Students") &&
            renderStudents()}
          {![
            "Dashboard",
            "My Profile",
            "My Classes",
            "Students",
          ].includes(activeSection) && renderPlaceholder()}

          <footer className="portal-footer">
            <span>© Vidya Niketan School Management System</span>
            <span>Teacher workspace <span className="footer-dot">●</span></span>
          </footer>
        </div>
      </main>
    </div>
  );
}
