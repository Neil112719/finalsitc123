import { useEffect, useMemo, useState } from "react";
import { onValue, push, ref, remove, set, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/classAttendance.css";

const initialForm = {
  studentName: "",
  studentNumber: "",
  section: "",
};

function StudentManager() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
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

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.studentName || !formData.studentNumber || !formData.section) {
      setMessage("Please complete all fields.");
      return;
    }

    try {
      if (editingId) {
        const studentRef = ref(
          db,
          `classAttendance/students/${editingId}`
        );

        await update(studentRef, {
          studentName: formData.studentName.trim(),
          studentNumber: formData.studentNumber.trim(),
          section: formData.section.trim(),
          updatedAt: Date.now(),
        });

        setMessage("Student updated successfully.");
      } else {
        const studentsRef = ref(db, "classAttendance/students");
        const newStudentRef = push(studentsRef);

        await set(newStudentRef, {
          studentName: formData.studentName.trim(),
          studentNumber: formData.studentNumber.trim(),
          section: formData.section.trim(),
          isActive: true,
          createdAt: Date.now(),
        });

        setMessage("Student added successfully.");
      }

      setFormData(initialForm);
      setEditingId(null);
    } catch (error) {
      console.error(error);
      setMessage("Failed to save student.");
    }
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setFormData({
      studentName: student.studentName,
      studentNumber: student.studentNumber,
      section: student.section,
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(initialForm);
    setMessage("");
  };

  const handleDelete = async (studentId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    const studentRef = ref(db, `classAttendance/students/${studentId}`);
    await remove(studentRef);
  };

  return (
    <div className="ca-app">
      <div className="ca-section-heading">
        <div>
          <h2>Student Manager</h2>
          <p>Add, edit, search, and delete students from the class list.</p>
        </div>

        <div className="ca-count-card">
          <span>{students.length}</span>
          <small>Students</small>
        </div>
      </div>

      <form className="ca-form" onSubmit={handleSubmit}>
        <div className="ca-form-grid">
          <label>
            Student Name
            <input
              type="text"
              name="studentName"
              placeholder="Example: Juan Dela Cruz"
              value={formData.studentName}
              onChange={handleChange}
            />
          </label>

          <label>
            Student Number
            <input
              type="text"
              name="studentNumber"
              placeholder="Example: 2026-0001"
              value={formData.studentNumber}
              onChange={handleChange}
            />
          </label>

          <label>
            Section
            <input
              type="text"
              name="section"
              placeholder="Example: BSIT 1A"
              value={formData.section}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="ca-form-message">{message}</p>}

        <div className="ca-form-actions">
          <button className="ca-submit-btn" type="submit">
            {editingId ? "Update Student" : "Add Student"}
          </button>

          {editingId && (
            <button
              className="ca-btn ca-btn-secondary"
              type="button"
              onClick={handleCancelEdit}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <section className="ca-controls">
        <input
          type="text"
          placeholder="Search student, number, or section..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </section>

      <section className="ca-table-wrap">
        <table className="ca-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Student Number</th>
              <th>Section</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan="4">No students found.</td>
              </tr>
            ) : (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.studentName}</td>
                  <td>{student.studentNumber}</td>
                  <td>{student.section}</td>
                  <td>
                    <div className="ca-action-row">
                      <button
                        className="ca-btn ca-btn-secondary"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="ca-btn ca-btn-danger"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default StudentManager;