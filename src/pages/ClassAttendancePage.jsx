import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import AttendanceChecker from "../projects/classattendance/AttendanceChecker";
import StudentManager from "../projects/classattendance/StudentManager";
import AttendanceHistory from "../projects/classattendance/AttendanceHistory";
import ClassAttendanceInstructions from "../projects/classattendance/ClassAttendanceInstructions";
import "./styles/classAttendancePage.css";

function ClassAttendancePage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/class-attendance-checker/instructions",
    },
    {
      label: "Students",
      path: "/projects/class-attendance-checker/students",
    },
    {
      label: "Attendance",
      path: "/projects/class-attendance-checker/attendance",
    },
    {
      label: "History",
      path: "/projects/class-attendance-checker/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="cap-page">
      <header className="cap-page-header">
        <div>
          <p className="cap-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Class Attendance Checker</h1>
          <p>
            A simple attendance system where teachers can manage students, mark
            daily attendance, and review attendance history.
          </p>
        </div>

        <Link className="cap-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="cap-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={isActive(link.path) ? "cap-page-tab active" : "cap-page-tab"}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="cap-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/class-attendance-checker/instructions" />
            }
          />
          <Route path="instructions" element={<ClassAttendanceInstructions />} />
          <Route path="students" element={<StudentManager />} />
          <Route path="attendance" element={<AttendanceChecker />} />
          <Route path="history" element={<AttendanceHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default ClassAttendancePage;