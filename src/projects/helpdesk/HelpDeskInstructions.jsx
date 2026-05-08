import "./styles/helpDeskInstructions.css";

function HelpDeskInstructions() {
  return (
    <main className="hdi-page">
      <header className="hdi-header">
        <h1>Final Project: Firebase Help Desk Ticketing System</h1>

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

      <section className="hdi-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Simple Help Desk Ticketing System</strong>{" "}
          using{" "}
          <strong>
            plain HTML, CSS, JavaScript, and Firebase Realtime Database
          </strong>
          . The system should allow users to submit support tickets and allow
          staff or administrators to view, update, resolve, or track ticket
          records.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="hdi-note">
          You will prepare a short project pitch where you explain your help desk
          concept, the support problem you are solving, the features you added,
          and how Firebase helps your system update ticket records in real time.
        </div>
      </section>

      <section className="hdi-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a school, office, computer laboratory, organization, or
          small business needs a simple online help desk system. Users should be
          able to report problems or request help. Staff should be able to view
          submitted tickets, update the ticket status, and track resolved or
          unresolved concerns.
        </p>

        <p>You may design your system for any help desk concept such as:</p>

        <ul>
          <li>School IT support ticketing system</li>
          <li>Computer laboratory issue reporting system</li>
          <li>Office maintenance request system</li>
          <li>Student concern reporting system</li>
          <li>Equipment repair request system</li>
          <li>Website bug report tracker</li>
          <li>Customer support ticket board</li>
          <li>Any creative support or issue-tracking system</li>
        </ul>
      </section>

      <section className="hdi-card">
        <h2>Required Project Files</h2>

        <pre className="hdi-file-tree">{`help-desk-ticketing-system/
├── index.html
├── staff.html
├── history.html
├── style.css
├── requester.js
├── staff.js
├── history.js
└── firebase.js`}</pre>

        <div className="hdi-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for ticket submission,
          staff ticket management, and ticket history.
        </div>
      </section>

      <section className="hdi-card">
        <h2>Minimum Required Pages</h2>

        <div className="hdi-grid">
          <div className="hdi-box">
            <h3>1. Requester Page</h3>
            <p>
              Allows users to submit a help desk ticket with their information,
              issue details, category, and priority level.
            </p>
          </div>

          <div className="hdi-box">
            <h3>2. Staff / Admin Page</h3>
            <p>
              Allows staff to view tickets, update ticket status, assign a
              handler, add notes, or resolve tickets.
            </p>
          </div>

          <div className="hdi-box">
            <h3>3. Ticket History Page</h3>
            <p>
              Displays all submitted tickets, including open, in progress,
              resolved, cancelled, or closed records.
            </p>
          </div>
        </div>
      </section>

      <section className="hdi-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "helpDeskTickets": {
    "ticketId1": {
      "ticketCode": "TCK-123456",
      "requesterName": "Juan Dela Cruz",
      "requesterContact": "09123456789",
      "department": "BSIT Department",
      "category": "Computer Problem",
      "priority": "High",
      "subject": "Computer will not turn on",
      "description": "The computer in Lab 2, Unit 14 is not powering on.",
      "location": "Computer Lab 2",
      "status": "Open",
      "assignedTo": "",
      "staffNotes": "",
      "createdAt": "2026-05-08T10:30:00.000Z",
      "updatedAt": "",
      "resolvedAt": ""
    }
  }
}`}</code>
        </pre>

        <div className="hdi-note">
          You may add extra nodes such as <code>categories</code>,{" "}
          <code>staffUsers</code>, <code>ticketLogs</code>,{" "}
          <code>notifications</code>, or <code>settings</code> if your
          innovation features need them.
        </div>
      </section>

      <section className="hdi-card">
        <h2>Minimum Requester Page Requirements</h2>

        <ol>
          <li>Allow the user to submit a new help desk ticket.</li>
          <li>Collect the requester's name.</li>
          <li>Collect contact information such as phone number or email.</li>
          <li>Collect the requester's department, section, or office.</li>
          <li>Allow the user to select a ticket category.</li>
          <li>Allow the user to select a priority level.</li>
          <li>Collect a short ticket subject.</li>
          <li>Collect a detailed description of the issue or request.</li>
          <li>Collect the location of the issue, if applicable.</li>
          <li>Validate required fields before submitting.</li>
          <li>
            Generate a unique <strong>ticket code</strong> for every ticket.
          </li>
          <li>
            Save the ticket to Firebase under the{" "}
            <code>helpDeskTickets</code> node.
          </li>
          <li>
            Each new ticket must have a default status of <code>Open</code>.
          </li>
          <li>Display the ticket code after successful submission.</li>
          <li>Clear the form after successful submission.</li>
        </ol>
      </section>

      <section className="hdi-card">
        <h2>Minimum Staff / Admin Page Requirements</h2>

        <ol>
          <li>Load all help desk tickets from Firebase.</li>
          <li>Display tickets in a clean table, card, or queue layout.</li>
          <li>
            Show ticket code, requester name, category, priority, subject,
            location, status, and date submitted.
          </li>
          <li>
            Allow filtering by status such as <code>Open</code>,{" "}
            <code>In Progress</code>, <code>Resolved</code>,{" "}
            <code>Cancelled</code>, or <code>Closed</code>.
          </li>
          <li>Allow searching by ticket code, requester name, subject, or category.</li>
          <li>
            Allow staff to update the ticket status to{" "}
            <code>In Progress</code>.
          </li>
          <li>
            Allow staff to update the ticket status to <code>Resolved</code>.
          </li>
          <li>
            Allow staff to update the ticket status to <code>Cancelled</code>.
          </li>
          <li>
            Allow staff to update the ticket status to <code>Closed</code>.
          </li>
          <li>Allow staff to assign a handler or staff name.</li>
          <li>Allow staff to add staff notes or resolution notes.</li>
          <li>Save timestamps whenever the ticket status changes.</li>
          <li>Update automatically when Firebase data changes.</li>
        </ol>
      </section>

      <section className="hdi-card">
        <h2>Minimum Ticket History Page Requirements</h2>

        <ol>
          <li>
            Load all tickets from Firebase under the{" "}
            <code>helpDeskTickets</code> node.
          </li>
          <li>
            Display tickets with statuses such as <code>Open</code>,{" "}
            <code>In Progress</code>, <code>Resolved</code>,{" "}
            <code>Cancelled</code>, and <code>Closed</code>.
          </li>
          <li>Display the latest tickets first.</li>
          <li>
            Show ticket code, requester name, category, priority, subject,
            status, assigned staff, created date, updated date, and resolved
            date.
          </li>
          <li>Allow filtering by status, category, or priority.</li>
          <li>Make the history table readable on smaller screens.</li>
        </ol>
      </section>

      <section className="hdi-card">
        <h2>Required Ticket Fields</h2>

        <ul>
          <li>
            <strong>Ticket Code</strong>
          </li>
          <li>
            <strong>Requester Name</strong>
          </li>
          <li>
            <strong>Requester Contact</strong>
          </li>
          <li>
            <strong>Department / Section / Office</strong>
          </li>
          <li>
            <strong>Category</strong>
          </li>
          <li>
            <strong>Priority</strong>
          </li>
          <li>
            <strong>Subject</strong>
          </li>
          <li>
            <strong>Description</strong>
          </li>
          <li>
            <strong>Location</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Assigned To</strong>
          </li>
          <li>
            <strong>Staff Notes</strong>
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Updated At</strong>
          </li>
          <li>
            <strong>Resolved At</strong>
          </li>
        </ul>
      </section>

      <section className="hdi-card">
        <h2>Suggested Ticket Statuses</h2>

        <div className="hdi-grid">
          <div className="hdi-box">
            <h3>Open</h3>
            <p>The ticket has been submitted but has not yet been handled.</p>
          </div>

          <div className="hdi-box">
            <h3>In Progress</h3>
            <p>The ticket is currently being checked or processed by staff.</p>
          </div>

          <div className="hdi-box">
            <h3>Resolved</h3>
            <p>The problem has been fixed or the request has been completed.</p>
          </div>

          <div className="hdi-box">
            <h3>Cancelled</h3>
            <p>The ticket was cancelled because it is no longer needed or valid.</p>
          </div>

          <div className="hdi-box">
            <h3>Closed</h3>
            <p>The ticket is finished and no further action is needed.</p>
          </div>
        </div>
      </section>

      <section className="hdi-card">
        <h2>Suggested Ticket Categories</h2>

        <ul>
          <li>Computer Problem</li>
          <li>Internet / Network Problem</li>
          <li>Account or Login Concern</li>
          <li>Printer or Equipment Issue</li>
          <li>Software Installation Request</li>
          <li>Room or Facility Concern</li>
          <li>Website or System Bug</li>
          <li>General Support Request</li>
        </ul>
      </section>

      <section className="hdi-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic help desk problem or improve the experience of
          requesters, staff, or administrators.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="hdi-grid">
          <div className="hdi-box">
            <h3>Requester Experience Ideas</h3>
            <ul>
              <li>Ticket code lookup</li>
              <li>Ticket receipt after submission</li>
              <li>Priority color badges</li>
              <li>Category guide or help text</li>
              <li>Confirmation before submitting</li>
              <li>Contact copy button</li>
              <li>Mobile-friendly ticket form</li>
              <li>Estimated response message</li>
            </ul>
          </div>

          <div className="hdi-box">
            <h3>Staff Workflow Ideas</h3>
            <ul>
              <li>Assign ticket to staff</li>
              <li>Staff notes or resolution notes</li>
              <li>Ticket status timeline</li>
              <li>Urgent ticket highlight</li>
              <li>Old open ticket warning</li>
              <li>Quick status buttons</li>
              <li>Activity log per ticket</li>
              <li>Soft delete instead of permanent delete</li>
            </ul>
          </div>

          <div className="hdi-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total open tickets</li>
              <li>Total resolved tickets</li>
              <li>Tickets by category</li>
              <li>Tickets by priority</li>
              <li>Daily ticket summary</li>
              <li>Most common issue category</li>
              <li>Resolved vs unresolved report</li>
              <li>Printable ticket history</li>
            </ul>
          </div>
        </div>

        <div className="hdi-note">
          The best innovation features are useful, explainable, and connected to
          your chosen help desk scenario.
        </div>
      </section>

      <section className="hdi-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid ticket submissions?</li>
          <li>How do you generate a unique ticket code?</li>
          <li>How do you help staff find urgent tickets quickly?</li>
          <li>How do you clearly show the current status of a ticket?</li>
          <li>How do you track who handled or updated the ticket?</li>
          <li>How do you prevent accidental ticket deletion or wrong updates?</li>
          <li>How do you make the staff page easy to understand?</li>
          <li>How do your added features improve the help desk process?</li>
        </ol>
      </section>

      <section className="hdi-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Create new help desk tickets in Firebase.</li>
          <li>Read submitted tickets from Firebase.</li>
          <li>Update ticket status in Firebase.</li>
          <li>Update assigned staff or staff notes in Firebase.</li>
          <li>Read ticket history from Firebase.</li>
          <li>Search and filter ticket records.</li>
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

      <section className="hdi-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Help Desk Concept:</strong> What type of support system is
            your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What support-related problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will submit tickets, manage
            tickets, and review history?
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
            <strong>Problem Solving:</strong> What logic did you use for ticket
            creation, ticket code generation, searching, filtering, and status
            updates?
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

      <section className="hdi-card">
        <h2>Important Reminders</h2>

        <div className="hdi-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="hdi-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>.
        </div>

        <div className="hdi-note">
          Firebase Realtime Database must be used to store and update ticket
          records.
        </div>

        <div className="hdi-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="hdi-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="hdi-card">
        <h2>Grading Criteria</h2>

        <div className="hdi-table-wrap">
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
                  Core functionality: ticket submission, staff management,
                  status updates, search, filter, and ticket history
                </td>
                <td className="hdi-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating, and
                  managing of help desk tickets
                </td>
                <td className="hdi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, ticket code generation, priority
                  handling, status updates, and staff notes
                </td>
                <td className="hdi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="hdi-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, ticket clarity, and ease of use
                </td>
                <td className="hdi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="hdi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="hdi-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="hdi-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default HelpDeskInstructions;