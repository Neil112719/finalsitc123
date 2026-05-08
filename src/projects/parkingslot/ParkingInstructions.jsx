import "./styles/parkingInstructions.css";

function ParkingInstructions() {
  return (
    <main className="pki-page">
      <header className="pki-header">
        <h1>Final Project: Firebase Parking Slot Monitor</h1>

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

      <section className="pki-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Parking Slot Monitor</strong> using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow staff to add parking slots, update slot
          availability, monitor real-time parking status, and view parking
          activity history.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="pki-note">
          You will prepare a short project pitch where you explain your parking
          monitor concept, the parking problem you are solving, the features you
          added, and how Firebase helps your system update parking slot records
          in real time.
        </div>
      </section>

      <section className="pki-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a school, mall, office, apartment, or small business needs
          a simple digital parking monitor. Instead of manually checking
          available spaces, staff can update each parking slot and users can
          quickly see which slots are available, occupied, reserved, or under
          maintenance.
        </p>

        <p>You may design your system for any parking-related concept such as:</p>

        <ul>
          <li>School parking slot monitor</li>
          <li>Mall parking availability board</li>
          <li>Office parking tracker</li>
          <li>Apartment or condominium parking monitor</li>
          <li>Motorcycle parking tracker</li>
          <li>Event parking assistance board</li>
          <li>Reserved parking slot management system</li>
          <li>Any creative parking monitoring system</li>
        </ul>
      </section>

      <section className="pki-card">
        <h2>Required Project Files</h2>

        <pre className="pki-file-tree">{`parking-slot-monitor/
├── index.html
├── manage.html
├── history.html
├── style.css
├── monitor.js
├── manage.js
├── history.js
└── firebase.js`}</pre>

        <div className="pki-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for parking monitoring,
          slot management, and parking history.
        </div>
      </section>

      <section className="pki-card">
        <h2>Minimum Required Pages</h2>

        <div className="pki-grid">
          <div className="pki-box">
            <h3>1. Monitor Page</h3>
            <p>
              Displays the real-time parking slot status so users can quickly
              see available, occupied, reserved, and maintenance slots.
            </p>
          </div>

          <div className="pki-box">
            <h3>2. Manage Slots Page</h3>
            <p>
              Allows staff to add parking slots, search slots, update slot
              status, record vehicle details, and delete slots when needed.
            </p>
          </div>

          <div className="pki-box">
            <h3>3. Parking History Page</h3>
            <p>
              Displays recorded parking slot updates, including slot number,
              status changes, vehicle details, and update time.
            </p>
          </div>
        </div>
      </section>

      <section className="pki-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "parkingSlotMonitor": {
    "slots": {
      "slotId1": {
        "slotNumber": "A-01",
        "area": "Basement A",
        "vehicleType": "Car",
        "status": "Available",
        "plateNumber": "",
        "driverName": "",
        "createdAt": "2026-05-08T10:30:00.000Z",
        "updatedAt": "2026-05-08T10:30:00.000Z"
      }
    },

    "logs": {
      "logId1": {
        "slotId": "slotId1",
        "slotNumber": "A-01",
        "area": "Basement A",
        "vehicleType": "Car",
        "status": "Occupied",
        "plateNumber": "ABC-1234",
        "driverName": "Juan Dela Cruz",
        "createdAt": "2026-05-08T11:00:00.000Z"
      }
    }
  }
}`}</code>
        </pre>

        <div className="pki-note">
          You may add extra nodes such as <code>areas</code>,{" "}
          <code>reservations</code>, <code>drivers</code>,{" "}
          <code>parkingRates</code>, or <code>settings</code> if your innovation
          features need them.
        </div>
      </section>

      <section className="pki-card">
        <h2>Minimum Monitor Page Requirements</h2>

        <ol>
          <li>Load all parking slots from Firebase.</li>
          <li>Display the total number of parking slots.</li>
          <li>Display the number of available slots.</li>
          <li>Display the number of occupied slots.</li>
          <li>Display the number of reserved slots.</li>
          <li>Display the number of maintenance slots.</li>
          <li>Show each parking slot in a clear visual layout.</li>
          <li>
            Use different visual indicators for <code>Available</code>,{" "}
            <code>Occupied</code>, <code>Reserved</code>, and{" "}
            <code>Maintenance</code>.
          </li>
          <li>Allow filtering by parking status.</li>
          <li>Allow filtering by area or zone.</li>
          <li>Show vehicle plate number and driver name for occupied slots.</li>
          <li>Update automatically when Firebase data changes.</li>
          <li>Show a message when there are no parking slots available.</li>
        </ol>
      </section>

      <section className="pki-card">
        <h2>Minimum Manage Slots Page Requirements</h2>

        <ol>
          <li>Allow staff to add a new parking slot.</li>
          <li>Collect the parking slot number.</li>
          <li>Collect the parking area or zone.</li>
          <li>
            Allow the staff to select vehicle type such as <code>Car</code>,{" "}
            <code>Motorcycle</code>, <code>Van</code>, or <code>PWD</code>.
          </li>
          <li>Validate required fields before saving.</li>
          <li>
            Save new parking slots to Firebase under{" "}
            <code>parkingSlotMonitor/slots</code>.
          </li>
          <li>
            Each new slot must have a default status of{" "}
            <code>Available</code>.
          </li>
          <li>Display all parking slots in a card, table, or grid layout.</li>
          <li>Allow searching by slot number, area, vehicle type, or status.</li>
          <li>
            Allow staff to update slot status to <code>Available</code>.
          </li>
          <li>
            Allow staff to update slot status to <code>Occupied</code>.
          </li>
          <li>
            Allow staff to update slot status to <code>Reserved</code>.
          </li>
          <li>
            Allow staff to update slot status to <code>Maintenance</code>.
          </li>
          <li>
            When marking a slot as occupied, collect the plate number and driver
            name.
          </li>
          <li>Allow staff to delete a parking slot with confirmation.</li>
          <li>Update automatically when Firebase data changes.</li>
        </ol>
      </section>

      <section className="pki-card">
        <h2>Minimum Parking History Page Requirements</h2>

        <ol>
          <li>
            Load parking history records from Firebase under{" "}
            <code>parkingSlotMonitor/logs</code>.
          </li>
          <li>Display the latest parking activity first.</li>
          <li>
            Show slot number, area, vehicle type, status, plate number, driver
            name, and date updated.
          </li>
          <li>
            Allow filtering by status: <code>All</code>,{" "}
            <code>Available</code>, <code>Occupied</code>,{" "}
            <code>Reserved</code>, and <code>Maintenance</code>.
          </li>
          <li>Allow deleting parking history records with confirmation.</li>
          <li>Make the history table readable on smaller screens.</li>
          <li>Show a message when no history records are available.</li>
        </ol>
      </section>

      <section className="pki-card">
        <h2>Required Parking Slot Fields</h2>

        <ul>
          <li>
            <strong>Slot Number</strong>
          </li>
          <li>
            <strong>Area / Zone</strong>
          </li>
          <li>
            <strong>Vehicle Type</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Plate Number</strong>
          </li>
          <li>
            <strong>Driver Name</strong>
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Updated At</strong>
          </li>
        </ul>
      </section>

      <section className="pki-card">
        <h2>Required Parking History Fields</h2>

        <ul>
          <li>
            <strong>Slot ID</strong>
          </li>
          <li>
            <strong>Slot Number</strong>
          </li>
          <li>
            <strong>Area / Zone</strong>
          </li>
          <li>
            <strong>Vehicle Type</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Plate Number</strong>
          </li>
          <li>
            <strong>Driver Name</strong>
          </li>
          <li>
            <strong>Created At</strong>
          </li>
        </ul>
      </section>

      <section className="pki-card">
        <h2>Suggested Parking Statuses</h2>

        <div className="pki-grid">
          <div className="pki-box">
            <h3>Available</h3>
            <p>The slot is open and can be used by a vehicle.</p>
          </div>

          <div className="pki-box">
            <h3>Occupied</h3>
            <p>The slot is currently being used by a vehicle.</p>
          </div>

          <div className="pki-box">
            <h3>Reserved</h3>
            <p>The slot is reserved and should not be used by other drivers.</p>
          </div>

          <div className="pki-box">
            <h3>Maintenance</h3>
            <p>The slot is temporarily unavailable due to maintenance or issues.</p>
          </div>
        </div>
      </section>

      <section className="pki-card">
        <h2>Suggested Vehicle Types</h2>

        <ul>
          <li>Car</li>
          <li>Motorcycle</li>
          <li>Van</li>
          <li>Truck</li>
          <li>PWD</li>
          <li>Reserved Staff Parking</li>
          <li>Visitor Parking</li>
        </ul>
      </section>

      <section className="pki-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic parking problem or improve the experience of
          drivers, guards, staff, or administrators.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="pki-grid">
          <div className="pki-box">
            <h3>Driver Experience Ideas</h3>
            <ul>
              <li>Available slot counter</li>
              <li>Area or zone filter</li>
              <li>Slot search</li>
              <li>Highlight nearest available slot</li>
              <li>Parking status guide</li>
              <li>Reserved slot label</li>
              <li>Mobile-friendly parking board</li>
              <li>Simple public display mode</li>
            </ul>
          </div>

          <div className="pki-box">
            <h3>Staff Workflow Ideas</h3>
            <ul>
              <li>Quick status update buttons</li>
              <li>Plate number recording</li>
              <li>Driver name recording</li>
              <li>Maintenance reason field</li>
              <li>Duplicate slot warning</li>
              <li>Activity log per slot</li>
              <li>Soft delete instead of permanent delete</li>
              <li>Sort slots by area or status</li>
            </ul>
          </div>

          <div className="pki-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total slots per area</li>
              <li>Available vs occupied summary</li>
              <li>Parking utilization percentage</li>
              <li>Most occupied area</li>
              <li>Maintenance slot report</li>
              <li>Daily parking activity count</li>
              <li>Printable parking history</li>
              <li>Export records as CSV</li>
            </ul>
          </div>
        </div>

        <div className="pki-note">
          The best innovation features are useful, explainable, and connected to
          your chosen parking scenario.
        </div>
      </section>

      <section className="pki-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid parking slot records?</li>
          <li>How do you make sure each Firebase parking slot has a unique key?</li>
          <li>How do you clearly show if a slot is available or occupied?</li>
          <li>How do you record vehicle details when a slot becomes occupied?</li>
          <li>How do you create a history log when a slot status changes?</li>
          <li>How do you help users quickly find available slots?</li>
          <li>How do you prevent accidental slot deletion or wrong updates?</li>
          <li>How do your added features improve parking monitoring?</li>
        </ol>
      </section>

      <section className="pki-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Create new parking slots in Firebase.</li>
          <li>Read parking slots from Firebase.</li>
          <li>Update parking slot status in Firebase.</li>
          <li>Save vehicle information when a slot is occupied.</li>
          <li>Create parking history logs when status changes.</li>
          <li>Read parking history records from Firebase.</li>
          <li>Search and filter parking slot records.</li>
          <li>Filter monitor display by status and area.</li>
          <li>Calculate parking summary totals.</li>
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

      <section className="pki-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Parking Concept:</strong> What type of parking monitor is
            your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What parking-related problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will monitor slots, update
            parking status, and view parking availability?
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
            <strong>Problem Solving:</strong> What logic did you use for slot
            creation, status updating, vehicle recording, searching, filtering,
            and history logs?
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

      <section className="pki-card">
        <h2>Important Reminders</h2>

        <div className="pki-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="pki-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>.
        </div>

        <div className="pki-note">
          Firebase Realtime Database must be used to store and update parking
          slot records.
        </div>

        <div className="pki-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="pki-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="pki-card">
        <h2>Grading Criteria</h2>

        <div className="pki-table-wrap">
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
                  Core functionality: slot creation, monitor display, status
                  updates, vehicle recording, search, filter, and history
                </td>
                <td className="pki-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating,
                  deleting, and logging of parking slot records
                </td>
                <td className="pki-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, unique records, status handling,
                  summary calculation, vehicle details, and history logs
                </td>
                <td className="pki-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="pki-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, parking clarity, and ease of use
                </td>
                <td className="pki-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="pki-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="pki-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="pki-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default ParkingInstructions;