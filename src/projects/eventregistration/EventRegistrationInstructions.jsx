import "./styles/eventRegistrationInstructions.css";

function EventRegistrationInstructions() {
  return (
    <main className="eri-page">
      <header className="eri-header">
        <h1>Final Project: Firebase Event Registration App</h1>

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

      <section className="eri-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create an <strong>Event Registration App</strong>{" "}
          using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow organizers to create events, allow
          participants to register for available events, and allow administrators
          or organizers to manage registration records.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="eri-note">
          You will prepare a short project pitch where you explain your event
          registration concept, the registration problem you are solving, the
          features you added, and how Firebase helps your system update event
          and registration records in real time.
        </div>
      </section>

      <section className="eri-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a school, organization, club, office, or community group
          needs a simple digital event registration system. Instead of using
          paper forms or manual lists, organizers can create events and
          participants can register online.
        </p>

        <p>You may design your system for any event-related concept such as:</p>

        <ul>
          <li>School seminar registration system</li>
          <li>Workshop registration system</li>
          <li>Student organization event registration</li>
          <li>Competition sign-up system</li>
          <li>Club activity registration</li>
          <li>Community event registration</li>
          <li>Training session registration</li>
          <li>Any creative event registration system</li>
        </ul>
      </section>

      <section className="eri-card">
        <h2>Required Project Files</h2>

        <pre className="eri-file-tree">{`event-registration-app/
├── index.html
├── create-event.html
├── registrations.html
├── style.css
├── register.js
├── create-event.js
├── registrations.js
└── firebase.js`}</pre>

        <div className="eri-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for event creation,
          participant registration, and registration management.
        </div>
      </section>

      <section className="eri-card">
        <h2>Minimum Required Pages</h2>

        <div className="eri-grid">
          <div className="eri-box">
            <h3>1. Create Event Page</h3>
            <p>
              Allows organizers to create events with title, date, time,
              location, category, capacity, description, and event status.
            </p>
          </div>

          <div className="eri-box">
            <h3>2. Register Page</h3>
            <p>
              Allows participants to choose an available event and submit their
              registration details.
            </p>
          </div>

          <div className="eri-box">
            <h3>3. Registrations Page</h3>
            <p>
              Displays all registration records and allows organizers to update
              registration status or delete records when needed.
            </p>
          </div>
        </div>
      </section>

      <section className="eri-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "eventRegistrationApp": {
    "events": {
      "eventId1": {
        "eventCode": "EVT-123456",
        "eventTitle": "Web Development Seminar",
        "eventDate": "2026-05-08",
        "eventTime": "09:00",
        "location": "AVR Room",
        "category": "Seminar",
        "capacity": 50,
        "description": "A seminar about HTML, CSS, JavaScript, and Firebase.",
        "status": "Open",
        "createdAt": "2026-05-08T10:30:00.000Z",
        "updatedAt": ""
      }
    },

    "registrations": {
      "registrationId1": {
        "registrationCode": "REG-123456",
        "eventId": "eventId1",
        "eventCode": "EVT-123456",
        "eventTitle": "Web Development Seminar",
        "eventDate": "2026-05-08",
        "eventTime": "09:00",
        "location": "AVR Room",
        "participantName": "Juan Dela Cruz",
        "email": "juan@example.com",
        "contactNumber": "09123456789",
        "courseOrDepartment": "BSIT 3A",
        "status": "Registered",
        "createdAt": "2026-05-08T11:00:00.000Z",
        "updatedAt": ""
      }
    }
  }
}`}</code>
        </pre>

        <div className="eri-note">
          You may add extra nodes such as <code>attendanceLogs</code>,{" "}
          <code>eventCategories</code>, <code>organizers</code>,{" "}
          <code>feedback</code>, or <code>settings</code> if your innovation
          features need them.
        </div>
      </section>

      <section className="eri-card">
        <h2>Minimum Create Event Page Requirements</h2>

        <ol>
          <li>Allow the organizer to create a new event.</li>
          <li>Collect the event title.</li>
          <li>Collect the event date.</li>
          <li>Collect the event time.</li>
          <li>Collect the event location.</li>
          <li>
            Allow the organizer to select an event category such as{" "}
            <code>Seminar</code>, <code>Workshop</code>,{" "}
            <code>Competition</code>, <code>Meeting</code>, or{" "}
            <code>School Event</code>.
          </li>
          <li>Collect the maximum participant capacity.</li>
          <li>Allow an optional event description.</li>
          <li>Validate required fields before saving.</li>
          <li>
            Generate a unique <strong>event code</strong> for every event.
          </li>
          <li>
            Save the event to Firebase under{" "}
            <code>eventRegistrationApp/events</code>.
          </li>
          <li>
            Each new event must have a default status of <code>Open</code>.
          </li>
          <li>Allow organizers to update event status to Open, Closed, or Cancelled.</li>
          <li>Allow organizers to delete events with confirmation.</li>
          <li>Display all created events in a clean card or table layout.</li>
          <li>Allow searching by event code, title, location, or category.</li>
        </ol>
      </section>

      <section className="eri-card">
        <h2>Minimum Register Page Requirements</h2>

        <ol>
          <li>Load available events from Firebase.</li>
          <li>Only allow registration for events with status <code>Open</code>.</li>
          <li>Allow the participant to select an event.</li>
          <li>Display selected event details before registration.</li>
          <li>Collect the participant's full name.</li>
          <li>Collect the participant's email address.</li>
          <li>Collect the participant's contact number.</li>
          <li>Collect the participant's course, section, department, or office.</li>
          <li>Validate required fields before submitting.</li>
          <li>
            Generate a unique <strong>registration code</strong> for every
            registration.
          </li>
          <li>
            Save the registration to Firebase under{" "}
            <code>eventRegistrationApp/registrations</code>.
          </li>
          <li>
            Each new registration must have a default status of{" "}
            <code>Registered</code>.
          </li>
          <li>Check if the event capacity has already been reached.</li>
          <li>Prevent registration if the event is already full.</li>
          <li>Display the registration code after successful submission.</li>
          <li>Clear the form after successful registration.</li>
        </ol>
      </section>

      <section className="eri-card">
        <h2>Minimum Registrations Page Requirements</h2>

        <ol>
          <li>
            Load all registration records from Firebase under{" "}
            <code>eventRegistrationApp/registrations</code>.
          </li>
          <li>Display the latest registration records first.</li>
          <li>
            Show registration code, participant name, email, contact number,
            event title, event date, event time, location, course or department,
            status, and date registered.
          </li>
          <li>
            Allow searching by registration code, event title, participant name,
            email, or contact number.
          </li>
          <li>
            Allow filtering by registration status such as{" "}
            <code>Registered</code>, <code>Attended</code>, or{" "}
            <code>Cancelled</code>.
          </li>
          <li>
            Allow organizers to update registration status to{" "}
            <code>Registered</code>.
          </li>
          <li>
            Allow organizers to update registration status to{" "}
            <code>Attended</code>.
          </li>
          <li>
            Allow organizers to update registration status to{" "}
            <code>Cancelled</code>.
          </li>
          <li>Allow deleting registration records with confirmation.</li>
          <li>Display summary counts for total, registered, attended, and cancelled records.</li>
          <li>Make the registrations table readable on smaller screens.</li>
        </ol>
      </section>

      <section className="eri-card">
        <h2>Required Event Fields</h2>

        <ul>
          <li>
            <strong>Event Code</strong>
          </li>
          <li>
            <strong>Event Title</strong>
          </li>
          <li>
            <strong>Event Date</strong>
          </li>
          <li>
            <strong>Event Time</strong>
          </li>
          <li>
            <strong>Location</strong>
          </li>
          <li>
            <strong>Category</strong>
          </li>
          <li>
            <strong>Capacity</strong>
          </li>
          <li>
            <strong>Description</strong>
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

      <section className="eri-card">
        <h2>Required Registration Fields</h2>

        <ul>
          <li>
            <strong>Registration Code</strong>
          </li>
          <li>
            <strong>Event ID</strong>
          </li>
          <li>
            <strong>Event Code</strong>
          </li>
          <li>
            <strong>Event Title</strong>
          </li>
          <li>
            <strong>Event Date</strong>
          </li>
          <li>
            <strong>Event Time</strong>
          </li>
          <li>
            <strong>Location</strong>
          </li>
          <li>
            <strong>Participant Name</strong>
          </li>
          <li>
            <strong>Email</strong>
          </li>
          <li>
            <strong>Contact Number</strong>
          </li>
          <li>
            <strong>Course / Department</strong>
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

      <section className="eri-card">
        <h2>Suggested Event Statuses</h2>

        <div className="eri-grid">
          <div className="eri-box">
            <h3>Open</h3>
            <p>The event is available and participants can still register.</p>
          </div>

          <div className="eri-box">
            <h3>Closed</h3>
            <p>The event is no longer accepting new registrations.</p>
          </div>

          <div className="eri-box">
            <h3>Cancelled</h3>
            <p>The event has been cancelled and should no longer accept participants.</p>
          </div>
        </div>
      </section>

      <section className="eri-card">
        <h2>Suggested Registration Statuses</h2>

        <div className="eri-grid">
          <div className="eri-box">
            <h3>Registered</h3>
            <p>The participant successfully registered for the event.</p>
          </div>

          <div className="eri-box">
            <h3>Attended</h3>
            <p>The participant attended or checked in during the event.</p>
          </div>

          <div className="eri-box">
            <h3>Cancelled</h3>
            <p>The participant cancelled or was removed from the registration list.</p>
          </div>
        </div>
      </section>

      <section className="eri-card">
        <h2>Suggested Event Categories</h2>

        <ul>
          <li>Seminar</li>
          <li>Workshop</li>
          <li>Competition</li>
          <li>Meeting</li>
          <li>School Event</li>
          <li>Community Event</li>
          <li>Training</li>
          <li>Orientation</li>
        </ul>
      </section>

      <section className="eri-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic event registration problem or improve the
          experience of participants, organizers, or administrators.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="eri-grid">
          <div className="eri-box">
            <h3>Participant Experience Ideas</h3>
            <ul>
              <li>Registration code receipt</li>
              <li>Event search and category filter</li>
              <li>Remaining slots display</li>
              <li>Event details preview</li>
              <li>Registration confirmation message</li>
              <li>Mobile-friendly registration form</li>
              <li>Event schedule display</li>
              <li>Registration lookup by code</li>
            </ul>
          </div>

          <div className="eri-box">
            <h3>Organizer Workflow Ideas</h3>
            <ul>
              <li>Quick status update buttons</li>
              <li>Capacity warning</li>
              <li>Closed event warning</li>
              <li>Duplicate email warning</li>
              <li>Attendance check-in feature</li>
              <li>Soft delete instead of permanent delete</li>
              <li>Sort registrations by event or date</li>
              <li>Activity log for event updates</li>
            </ul>
          </div>

          <div className="eri-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total registrations per event</li>
              <li>Remaining slot count</li>
              <li>Attended vs registered summary</li>
              <li>Most popular event</li>
              <li>Events by category</li>
              <li>Daily registration count</li>
              <li>Printable registration list</li>
              <li>Export registrations as CSV</li>
            </ul>
          </div>
        </div>

        <div className="eri-note">
          The best innovation features are useful, explainable, and connected to
          your chosen event registration scenario.
        </div>
      </section>

      <section className="eri-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid event records?</li>
          <li>How do you generate a unique event code?</li>
          <li>How do you generate a unique registration code?</li>
          <li>How do you prevent registration when an event is closed?</li>
          <li>How do you prevent registration when capacity is full?</li>
          <li>How do you clearly show the current registration status?</li>
          <li>How do you help organizers find participants quickly?</li>
          <li>How do your added features improve the registration process?</li>
        </ol>
      </section>

      <section className="eri-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Create new event records in Firebase.</li>
          <li>Read event records from Firebase.</li>
          <li>Update event status in Firebase.</li>
          <li>Delete event records from Firebase.</li>
          <li>Create new registration records in Firebase.</li>
          <li>Read registration records from Firebase.</li>
          <li>Update registration status in Firebase.</li>
          <li>Delete registration records from Firebase.</li>
          <li>Search and filter events or registration records.</li>
          <li>Check event capacity before accepting a registration.</li>
          <li>Generate event codes and registration codes.</li>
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

      <section className="eri-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Event Concept:</strong> What type of event registration
            system is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What event registration problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will create events, register for
            events, and manage registration records?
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
            <strong>Problem Solving:</strong> What logic did you use for event
            creation, registration, capacity checking, searching, filtering, and
            status updates?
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

      <section className="eri-card">
        <h2>Important Reminders</h2>

        <div className="eri-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="eri-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>.
        </div>

        <div className="eri-note">
          Firebase Realtime Database must be used to store and update event and
          registration records.
        </div>

        <div className="eri-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="eri-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="eri-card">
        <h2>Grading Criteria</h2>

        <div className="eri-table-wrap">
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
                  Core functionality: event creation, participant registration,
                  event status updates, registration status updates, search,
                  filter, capacity checking, and record management
                </td>
                <td className="eri-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating, and
                  deleting of event and registration records
                </td>
                <td className="eri-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, event code generation,
                  registration code generation, capacity checking, status
                  handling, and registration control
                </td>
                <td className="eri-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="eri-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, event clarity, registration clarity, and ease
                  of use
                </td>
                <td className="eri-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="eri-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="eri-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="eri-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default EventRegistrationInstructions;