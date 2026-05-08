import { useEffect, useMemo, useState } from "react";
import { onValue, ref, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/classAttendance.css";

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

function AttendanceChecker() {
  const [students, setStudents] = useState([]);
  const [attendanceDate, setAttendanceDate] = useState(getTodayDate());
  const [attendance, setAttendance] = useState({});
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const studentsRef = ref(db, "classAttendance/students");

    const unsubscribe = onValue(studentsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setStudents([]);
        return;
      }

      const studentList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      studentList.sort((a, b) =>
        a.studentName.localeCompare(b.studentName)
      );

      setStudents(studentList);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const recordRef = ref(
      db,
      `classAttendance/attendanceRecords/${attendanceDate}`
    );

    const unsubscribe = onValue(recordRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setAttendance({});
        return;
      }

      setAttendance(data);
    });

    return () => unsubscribe();
  }, [attendanceDate]);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const searchValue = searchText.toLowerCase();

      return (
        student.studentName?.toLowerCase().includes(searchValue) ||
        student.studentNumber?.toLowerCase().includes(searchValue) ||
        student.section?.toLowerCase().includes(searchValue)
      );
    });
  }, [students, searchText]);

  const summary = useMemo(() => {
    const values = Object.values(attendance);

    return {
      present: values.filter((record) => record.status === "Present").length,
      absent: values.filter((record) => record.status === "Absent").length,
      late: values.filter((record) => record.status === "Late").length,
      excused: values.filter((record) => record.status === "Excused").length,
    };
  }, [attendance]);

  const handleStatusChange = (student, status) => {
    setAttendance((previous) => ({
      ...previous,
      [student.id]: {
        studentId: student.id,
        studentName: student.studentName,
        studentNumber: student.studentNumber,
        section: student.section,
        status,
        remarks: previous[student.id]?.remarks || "",
        checkedAt: Date.now(),
      },
    }));
  };

  const handleRemarksChange = (student, remarks) => {
    setAttendance((previous) => ({
      ...previous,
      [student.id]: {
        studentId: student.id,
        studentName: student.studentName,
        studentNumber: student.studentNumber,
        section: student.section,
        status: previous[student.id]?.status || "Present",
        remarks,
        checkedAt: Date.now(),
      },
    }));
  };

  const handleMarkAllPresent = () => {
    const updatedAttendance = {};

    students.forEach((student) => {
      updatedAttendance[student.id] = {
        studentId: student.id,
        studentName: student.studentName,
        studentNumber: student.studentNumber,
        section: student.section,
        status: "Present",
        remarks: attendance[student.id]?.remarks || "",
        checkedAt: Date.now(),
      };
    });

    setAttendance(updatedAttendance);
  };

  const handleSaveAttendance = async () => {
    if (students.length === 0) {
      setMessage("Please add students first.");
      return;
    }

    const incompleteStudents = students.filter(
      (student) => !attendance[student.id]?.status
    );

    if (incompleteStudents.length > 0) {
      setMessage("Please mark all students before saving.");
      return;
    }

    try {
      const recordRef = ref(
        db,
        `classAttendance/attendanceRecords/${attendanceDate}`
      );

      await set(recordRef, attendance);

      setMessage("Attendance saved successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to save attendance.");
    }
  };

  return (
    <div className="ca-app">
      <div className="ca-section-heading">
        <div>
          <h2>Attendance Checker</h2>
          <p>Mark daily attendance for each student.</p>
        </div>
      </div>

      <section className="ca-summary-grid">
        <div className="ca-summary-card">
          <span>{summary.present}</span>
          <small>Present</small>
        </div>

        <div className="ca-summary-card">
          <span>{summary.absent}</span>
          <small>Absent</small>
        </div>

        <div className="ca-summary-card">
          <span>{summary.late}</span>
          <small>Late</small>
        </div>

        <div className="ca-summary-card">
          <span>{summary.excused}</span>
          <small>Excused</small>
        </div>
      </section>

      <section className="ca-controls ca-attendance-controls">
        <input
          type="date"
          value={attendanceDate}
          onChange={(event) => setAttendanceDate(event.target.value)}
        />

        <input
          type="text"
          placeholder="Search student..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <button className="ca-submit-btn" onClick={handleMarkAllPresent}>
          Mark All Present
        </button>

        <button className="ca-submit-btn" onClick={handleSaveAttendance}>
          Save Attendance
        </button>
      </section>

      {message && <p className="ca-form-message">{message}</p>}

      <section className="ca-attendance-list">
        {filteredStudents.length === 0 ? (
          <div className="ca-empty-state">
            <h3>No students found</h3>
            <p>Add students first or change your search keyword.</p>
          </div>
        ) : (
          filteredStudents.map((student) => {
            const currentRecord = attendance[student.id];

            return (
              <article key={student.id} className="ca-attendance-card">
                <div>
                  <h3>{student.studentName}</h3>
                  <p>
                    {student.studentNumber} • {student.section}
                  </p>
                </div>

                <div className="ca-status-buttons">
                  {["Present", "Absent", "Late", "Excused"].map((status) => (
                    <button
                      key={status}
                      className={
                        currentRecord?.status === status
                          ? "ca-status-btn active"
                          : "ca-status-btn"
                      }
                      onClick={() => handleStatusChange(student, status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  placeholder="Remarks optional..."
                  value={currentRecord?.remarks || ""}
                  onChange={(event) =>
                    handleRemarksChange(student, event.target.value)
                  }
                />
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}

export default AttendanceChecker;