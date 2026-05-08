import "./styles/roomBorrowInstructions.css";

function RoomBorrowInstructions() {
  return (
    <main className="rbi-page">
      <header className="rbi-header">
        <h1>Final Project: Firebase Room Borrowing System</h1>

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

      <section className="rbi-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Room Borrowing System</strong> using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow staff to manage rooms, allow users to submit
          room borrowing requests, and allow staff to approve, reject, mark as
          ongoing, complete, or cancel borrowing records.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="rbi-note">
          You will prepare a short project pitch where you explain your room
          borrowing concept, the room reservation problem you are solving, the
          features you added, and how Firebase helps your system update room and
          request records in real time.
        </div>
      </section>

      <section className="rbi-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a school, office, organization, or department needs a
          simple digital room borrowing system. Instead of using paper forms or
          manual reservation logs, staff can record available rooms and users can
          submit borrowing requests online.
        </p>

        <p>You may design your system for any room-related concept such as:</p>

        <ul>
          <li>Classroom borrowing system</li>
          <li>Laboratory room reservation system</li>
          <li>Conference room booking system</li>
          <li>AVR borrowing system</li>
          <li>Student organization meeting room request system</li>
          <li>Office room reservation system</li>
          <li>Event venue request system</li>
          <li>Any creative room borrowing or reservation system</li>
        </ul>
      </section>

      <section className="rbi-card">
        <h2>Required Project Files</h2>

        <pre className="rbi-file-tree">{`room-borrowing-system/
├── index.html
├── rooms.html
├── request.html
├── staff.html
├── history.html
├── style.css
├── rooms.js
├── request.js
├── staff.js
├── history.js
└── firebase.js`}</pre>

        <div className="rbi-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for room management, room
          borrowing request submission, staff request processing, and borrowing
          history.
        </div>
      </section>

      <section className="rbi-card">
        <h2>Minimum Required Pages</h2>

        <div className="rbi-grid">
          <div className="rbi-box">
            <h3>1. Room Manager Page</h3>
            <p>
              Allows staff to add rooms, update room availability, and delete
              room records when needed.
            </p>
          </div>

          <div className="rbi-box">
            <h3>2. Borrow Request Page</h3>
            <p>
              Allows users to select an available room and submit a borrowing
              request with borrower details, date, time, and purpose.
            </p>
          </div>

          <div className="rbi-box">
            <h3>3. Staff Request Page</h3>
            <p>
              Allows staff to review room borrowing requests and update request
              status such as Approved, Rejected, Ongoing, Completed, or
              Cancelled.
            </p>
          </div>

          <div className="rbi-box">
            <h3>4. History Page</h3>
            <p>
              Displays all room borrowing records and allows filtering by
              request status.
            </p>
          </div>
        </div>
      </section>

      <section className="rbi-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "roomBorrowingSystem": {
    "rooms": {
      "roomId1": {
        "roomName": "Room 301",
        "building": "IT Building",
        "roomType": "Classroom",
        "capacity": 40,
        "facilities": "Projector, aircon, whiteboard",
        "status": "Available",
        "createdAt": "2026-05-08T10:30:00.000Z",
        "updatedAt": ""
      }
    },

    "requests": {
      "requestId1": {
        "requestCode": "ROOM-123456",
        "roomId": "roomId1",
        "roomName": "Room 301",
        "building": "IT Building",
        "roomType": "Classroom",
        "borrowerName": "Juan Dela Cruz",
        "contactNumber": "09123456789",
        "organization": "BSIT 3A",
        "purpose": "Group meeting",
        "borrowDate": "2026-05-08",
        "startTime": "09:00",
        "endTime": "11:00",
        "status": "Pending",
        "staffRemarks": "",
        "createdAt": "2026-05-08T11:00:00.000Z",
        "updatedAt": "",
        "completedAt": ""
      }
    }
  }
}`}</code>
        </pre>

        <div className="rbi-note">
          You may add extra nodes such as <code>buildings</code>,{" "}
          <code>roomTypes</code>, <code>reservationLogs</code>,{" "}
          <code>maintenanceReports</code>, or <code>settings</code> if your
          innovation features need them.
        </div>
      </section>

      <section className="rbi-card">
        <h2>Minimum Room Manager Page Requirements</h2>

        <ol>
          <li>Allow staff to add a new room record.</li>
          <li>Collect the room name.</li>
          <li>Collect the building name.</li>
          <li>
            Allow staff to select a room type such as <code>Classroom</code>,{" "}
            <code>Laboratory</code>, <code>Conference Room</code>,{" "}
            <code>AVR</code>, or <code>Gym</code>.
          </li>
          <li>Collect the room capacity.</li>
          <li>Allow staff to enter available facilities.</li>
          <li>Validate required fields before saving.</li>
          <li>
            Save room records to Firebase under{" "}
            <code>roomBorrowingSystem/rooms</code>.
          </li>
          <li>
            Each new room record must have a default status of{" "}
            <code>Available</code>.
          </li>
          <li>Display all room records in a card, table, or grid layout.</li>
          <li>Allow searching by room name, building, room type, or status.</li>
          <li>Allow staff to update room status to <code>Available</code>.</li>
          <li>Allow staff to update room status to <code>Unavailable</code>.</li>
          <li>Allow staff to update room status to <code>Maintenance</code>.</li>
          <li>Allow staff to delete room records with confirmation.</li>
          <li>Update the displayed records automatically when Firebase changes.</li>
        </ol>
      </section>

      <section className="rbi-card">
        <h2>Minimum Borrow Request Page Requirements</h2>

        <ol>
          <li>Load room records from Firebase.</li>
          <li>
            Only allow borrowing of rooms with status <code>Available</code>.
          </li>
          <li>Allow the borrower to select a room.</li>
          <li>Display selected room details before request submission.</li>
          <li>Collect the borrower's full name.</li>
          <li>Collect the borrower's contact number.</li>
          <li>Collect the borrower's organization, section, or department.</li>
          <li>Collect the borrowing purpose.</li>
          <li>Collect the borrow date.</li>
          <li>Collect the start time.</li>
          <li>Collect the end time.</li>
          <li>Validate required fields before submitting.</li>
          <li>Prevent the end time from being earlier than or equal to the start time.</li>
          <li>
            Generate a unique <strong>request code</strong> for every room
            borrowing request.
          </li>
          <li>
            Save the request to Firebase under{" "}
            <code>roomBorrowingSystem/requests</code>.
          </li>
          <li>
            Each new request must have a default status of{" "}
            <code>Pending</code>.
          </li>
          <li>Display the request code after successful submission.</li>
          <li>Clear the form after successful submission.</li>
        </ol>
      </section>

      <section className="rbi-card">
        <h2>Minimum Staff Request Page Requirements</h2>

        <ol>
          <li>
            Load all room borrowing requests from Firebase under{" "}
            <code>roomBorrowingSystem/requests</code>.
          </li>
          <li>Display the latest borrowing requests first.</li>
          <li>
            Show request code, room name, building, room type, borrower name,
            contact number, organization, purpose, borrow date, time range,
            status, and staff remarks.
          </li>
          <li>
            Allow searching by request code, room name, borrower name,
            organization, or purpose.
          </li>
          <li>
            Allow filtering by request status such as <code>Pending</code>,{" "}
            <code>Approved</code>, <code>Rejected</code>,{" "}
            <code>Ongoing</code>, <code>Completed</code>, and{" "}
            <code>Cancelled</code>.
          </li>
          <li>Allow staff to update a request to <code>Approved</code>.</li>
          <li>Allow staff to update a request to <code>Rejected</code>.</li>
          <li>Allow staff to update a request to <code>Ongoing</code>.</li>
          <li>Allow staff to update a request to <code>Completed</code>.</li>
          <li>Allow staff to update a request to <code>Cancelled</code>.</li>
          <li>Allow staff to enter remarks when updating request status.</li>
          <li>
            Display summary counts for pending, approved, ongoing, and completed
            requests.
          </li>
        </ol>
      </section>

      <section className="rbi-card">
        <h2>Minimum History Page Requirements</h2>

        <ol>
          <li>Load all room borrowing request records from Firebase.</li>
          <li>Display the latest borrowing records first.</li>
          <li>
            Show request code, room details, borrower details, borrow date, time
            range, purpose, status, remarks, and submitted date.
          </li>
          <li>Allow filtering by request status.</li>
          <li>Allow deleting history records with confirmation.</li>
          <li>Make the history table readable on smaller screens.</li>
          <li>Show a message when no borrowing records are available.</li>
        </ol>
      </section>

      <section className="rbi-card">
        <h2>Required Room Fields</h2>

        <ul>
          <li>
            <strong>Room Name</strong>
          </li>
          <li>
            <strong>Building</strong>
          </li>
          <li>
            <strong>Room Type</strong>
          </li>
          <li>
            <strong>Capacity</strong>
          </li>
          <li>
            <strong>Facilities</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Updated At</strong>
          </li>
        </ul>
      </section>

      <section className="rbi-card">
        <h2>Required Borrowing Request Fields</h2>

        <ul>
          <li>
            <strong>Request Code</strong>
          </li>
          <li>
            <strong>Room ID</strong>
          </li>
          <li>
            <strong>Room Name</strong>
          </li>
          <li>
            <strong>Building</strong>
          </li>
          <li>
            <strong>Room Type</strong>
          </li>
          <li>
            <strong>Borrower Name</strong>
          </li>
          <li>
            <strong>Contact Number</strong>
          </li>
          <li>
            <strong>Organization / Section</strong>
          </li>
          <li>
            <strong>Purpose</strong>
          </li>
          <li>
            <strong>Borrow Date</strong>
          </li>
          <li>
            <strong>Start Time</strong>
          </li>
          <li>
            <strong>End Time</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Staff Remarks</strong>
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Updated At</strong>
          </li>
          <li>
            <strong>Completed At</strong>
          </li>
        </ul>
      </section>

      <section className="rbi-card">
        <h2>Suggested Room Types</h2>

        <ul>
          <li>Classroom</li>
          <li>Laboratory</li>
          <li>Conference Room</li>
          <li>AVR</li>
          <li>Gym</li>
          <li>Library Room</li>
          <li>Meeting Room</li>
          <li>Event Hall</li>
        </ul>
      </section>

      <section className="rbi-card">
        <h2>Suggested Room Statuses</h2>

        <div className="rbi-grid">
          <div className="rbi-box">
            <h3>Available</h3>
            <p>The room can be borrowed or reserved.</p>
          </div>

          <div className="rbi-box">
            <h3>Unavailable</h3>
            <p>The room cannot currently be borrowed.</p>
          </div>

          <div className="rbi-box">
            <h3>Maintenance</h3>
            <p>The room is under repair, cleaning, or maintenance.</p>
          </div>
        </div>
      </section>

      <section className="rbi-card">
        <h2>Suggested Request Statuses</h2>

        <div className="rbi-grid">
          <div className="rbi-box">
            <h3>Pending</h3>
            <p>The request has been submitted and is waiting for staff review.</p>
          </div>

          <div className="rbi-box">
            <h3>Approved</h3>
            <p>The request has been approved by staff.</p>
          </div>

          <div className="rbi-box">
            <h3>Rejected</h3>
            <p>The request was not approved by staff.</p>
          </div>

          <div className="rbi-box">
            <h3>Ongoing</h3>
            <p>The room is currently being used by the borrower.</p>
          </div>

          <div className="rbi-box">
            <h3>Completed</h3>
            <p>The borrowing request has been completed.</p>
          </div>

          <div className="rbi-box">
            <h3>Cancelled</h3>
            <p>The request was cancelled and will no longer continue.</p>
          </div>
        </div>
      </section>

      <section className="rbi-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic room borrowing problem or improve the
          experience of borrowers, staff, or administrators.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="rbi-grid">
          <div className="rbi-box">
            <h3>Borrower Experience Ideas</h3>
            <ul>
              <li>Request code receipt</li>
              <li>Available room filter</li>
              <li>Room details preview</li>
              <li>Capacity guide</li>
              <li>Room status lookup by request code</li>
              <li>Mobile-friendly borrowing form</li>
              <li>Room borrowing guidelines section</li>
              <li>Building or room type filter</li>
            </ul>
          </div>

          <div className="rbi-box">
            <h3>Staff Workflow Ideas</h3>
            <ul>
              <li>Quick status update buttons</li>
              <li>Staff remarks per request</li>
              <li>Schedule conflict warning</li>
              <li>Maintenance reason field</li>
              <li>Soft delete instead of permanent delete</li>
              <li>Sort requests by date or status</li>
              <li>Separate ongoing room list</li>
              <li>Room availability calendar</li>
            </ul>
          </div>

          <div className="rbi-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total rooms per building</li>
              <li>Available vs unavailable room summary</li>
              <li>Most borrowed room</li>
              <li>Daily room request count</li>
              <li>Completed vs pending summary</li>
              <li>Printable borrowing history</li>
              <li>Export records as CSV</li>
              <li>Room usage percentage</li>
            </ul>
          </div>
        </div>

        <div className="rbi-note">
          The best innovation features are useful, explainable, and connected to
          your chosen room borrowing scenario.
        </div>
      </section>

      <section className="rbi-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid room records?</li>
          <li>How do you make sure each Firebase room record has a unique key?</li>
          <li>How do you generate a unique room borrowing request code?</li>
          <li>How do you prevent users from borrowing unavailable rooms?</li>
          <li>How do you prevent invalid time ranges?</li>
          <li>How do you help staff find requests quickly?</li>
          <li>How do you clearly show the current request status?</li>
          <li>How do your added features improve the borrowing process?</li>
        </ol>
      </section>

      <section className="rbi-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Create new room records in Firebase.</li>
          <li>Read room records from Firebase.</li>
          <li>Update room status in Firebase.</li>
          <li>Delete room records from Firebase.</li>
          <li>Create new room borrowing request records in Firebase.</li>
          <li>Read borrowing request records from Firebase.</li>
          <li>Update borrowing request status in Firebase.</li>
          <li>Delete borrowing request records from Firebase.</li>
          <li>Search and filter room or request records.</li>
          <li>Generate room borrowing request codes.</li>
          <li>Validate required fields before saving data.</li>
          <li>Check room availability before accepting a request.</li>
          <li>Validate start time and end time.</li>
          <li>Use DOM manipulation to update page content.</li>
          <li>Use events such as button clicks, form submissions, and filters.</li>
          <li>Use functions to organize the code.</li>
          <li>
            Use your own logic to implement at least one creative or innovative
            feature.
          </li>
        </ol>
      </section>

      <section className="rbi-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Room Borrowing Concept:</strong> What type of room borrowing
            system is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What room borrowing problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will add rooms, submit requests,
            approve requests, and monitor room usage?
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
            <strong>Problem Solving:</strong> What logic did you use for room
            creation, request submission, availability checking, time
            validation, searching, filtering, and status updates?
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

      <section className="rbi-card">
        <h2>Important Reminders</h2>

        <div className="rbi-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="rbi-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>.
        </div>

        <div className="rbi-note">
          Firebase Realtime Database must be used to store and update room and
          borrowing request records.
        </div>

        <div className="rbi-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="rbi-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="rbi-card">
        <h2>Grading Criteria</h2>

        <div className="rbi-table-wrap">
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
                  Core functionality: room creation, request submission, request
                  approval, rejection, ongoing, completion, cancellation, search,
                  filter, and history management
                </td>
                <td className="rbi-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating,
                  deleting, and real-time display of room and request records
                </td>
                <td className="rbi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, request code generation,
                  availability checking, time validation, status handling, and
                  request management
                </td>
                <td className="rbi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="rbi-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, room clarity, request clarity, and ease of use
                </td>
                <td className="rbi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="rbi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="rbi-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="rbi-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default RoomBorrowInstructions;