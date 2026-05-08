import "./styles/reservationInstructions.css";

function ReservationInstructions() {
  return (
    <main className="rsi-page">
      <header className="rsi-header">
        <h1>Final Project: Firebase Simple Reservation System</h1>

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

      <section className="rsi-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Simple Reservation System</strong>{" "}
          using{" "}
          <strong>
            plain HTML, CSS, JavaScript, and Firebase Realtime Database
          </strong>
          . The system should allow users to create reservations, allow staff or
          admins to manage reservations, and display reservation records in an
          organized way.
        </p>

        <p>
          This project is not only about completing the required features. You
          are expected to design a system that solves a realistic reservation
          problem. Your output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="rsi-note">
          You will prepare a short project pitch where you explain your concept,
          your added innovations, the problems you encountered, and how your
          system improves the reservation process.
        </div>
      </section>

      <section className="rsi-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a business, school office, clinic, laboratory, library,
          restaurant, or event organizer needs a simple way to manage
          reservations. Users should be able to choose a date, time, and service
          or resource. Staff should be able to approve, decline, cancel, or
          complete reservations.
        </p>

        <p>You are free to choose your own reservation concept, such as:</p>

        <ul>
          <li>Restaurant table reservation system</li>
          <li>Clinic appointment reservation system</li>
          <li>Computer laboratory reservation system</li>
          <li>Library discussion room reservation system</li>
          <li>School facility reservation system</li>
          <li>Hotel or room booking system</li>
          <li>Event seat reservation system</li>
          <li>Salon or barber appointment system</li>
          <li>Equipment borrowing reservation system</li>
          <li>Any creative reservation-based concept</li>
        </ul>

        <div className="rsi-note">
          Your design, labels, colors, fields, and features should match the
          concept you choose. A clinic appointment system should feel different
          from a restaurant, hotel, school facility, or event reservation system.
        </div>
      </section>

      <section className="rsi-card">
        <h2>Required Project Files</h2>

        <pre className="rsi-file-tree">{`reservation-system/
├── index.html
├── admin.html
├── calendar.html
├── history.html
├── style.css
├── customer.js
├── admin.js
├── calendar.js
├── history.js
└── firebase.js`}</pre>

        <div className="rsi-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for customer reservation,
          admin management, calendar or schedule view, and reservation history.
        </div>
      </section>

      <section className="rsi-card">
        <h2>Minimum Required Pages</h2>

        <div className="rsi-grid">
          <div className="rsi-box">
            <h3>1. Customer Reservation Page</h3>
            <p>
              Allows users to submit a reservation request by choosing a date,
              time, resource, service, and entering their contact information.
            </p>
          </div>

          <div className="rsi-box">
            <h3>2. Admin / Staff Page</h3>
            <p>
              Allows staff to view reservation requests and update their status
              as approved, declined, cancelled, or completed.
            </p>
          </div>

          <div className="rsi-box">
            <h3>3. Schedule / Calendar Page</h3>
            <p>
              Displays upcoming reservations in a clear schedule view so users
              or staff can see reserved dates and time slots.
            </p>
          </div>

          <div className="rsi-box">
            <h3>4. Reservation History Page</h3>
            <p>
              Shows past reservations, completed reservations, cancelled
              reservations, and declined reservations for review.
            </p>
          </div>
        </div>
      </section>

      <section className="rsi-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "resources": {
    "resourceId1": {
      "name": "Table 1",
      "type": "Table",
      "capacity": 4,
      "isActive": true
    },
    "resourceId2": {
      "name": "Computer Lab A",
      "type": "Laboratory",
      "capacity": 30,
      "isActive": true
    }
  },

  "reservations": {
    "reservationId1": {
      "reservationCode": "RSV123456",
      "customerName": "Juan Dela Cruz",
      "contactNumber": "09123456789",
      "email": "juan@example.com",
      "resourceId": "resourceId1",
      "resourceName": "Table 1",
      "reservationDate": "2026-05-20",
      "startTime": "10:00",
      "endTime": "11:00",
      "numberOfGuests": 4,
      "notes": "Near the window if possible",
      "status": "pending",
      "createdAt": "2026-05-08T10:30:00.000Z",
      "updatedAt": ""
    }
  }
}`}</code>
        </pre>

        <div className="rsi-note">
          You may add extra nodes such as <code>settings</code>,{" "}
          <code>blockedDates</code>, <code>reports</code>,{" "}
          <code>notifications</code>, or <code>staffLogs</code> if your
          innovation features need them.
        </div>
      </section>

      <section className="rsi-card">
        <h2>Minimum Customer Page Requirements</h2>

        <ol>
          <li>Load available resources or services from Firebase.</li>
          <li>Allow the user to select a resource, service, or reservation type.</li>
          <li>Allow the user to choose a reservation date.</li>
          <li>Allow the user to choose a start time and end time.</li>
          <li>Collect basic customer details such as name and contact number.</li>
          <li>Allow optional notes or special requests.</li>
          <li>Validate required fields before submitting.</li>
          <li>Prevent empty or invalid reservation requests.</li>
          <li>
            Generate a unique <strong>reservation code</strong>.
          </li>
          <li>
            Save the reservation to Firebase under the{" "}
            <code>reservations</code> node.
          </li>
          <li>
            Each new reservation must have a default status of{" "}
            <code>pending</code>.
          </li>
          <li>
            Display the reservation code clearly after successful submission.
          </li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Minimum Admin / Staff Page Requirements</h2>

        <ol>
          <li>Display all pending reservation requests.</li>
          <li>Allow staff to view full reservation details.</li>
          <li>
            Allow staff to mark a reservation as <code>approved</code>.
          </li>
          <li>
            Allow staff to mark a reservation as <code>declined</code>.
          </li>
          <li>
            Allow staff to mark a reservation as <code>cancelled</code>.
          </li>
          <li>
            Allow staff to mark a reservation as <code>completed</code>.
          </li>
          <li>Save update timestamps whenever the status changes.</li>
          <li>Update Firebase whenever reservation data changes.</li>
          <li>Allow staff to add, edit, disable, or enable resources.</li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Minimum Schedule / Calendar Page Requirements</h2>

        <ol>
          <li>
            Load reservations from Firebase under the{" "}
            <code>reservations</code> node.
          </li>
          <li>Display upcoming approved reservations.</li>
          <li>Show the reservation date, time, resource, and customer name.</li>
          <li>Allow basic filtering by date or resource.</li>
          <li>Display reservations in a clear schedule or calendar-style layout.</li>
          <li>Update automatically when Firebase data changes.</li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Minimum Reservation History Page Requirements</h2>

        <ol>
          <li>
            Load all reservation records from Firebase under the{" "}
            <code>reservations</code> node.
          </li>
          <li>
            Display reservations with statuses such as <code>approved</code>,{" "}
            <code>declined</code>, <code>cancelled</code>, and{" "}
            <code>completed</code>.
          </li>
          <li>Display the latest reservation records first.</li>
          <li>
            Show reservation code, customer name, resource, date, time, and
            status.
          </li>
          <li>Allow basic filtering by status, date, or resource.</li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Resource Management Requirements</h2>

        <p>
          The admin page or staff section should allow management of reservable
          resources or services.
        </p>

        <ol>
          <li>Display all available resources or services.</li>
          <li>Add a new resource or service.</li>
          <li>Edit an existing resource or service.</li>
          <li>Disable or enable a resource or service.</li>
          <li>
            Each resource or service should have:
            <ul>
              <li>Name</li>
              <li>Type or category</li>
              <li>Capacity or limit, if applicable</li>
              <li>Active or inactive status</li>
            </ul>
          </li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic reservation problem or improve the experience
          of customers, staff, or managers.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="rsi-grid">
          <div className="rsi-box">
            <h3>Customer Experience Ideas</h3>
            <ul>
              <li>Reservation code lookup</li>
              <li>Available time slot display</li>
              <li>Unavailable date warning</li>
              <li>Confirmation summary before submitting</li>
              <li>Customer notes or special requests</li>
              <li>Estimated duration selection</li>
              <li>Mobile-friendly reservation ticket</li>
              <li>Reminder message layout</li>
            </ul>
          </div>

          <div className="rsi-box">
            <h3>Staff Workflow Ideas</h3>
            <ul>
              <li>Approval queue</li>
              <li>Decline reason</li>
              <li>Cancel reason</li>
              <li>Double-booking warning</li>
              <li>Resource availability toggle</li>
              <li>Admin notes</li>
              <li>Reservation search</li>
              <li>Staff activity log</li>
            </ul>
          </div>

          <div className="rsi-box">
            <h3>Management Ideas</h3>
            <ul>
              <li>Daily reservation summary</li>
              <li>Most reserved resource</li>
              <li>Peak reservation hours</li>
              <li>Approved vs cancelled chart</li>
              <li>Occupancy or capacity tracking</li>
              <li>Blocked dates management</li>
              <li>Reservation analytics dashboard</li>
              <li>Exportable reservation history</li>
            </ul>
          </div>
        </div>

        <div className="rsi-note">
          The best innovation features are those that are useful, explainable,
          and connected to your chosen reservation concept.
        </div>
      </section>

      <section className="rsi-card">
        <h2>Problem-Solving Expectations</h2>

        <p>
          Your project will be evaluated not only by whether it works, but also
          by how well you solve common application problems.
        </p>

        <ol>
          <li>How do you prevent empty or invalid reservation requests?</li>
          <li>How do you prevent duplicate reservation codes?</li>
          <li>How do you prevent double-booking of the same resource?</li>
          <li>How do you handle unavailable dates or inactive resources?</li>
          <li>How do you make the admin workflow easy to understand?</li>
          <li>How do you keep reservation statuses accurate in Firebase?</li>
          <li>How do you make the schedule easy to read?</li>
          <li>How do your added features improve the reservation experience?</li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Read available resources or services from Firebase.</li>
          <li>Create new reservations in Firebase.</li>
          <li>Read pending and approved reservations.</li>
          <li>Update reservation status.</li>
          <li>Create, edit, and disable resources or services.</li>
          <li>Validate required fields before saving data.</li>
          <li>Use DOM manipulation to update page content.</li>
          <li>Use events such as button clicks, form submissions, and filters.</li>
          <li>Use functions to organize the code.</li>
          <li>
            Use your own logic to implement at least one creative or innovative
            feature.
          </li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Required Resource Fields</h2>

        <ul>
          <li>
            <strong>Resource / Service Name</strong>
          </li>
          <li>
            <strong>Type or Category</strong>
          </li>
          <li>
            <strong>Capacity or Limit</strong>
          </li>
          <li>
            <strong>Active Status</strong>
          </li>
        </ul>
      </section>

      <section className="rsi-card">
        <h2>Required Reservation Fields</h2>

        <ul>
          <li>
            <strong>Reservation Code</strong>
          </li>
          <li>
            <strong>Customer Name</strong>
          </li>
          <li>
            <strong>Contact Number</strong>
          </li>
          <li>
            <strong>Resource / Service</strong>
          </li>
          <li>
            <strong>Reservation Date</strong>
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
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Updated At</strong>
          </li>
        </ul>
      </section>

      <section className="rsi-card">
        <h2>Project Pitch Requirement</h2>

        <p>
          Each group must prepare a short presentation or pitch after completing
          the project. The pitch should explain both the technical side and the
          creative value of your system.
        </p>

        <ol>
          <li>
            <strong>Reservation Concept:</strong> What type of business,
            facility, or organization is your reservation system designed for?
          </li>
          <li>
            <strong>Problem:</strong> What reservation-related problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will use the customer page, admin
            page, schedule page, and history page?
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
            <strong>Problem Solving:</strong> What logic did you use for
            reservation creation, status updates, and double-booking prevention?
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

        <div className="rsi-note">
          During the pitch, be ready to demonstrate your system live and explain
          the logic behind your most important features. Every member should be
          able to explain at least one part of the project.
        </div>
      </section>

      <section className="rsi-card">
        <h2>Sample Output Preview</h2>

        <div className="rsi-sample-layout">
          <div>
            <p>
              Your final design does not need to look exactly like this. You are
              encouraged to design your own interface as long as the system is
              usable, organized, responsive, and functional.
            </p>

            <p>
              Your design should match your chosen reservation concept. For
              example, a restaurant reservation system may look different from a
              clinic appointment system, room booking system, or laboratory
              reservation system.
            </p>
          </div>

          <div className="rsi-mockup">
            <div className="rsi-preview">
              <div className="rsi-preview-top">Reservation System</div>

              <div className="rsi-preview-body">
                <div className="rsi-preview-form">
                  <strong>Book Reservation</strong>
                  <div className="rsi-preview-input"></div>
                  <div className="rsi-preview-input"></div>
                  <div className="rsi-preview-input short"></div>
                  <div className="rsi-preview-button">Reserve Now</div>
                </div>

                <div className="rsi-preview-list">
                  <strong>Upcoming</strong>
                  <p>RSV123456 - Table 1</p>
                  <p>RSV123457 - Room A</p>
                  <p>RSV123458 - Lab B</p>
                </div>
              </div>

              <div className="rsi-preview-bottom">
                <div>Pending</div>
                <div>Approved</div>
                <div>Completed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rsi-card">
        <h2>Important Reminders</h2>

        <div className="rsi-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="rsi-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>
        </div>

        <div className="rsi-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="rsi-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>

        <div className="rsi-note">
          Make sure your app works using a local server such as Live Server in
          Visual Studio Code.
        </div>
      </section>

      <section className="rsi-card">
        <h2>Grading Criteria</h2>

        <div className="rsi-table-wrap">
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
                  Core functionality: reservation creation, admin management,
                  schedule view, and history page
                </td>
                <td className="rsi-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating, and
                  managing of reservation data
                </td>
                <td className="rsi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, reservation code uniqueness,
                  double-booking prevention, and status management
                </td>
                <td className="rsi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="rsi-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, schedule clarity, and ease of use
                </td>
                <td className="rsi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="rsi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="rsi-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="rsi-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default ReservationInstructions;