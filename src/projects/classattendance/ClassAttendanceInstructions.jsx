import "./styles/classAttendanceInstructions.css";

function ClassAttendanceInstructions() {
  return (
    <main className="cai-page">
      <header className="cai-header">
        <h1>Final Project: Firebase Class Attendance Checker</h1>

        <p>
          <strong>Subject:</strong> Web Development
        </p>

        <p>
          <strong>Topic:</strong> HTML, CSS, JavaScript, Firebase Realtime
          Database, CRUD, UI Design, Creativity, and Problem Solving
        </p>

        <p>
          <strong>Total Points:</strong> 100 points
        </p>
      </header>

      <section className="cai-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Class Attendance Checker</strong>{" "}
          using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow a teacher or class officer to manage a list of
          students, mark daily attendance, save attendance records, and view
          attendance history.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="cai-note">
          You will prepare a short project pitch where you explain your class
          attendance concept, the attendance problem you are solving, the
          features you added, and how Firebase helps your system update records
          in real time.
        </div>
      </section>

      <section className="cai-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a teacher needs a simple digital attendance checker for a
          class. Instead of using paper attendance sheets, the teacher can add
          students, mark their daily attendance, save attendance for a selected
          date, and review past attendance records.
        </p>

        <p>You may design your system for any attendance-related concept such as:</p>

        <ul>
          <li>Classroom attendance checker</li>
          <li>College subject attendance tracker</li>
          <li>Laboratory class attendance system</li>
          <li>Club or organization attendance checker</li>
          <li>Training seminar attendance tracker</li>
          <li>Event attendance monitoring system</li>
          <li>Homeroom attendance checker</li>
          <li>Any creative attendance tracking system</li>
        </ul>
      </section>

      <section className="cai-card">
        <h2>Required Project Files</h2>

        <pre className="cai-file-tree">{`class-attendance-checker/
├── index.html
├── students.html
├── attendance.html
├── history.html
├── style.css
├── students.js
├── attendance.js
├── history.js
└── firebase.js`}</pre>

        <div className="cai-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for student management,
          attendance checking, and attendance history.
        </div>
      </section>

      <section className="cai-card">
        <h2>Minimum Required Pages</h2>

        <div className="cai-grid">
          <div className="cai-box">
            <h3>1. Home Page</h3>
            <p>
              Displays the project title, short description, navigation links,
              and basic instructions for using the attendance checker.
            </p>
          </div>

          <div className="cai-box">
            <h3>2. Students Page</h3>
            <p>
              Allows the teacher to add, edit, delete, and search students in
              the class list.
            </p>
          </div>

          <div className="cai-box">
            <h3>3. Attendance Page</h3>
            <p>
              Allows the teacher to choose a date and mark each student as
              Present, Absent, Late, or Excused.
            </p>
          </div>

          <div className="cai-box">
            <h3>4. History Page</h3>
            <p>
              Shows saved attendance records by date and allows filtering by
              attendance status.
            </p>
          </div>
        </div>
      </section>

      <section className="cai-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "classAttendance": {
    "students": {
      "studentId1": {
        "studentName": "Juan Dela Cruz",
        "studentNumber": "2026-0001",
        "section": "BSIT 1A",
        "isActive": true,
        "createdAt": 1710000000000,
        "updatedAt": ""
      }
    },

    "attendanceRecords": {
      "2026-05-08": {
        "studentId1": {
          "studentId": "studentId1",
          "studentName": "Juan Dela Cruz",
          "studentNumber": "2026-0001",
          "section": "BSIT 1A",
          "status": "Present",
          "remarks": "",
          "checkedAt": 1710000000000
        },

        "studentId2": {
          "studentId": "studentId2",
          "studentName": "Maria Santos",
          "studentNumber": "2026-0002",
          "section": "BSIT 1A",
          "status": "Absent",
          "remarks": "No excuse letter submitted",
          "checkedAt": 1710000000001
        }
      }
    }
  }
}`}</code>
        </pre>

        <div className="cai-note">
          You may add extra nodes such as <code>sections</code>,{" "}
          <code>subjects</code>, <code>teacherLogs</code>,{" "}
          <code>attendanceSummary</code>, or <code>settings</code> if your
          innovation features need them.
        </div>
      </section>

      <section className="cai-card">
        <h2>Minimum Students Page Requirements</h2>

        <ol>
          <li>Allow the teacher to add a new student.</li>
          <li>Collect the student's full name.</li>
          <li>Collect the student's student number or ID.</li>
          <li>Collect the student's section.</li>
          <li>Validate required fields before saving.</li>
          <li>
            Save new students to Firebase under the{" "}
            <code>classAttendance/students</code> node.
          </li>
          <li>Display all students in a table or card layout.</li>
          <li>Allow searching by student name, student number, or section.</li>
          <li>Allow editing of student information.</li>
          <li>Allow deleting of student records with confirmation.</li>
          <li>Display the total number of students.</li>
          <li>Update automatically when Firebase data changes.</li>
          <li>Show a message when no students are available.</li>
        </ol>
      </section>

      <section className="cai-card">
        <h2>Minimum Attendance Page Requirements</h2>

        <ol>
          <li>Load all students from Firebase.</li>
          <li>Allow the teacher to choose an attendance date.</li>
          <li>Display students in a clean and readable layout.</li>
          <li>
            Allow each student to be marked as <code>Present</code>,{" "}
            <code>Absent</code>, <code>Late</code>, or <code>Excused</code>.
          </li>
          <li>Allow optional remarks for each student.</li>
          <li>Provide a <strong>Mark All Present</strong> button.</li>
          <li>Provide a <strong>Clear Attendance</strong> or reset button.</li>
          <li>Show a summary count for Present, Absent, Late, and Excused.</li>
          <li>Prevent saving if there are no students.</li>
          <li>Prevent saving if some students have not been marked.</li>
          <li>
            Save attendance records to Firebase under{" "}
            <code>classAttendance/attendanceRecords/date</code>.
          </li>
          <li>Load existing attendance records when a date is selected.</li>
          <li>Display a success or error message after saving.</li>
          <li>Update automatically when Firebase data changes.</li>
        </ol>
      </section>

      <section className="cai-card">
        <h2>Minimum History Page Requirements</h2>

        <ol>
          <li>
            Load attendance records from Firebase under the{" "}
            <code>classAttendance/attendanceRecords</code> node.
          </li>
          <li>Display available attendance dates.</li>
          <li>Allow the teacher to select a date.</li>
          <li>
            Display the students recorded for the selected attendance date.
          </li>
          <li>
            Show student name, student number, section, status, remarks, and
            checked time.
          </li>
          <li>
            Allow filtering by status: <code>All</code>, <code>Present</code>,{" "}
            <code>Absent</code>, <code>Late</code>, and <code>Excused</code>.
          </li>
          <li>Display records in alphabetical order by student name.</li>
          <li>
            Make the table readable on smaller screens using horizontal
            scrolling.
          </li>
          <li>Show a message when there are no saved attendance records.</li>
          <li>Update automatically when Firebase data changes.</li>
        </ol>
      </section>

      <section className="cai-card">
        <h2>Required Student Fields</h2>

        <ul>
          <li>
            <strong>Student Name</strong>
          </li>
          <li>
            <strong>Student Number</strong>
          </li>
          <li>
            <strong>Section</strong>
          </li>
          <li>
            <strong>Active Status</strong>
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Updated At</strong> - optional
          </li>
        </ul>
      </section>

      <section className="cai-card">
        <h2>Required Attendance Record Fields</h2>

        <ul>
          <li>
            <strong>Student ID</strong>
          </li>
          <li>
            <strong>Student Name</strong>
          </li>
          <li>
            <strong>Student Number</strong>
          </li>
          <li>
            <strong>Section</strong>
          </li>
          <li>
            <strong>Status</strong> - Present, Absent, Late, or Excused
          </li>
          <li>
            <strong>Remarks</strong>
          </li>
          <li>
            <strong>Checked At</strong>
          </li>
        </ul>
      </section>

      <section className="cai-card">
        <h2>Suggested Attendance Statuses</h2>

        <div className="cai-grid">
          <div className="cai-box">
            <h3>Present</h3>
            <p>The student attended the class on time.</p>
          </div>

          <div className="cai-box">
            <h3>Absent</h3>
            <p>The student did not attend the class.</p>
          </div>

          <div className="cai-box">
            <h3>Late</h3>
            <p>The student attended the class but arrived late.</p>
          </div>

          <div className="cai-box">
            <h3>Excused</h3>
            <p>
              The student was not present but has a valid excuse or approved
              reason.
            </p>
          </div>
        </div>
      </section>

      <section className="cai-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic attendance problem or improve the experience
          of teachers, students, class officers, or administrators.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="cai-grid">
          <div className="cai-box">
            <h3>Teacher Experience Ideas</h3>
            <ul>
              <li>Section filter</li>
              <li>Subject filter</li>
              <li>Attendance search</li>
              <li>Mark all absent button</li>
              <li>Bulk status update</li>
              <li>Attendance notes per date</li>
              <li>Class summary cards</li>
              <li>Printable attendance sheet</li>
            </ul>
          </div>

          <div className="cai-box">
            <h3>Student Monitoring Ideas</h3>
            <ul>
              <li>Attendance percentage per student</li>
              <li>Absence count per student</li>
              <li>Late count per student</li>
              <li>Highlight students with many absences</li>
              <li>Student attendance profile</li>
              <li>Excuse reason tracker</li>
              <li>Warning label for frequent absences</li>
              <li>Top attendance ranking</li>
            </ul>
          </div>

          <div className="cai-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Daily attendance summary</li>
              <li>Weekly attendance summary</li>
              <li>Monthly attendance summary</li>
              <li>Present vs absent chart</li>
              <li>Export attendance as CSV</li>
              <li>Downloadable report</li>
              <li>Section attendance comparison</li>
              <li>Most common attendance status</li>
            </ul>
          </div>
        </div>

        <div className="cai-note">
          The best innovation features are useful, explainable, and connected to
          your chosen attendance scenario.
        </div>
      </section>

      <section className="cai-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid student records?</li>
          <li>
            How do you make sure each Firebase student record has a unique key?
          </li>
          <li>How do you prevent saving incomplete attendance records?</li>
          <li>How do you handle attendance for different dates?</li>
          <li>
            How do you load existing attendance records when a date is selected?
          </li>
          <li>How do you clearly show each student's attendance status?</li>
          <li>How do you help the teacher review attendance history quickly?</li>
          <li>How do your added features improve attendance checking?</li>
        </ol>
      </section>

      <section className="cai-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Read student records from Firebase.</li>
          <li>Create new student records in Firebase.</li>
          <li>Edit existing student records in Firebase.</li>
          <li>Delete student records from Firebase.</li>
          <li>Read saved attendance records from Firebase.</li>
          <li>Create or update attendance records by date.</li>
          <li>Validate required fields before saving data.</li>
          <li>Search students by keyword.</li>
          <li>Filter attendance records by status.</li>
          <li>Save timestamps such as createdAt, updatedAt, and checkedAt.</li>
          <li>Display real-time updates from Firebase.</li>
          <li>Use DOM manipulation to update page content.</li>
          <li>
            Use events such as button clicks, form submissions, date changes,
            and filters.
          </li>
          <li>Use functions to organize the code.</li>
          <li>
            Use conditional display for empty states, selected statuses, and
            success or error messages.
          </li>
          <li>
            Use your own logic to implement at least one creative or innovative
            feature.
          </li>
        </ol>
      </section>

      <section className="cai-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Attendance Concept:</strong> What type of class, subject,
            event, or organization is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What attendance-related problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will manage students, mark
            attendance, and review history?
          </li>
          <li>
            <strong>Core Features:</strong> What required features did you
            successfully implement?
          </li>
          <li>
            <strong>Innovations:</strong> What extra features did you add, and
            why are they useful?
          </li>
          <li>
            <strong>Technical Explanation:</strong> How did you use Firebase and
            JavaScript to make the system work?
          </li>
          <li>
            <strong>Problem Solving:</strong> What logic did you use for student
            creation, attendance marking, date-based records, and history
            filtering?
          </li>
          <li>
            <strong>Challenges:</strong> What problems did your group encounter
            and how did you solve them?
          </li>
          <li>
            <strong>Future Improvements:</strong> What features would you add if
            given more time?
          </li>
        </ol>
      </section>

      <section className="cai-card">
        <h2>Important Reminders</h2>

        <div className="cai-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="cai-note">
          The application must be written using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
        </div>

        <div className="cai-note">
          Firebase Realtime Database must be used to store and update student and
          attendance records.
        </div>

        <div className="cai-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="cai-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>

        <div className="cai-note">
          Your attendance records should be easy to understand. A teacher should
          be able to check who is present, absent, late, or excused without
          confusion.
        </div>
      </section>

      <section className="cai-card">
        <h2>Grading Criteria</h2>

        <div className="cai-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Criteria</th>
                <th>Points</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>
                  Core functionality: student management, attendance checking,
                  date-based saving, summary display, and attendance history
                </td>
                <td className="cai-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating, and
                  deleting of students and attendance records
                </td>
                <td className="cai-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, unique records, incomplete
                  attendance prevention, date handling, and status management
                </td>
                <td className="cai-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="cai-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, attendance clarity, and ease of use
                </td>
                <td className="cai-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="cai-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="cai-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="cai-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default ClassAttendanceInstructions;