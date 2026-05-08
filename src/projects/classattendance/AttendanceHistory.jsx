import { useEffect, useMemo, useState } from "react";
import { onValue, ref } from "firebase/database";
import { db } from "../../firebase";
import "./styles/classAttendance.css";

function AttendanceHistory() {
  const [records, setRecords] = useState({});
  const [selectedDate, setSelectedDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const recordsRef = ref(db, "classAttendance/attendanceRecords");

    const unsubscribe = onValue(recordsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setRecords({});
        return;
      }

      setRecords(data);
    });

    return () => unsubscribe();
  }, []);

  const dates = useMemo(() => {
    return Object.keys(records).sort((a, b) => b.localeCompare(a));
  }, [records]);

  const displayedDate = selectedDate || dates[0] || "";

  const currentRecords = useMemo(() => {
    if (!displayedDate || !records[displayedDate]) {
      return [];
    }

    const recordList = Object.values(records[displayedDate]);

    return recordList
      .filter((record) => {
        return statusFilter === "All" || record.status === statusFilter;
      })
      .sort((a, b) => a.studentName.localeCompare(b.studentName));
  }, [records, displayedDate, statusFilter]);

  return (
    <div className="ca-app">
      <div className="ca-section-heading">
        <div>
          <h2>Attendance History</h2>
          <p>View saved attendance records by date and status.</p>
        </div>
      </div>

      <section className="ca-controls ca-history-controls">
        <select
          value={displayedDate}
          onChange={(event) => setSelectedDate(event.target.value)}
        >
          {dates.length === 0 ? (
            <option value="">No attendance records</option>
          ) : (
            dates.map((date) => (
              <option key={date} value={date}>
                {date}
              </option>
            ))
          )}
        </select>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
          <option value="Late">Late</option>
          <option value="Excused">Excused</option>
        </select>
      </section>

      <div className="ca-table-wrap">
        <table className="ca-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Student Number</th>
              <th>Section</th>
              <th>Status</th>
              <th>Remarks</th>
              <th>Checked At</th>
            </tr>
          </thead>

          <tbody>
            {currentRecords.length === 0 ? (
              <tr>
                <td colSpan="6">No attendance records found.</td>
              </tr>
            ) : (
              currentRecords.map((record) => (
                <tr key={record.studentId}>
                  <td>{record.studentName}</td>
                  <td>{record.studentNumber}</td>
                  <td>{record.section}</td>
                  <td>
                    <span className={`ca-status-pill ${record.status.toLowerCase()}`}>
                      {record.status}
                    </span>
                  </td>
                  <td>{record.remarks || "-"}</td>
                  <td>{new Date(record.checkedAt).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AttendanceHistory;