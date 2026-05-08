import "./styles/repairInstructions.css";

function RepairInstructions() {
  return (
    <main className="rsi-page">
      <header className="rsi-header">
        <h1>Final Project: Firebase Repair Service Tracker</h1>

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
          Your task is to create a <strong>Repair Service Tracker</strong> using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow customers to submit repair requests, allow
          staff to update repair progress, and allow customers to track their
          repair using a repair ticket code.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="rsi-note">
          You will prepare a short project pitch where you explain your repair
          service concept, the repair tracking problem you are solving, the
          features you added, and how Firebase helps your system update repair
          records in real time.
        </div>
      </section>

      <section className="rsi-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a repair shop, school IT office, computer laboratory,
          maintenance department, or small service center needs a simple digital
          repair tracking system. Instead of using paper forms or manual text
          updates, customers can submit repair requests and staff can update the
          progress online.
        </p>

        <p>You may design your system for any repair-related concept such as:</p>

        <ul>
          <li>Computer repair tracking system</li>
          <li>Phone repair service tracker</li>
          <li>Appliance repair tracker</li>
          <li>School IT equipment repair tracker</li>
          <li>Laboratory equipment repair request system</li>
          <li>Furniture repair request system</li>
          <li>Maintenance service tracker</li>
          <li>Any creative repair service tracking system</li>
        </ul>
      </section>

      <section className="rsi-card">
        <h2>Required Project Files</h2>

        <pre className="rsi-file-tree">{`repair-service-tracker/
├── index.html
├── submit.html
├── staff.html
├── track.html
├── history.html
├── style.css
├── submit.js
├── staff.js
├── track.js
├── history.js
└── firebase.js`}</pre>

        <div className="rsi-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for repair request
          submission, staff repair processing, repair tracking, and repair
          history.
        </div>
      </section>

      <section className="rsi-card">
        <h2>Minimum Required Pages</h2>

        <div className="rsi-grid">
          <div className="rsi-box">
            <h3>1. Submit Repair Request Page</h3>
            <p>
              Allows customers to submit repair requests and receive a repair
              ticket code.
            </p>
          </div>

          <div className="rsi-box">
            <h3>2. Staff Panel Page</h3>
            <p>
              Allows staff to review repair tickets and update service progress,
              technician, remarks, and costs.
            </p>
          </div>

          <div className="rsi-box">
            <h3>3. Track Repair Page</h3>
            <p>
              Allows customers to enter their repair ticket code and check the
              current repair status.
            </p>
          </div>

          <div className="rsi-box">
            <h3>4. History Page</h3>
            <p>
              Displays all repair service records and allows filtering by repair
              status.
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
  "repairServiceTracker": {
    "repairs": {
      "repairId1": {
        "ticketCode": "REP-123456",
        "customerName": "Juan Dela Cruz",
        "contactNumber": "09123456789",
        "itemName": "Laptop",
        "itemType": "Computer",
        "issueDescription": "Laptop does not turn on.",
        "serviceType": "Repair",
        "priority": "Normal",
        "status": "Pending",
        "technicianName": "",
        "staffRemarks": "",
        "estimatedCost": 0,
        "finalCost": 0,
        "createdAt": "2026-05-08T10:30:00.000Z",
        "updatedAt": "",
        "completedAt": ""
      }
    }
  }
}`}</code>
        </pre>

        <div className="rsi-note">
          You may add extra nodes such as <code>technicians</code>,{" "}
          <code>repairLogs</code>, <code>parts</code>,{" "}
          <code>serviceCategories</code>, or <code>settings</code> if your
          innovation features need them.
        </div>
      </section>

      <section className="rsi-card">
        <h2>Minimum Submit Repair Request Page Requirements</h2>

        <ol>
          <li>Allow customers to submit a new repair service request.</li>
          <li>Collect the customer name.</li>
          <li>Collect the customer contact number.</li>
          <li>Collect the item name.</li>
          <li>
            Allow customers to select an item type such as{" "}
            <code>Electronics</code>, <code>Appliance</code>,{" "}
            <code>Computer</code>, <code>Mobile Device</code>,{" "}
            <code>Furniture</code>, or <code>Others</code>.
          </li>
          <li>
            Allow customers to select a service type such as{" "}
            <code>Inspection</code>, <code>Repair</code>,{" "}
            <code>Cleaning</code>, <code>Replacement</code>, or{" "}
            <code>Maintenance</code>.
          </li>
          <li>
            Allow customers to select priority such as <code>Low</code>,{" "}
            <code>Normal</code>, <code>High</code>, or <code>Urgent</code>.
          </li>
          <li>Collect the issue description.</li>
          <li>Validate required fields before saving.</li>
          <li>
            Generate a unique <strong>repair ticket code</strong> for every
            repair request.
          </li>
          <li>
            Save the repair request to Firebase under{" "}
            <code>repairServiceTracker/repairs</code>.
          </li>
          <li>
            Each new repair request must have a default status of{" "}
            <code>Pending</code>.
          </li>
          <li>Display the generated repair ticket code after submission.</li>
          <li>Clear the form after successful submission.</li>
          <li>
            Remind the customer to save the repair ticket code for tracking.
          </li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Minimum Staff Panel Page Requirements</h2>

        <ol>
          <li>
            Load all repair requests from Firebase under{" "}
            <code>repairServiceTracker/repairs</code>.
          </li>
          <li>Display the latest repair tickets first.</li>
          <li>
            Show ticket code, customer name, contact number, item name, item
            type, service type, priority, issue description, technician name,
            remarks, estimated cost, final cost, status, submitted date, and
            updated date.
          </li>
          <li>
            Allow searching by ticket code, customer name, contact number, item
            name, or technician name.
          </li>
          <li>
            Allow filtering by repair status such as <code>Pending</code>,{" "}
            <code>Diagnosed</code>, <code>Waiting for Parts</code>,{" "}
            <code>In Repair</code>, <code>Ready for Pickup</code>,{" "}
            <code>Completed</code>, and <code>Cancelled</code>.
          </li>
          <li>Allow staff to assign or update the technician name.</li>
          <li>Allow staff to add or update staff remarks.</li>
          <li>Allow staff to update estimated cost.</li>
          <li>Allow staff to update final cost.</li>
          <li>Allow updating a repair to <code>Diagnosed</code>.</li>
          <li>Allow updating a repair to <code>Waiting for Parts</code>.</li>
          <li>Allow updating a repair to <code>In Repair</code>.</li>
          <li>Allow updating a repair to <code>Ready for Pickup</code>.</li>
          <li>Allow updating a repair to <code>Completed</code>.</li>
          <li>Allow updating a repair to <code>Cancelled</code>.</li>
          <li>
            When a repair is marked as <code>Completed</code>, save the
            completed date and time.
          </li>
          <li>
            Display summary counts for Pending, Diagnosed, In Repair, and
            Completed repairs.
          </li>
          <li>Update the displayed records automatically when Firebase changes.</li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Minimum Track Repair Page Requirements</h2>

        <ol>
          <li>Allow customers to enter a repair ticket code.</li>
          <li>Search Firebase records using the entered ticket code.</li>
          <li>Display a message if no matching repair ticket is found.</li>
          <li>
            If a record is found, display customer name, item name, item type,
            service type, issue description, technician name, estimated cost,
            final cost, current status, remarks, and last updated time.
          </li>
          <li>
            Show a simple visual progress display for repair stages such as{" "}
            <code>Pending</code>, <code>Diagnosed</code>,{" "}
            <code>In Repair</code>, <code>Ready for Pickup</code>, and{" "}
            <code>Completed</code>.
          </li>
          <li>
            Update the displayed tracking information automatically when Firebase
            data changes.
          </li>
          <li>Make the tracking page easy for customers to understand.</li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Minimum History Page Requirements</h2>

        <ol>
          <li>Load all repair records from Firebase.</li>
          <li>Display the latest repair records first.</li>
          <li>
            Show ticket code, customer details, item details, issue description,
            technician, status, estimated cost, final cost, created date, and
            updated date.
          </li>
          <li>Allow filtering by repair status.</li>
          <li>Allow deleting repair records with confirmation.</li>
          <li>Make the history table readable on smaller screens.</li>
          <li>Show a message when no repair records are available.</li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Required Repair Fields</h2>

        <ul>
          <li>
            <strong>Repair Ticket Code</strong>
          </li>
          <li>
            <strong>Customer Name</strong>
          </li>
          <li>
            <strong>Contact Number</strong>
          </li>
          <li>
            <strong>Item Name</strong>
          </li>
          <li>
            <strong>Item Type</strong>
          </li>
          <li>
            <strong>Issue Description</strong>
          </li>
          <li>
            <strong>Service Type</strong>
          </li>
          <li>
            <strong>Priority</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Technician Name</strong>
          </li>
          <li>
            <strong>Staff Remarks</strong>
          </li>
          <li>
            <strong>Estimated Cost</strong>
          </li>
          <li>
            <strong>Final Cost</strong>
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

      <section className="rsi-card">
        <h2>Suggested Item Types</h2>

        <ul>
          <li>Electronics</li>
          <li>Appliance</li>
          <li>Computer</li>
          <li>Mobile Device</li>
          <li>Furniture</li>
          <li>Laboratory Equipment</li>
          <li>School Equipment</li>
          <li>Others</li>
        </ul>
      </section>

      <section className="rsi-card">
        <h2>Suggested Repair Statuses</h2>

        <div className="rsi-grid">
          <div className="rsi-box">
            <h3>Pending</h3>
            <p>The repair request has been submitted and is waiting for review.</p>
          </div>

          <div className="rsi-box">
            <h3>Diagnosed</h3>
            <p>The item has been checked and the issue has been identified.</p>
          </div>

          <div className="rsi-box">
            <h3>Waiting for Parts</h3>
            <p>The repair cannot continue yet because parts are not available.</p>
          </div>

          <div className="rsi-box">
            <h3>In Repair</h3>
            <p>The technician is currently repairing or servicing the item.</p>
          </div>

          <div className="rsi-box">
            <h3>Ready for Pickup</h3>
            <p>The item is repaired and ready to be claimed by the customer.</p>
          </div>

          <div className="rsi-box">
            <h3>Completed</h3>
            <p>The repair transaction has been completed.</p>
          </div>

          <div className="rsi-box">
            <h3>Cancelled</h3>
            <p>The repair request was cancelled and will no longer continue.</p>
          </div>
        </div>
      </section>

      <section className="rsi-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic repair tracking problem or improve the
          experience of customers, technicians, staff, or administrators.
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
              <li>Repair ticket receipt</li>
              <li>Repair status lookup by code</li>
              <li>Repair progress timeline</li>
              <li>Estimated completion date</li>
              <li>Cost estimate display</li>
              <li>Mobile-friendly tracking page</li>
              <li>Repair guidelines section</li>
              <li>Copy ticket code button</li>
            </ul>
          </div>

          <div className="rsi-box">
            <h3>Staff Workflow Ideas</h3>
            <ul>
              <li>Quick status update buttons</li>
              <li>Technician assignment</li>
              <li>Filter by priority</li>
              <li>Sort by newest, oldest, or urgency</li>
              <li>Highlight urgent repairs</li>
              <li>Soft delete instead of permanent delete</li>
              <li>Separate active repair list</li>
              <li>Repair notes or diagnosis log</li>
            </ul>
          </div>

          <div className="rsi-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total repairs today</li>
              <li>Completed vs pending summary</li>
              <li>Repairs per technician</li>
              <li>Total estimated repair cost</li>
              <li>Total final repair cost</li>
              <li>Most common item type</li>
              <li>Printable repair history</li>
              <li>Export records as CSV</li>
            </ul>
          </div>
        </div>

        <div className="rsi-note">
          The best innovation features are useful, explainable, and connected to
          your chosen repair service scenario.
        </div>
      </section>

      <section className="rsi-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid repair requests?</li>
          <li>How do you make sure each Firebase repair record has a unique key?</li>
          <li>How do you generate a unique repair ticket code?</li>
          <li>How do you help customers track their repair status?</li>
          <li>How do you clearly show the current repair progress?</li>
          <li>How do you help staff find active repair tickets quickly?</li>
          <li>How do you handle completed or cancelled repairs?</li>
          <li>How do your added features improve the repair service process?</li>
        </ol>
      </section>

      <section className="rsi-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Create new repair request records in Firebase.</li>
          <li>Read repair records from Firebase.</li>
          <li>Update repair status in Firebase.</li>
          <li>Update technician name in Firebase.</li>
          <li>Update staff remarks in Firebase.</li>
          <li>Update estimated and final repair costs in Firebase.</li>
          <li>Delete repair records from Firebase.</li>
          <li>Search repair records using a ticket code.</li>
          <li>Search and filter repair records by status or keyword.</li>
          <li>Generate repair ticket codes.</li>
          <li>Validate required fields before saving data.</li>
          <li>Save timestamps such as createdAt, updatedAt, and completedAt.</li>
          <li>Display real-time updates from Firebase.</li>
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
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Repair Service Concept:</strong> What type of repair
            tracking system is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What repair or service tracking problem
            does your system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will submit repair requests,
            update repair status, and track repairs?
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
            <strong>Problem Solving:</strong> What logic did you use for repair
            request submission, ticket code generation, status updates,
            technician assignment, cost updates, searching, filtering, and
            real-time tracking?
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

      <section className="rsi-card">
        <h2>Important Reminders</h2>

        <div className="rsi-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="rsi-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>.
        </div>

        <div className="rsi-note">
          Firebase Realtime Database must be used to store and update repair
          service records.
        </div>

        <div className="rsi-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="rsi-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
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
                  Core functionality: repair request submission, ticket code
                  generation, staff status updates, technician assignment, cost
                  updates, customer tracking, search, filter, and history
                  management
                </td>
                <td className="rsi-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating,
                  deleting, and real-time display of repair records
                </td>
                <td className="rsi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, ticket code lookup, status
                  handling, timestamp handling, cost handling, and clear repair
                  progress display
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
                  responsiveness, customer clarity, staff clarity, and ease of
                  use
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

export default RepairInstructions;