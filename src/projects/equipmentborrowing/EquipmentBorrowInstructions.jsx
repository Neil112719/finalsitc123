import "./styles/equipmentBorrowInstructions.css";

function EquipmentBorrowInstructions() {
  return (
    <main className="ebi-page">
      <header className="ebi-header">
        <h1>Final Project: Firebase Equipment Borrowing App</h1>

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

      <section className="ebi-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create an <strong>Equipment Borrowing App</strong>{" "}
          using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow staff to manage equipment inventory, allow
          users to submit equipment borrowing requests, and allow staff to
          approve, release, return, reject, or cancel borrowing records.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="ebi-note">
          You will prepare a short project pitch where you explain your
          equipment borrowing concept, the borrowing problem you are solving, the
          features you added, and how Firebase helps your system update
          equipment and request records in real time.
        </div>
      </section>

      <section className="ebi-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a school, office, laboratory, organization, or department
          needs a simple digital equipment borrowing system. Instead of using
          paper forms or manual logbooks, staff can record available equipment
          and borrowers can submit requests online.
        </p>

        <p>You may design your system for any equipment-related concept such as:</p>

        <ul>
          <li>School projector borrowing system</li>
          <li>Laboratory equipment borrowing system</li>
          <li>Sports equipment borrowing system</li>
          <li>IT equipment borrowing system</li>
          <li>Audio-visual equipment request system</li>
          <li>Office tools and supplies borrowing system</li>
          <li>Student organization equipment tracker</li>
          <li>Any creative equipment borrowing system</li>
        </ul>
      </section>

      <section className="ebi-card">
        <h2>Required Project Files</h2>

        <pre className="ebi-file-tree">{`equipment-borrowing-app/
├── index.html
├── equipment.html
├── request.html
├── staff.html
├── history.html
├── style.css
├── equipment.js
├── request.js
├── staff.js
├── history.js
└── firebase.js`}</pre>

        <div className="ebi-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for equipment management,
          borrowing request submission, staff request processing, and borrowing
          history.
        </div>
      </section>

      <section className="ebi-card">
        <h2>Minimum Required Pages</h2>

        <div className="ebi-grid">
          <div className="ebi-box">
            <h3>1. Equipment Manager Page</h3>
            <p>
              Allows staff to add equipment, manage equipment quantity, update
              availability, and delete equipment records.
            </p>
          </div>

          <div className="ebi-box">
            <h3>2. Borrow Request Page</h3>
            <p>
              Allows users to select available equipment and submit a borrowing
              request with borrower details, quantity, purpose, and dates.
            </p>
          </div>

          <div className="ebi-box">
            <h3>3. Staff Request Page</h3>
            <p>
              Allows staff to review requests and update request status such as
              Approved, Rejected, Released, Returned, or Cancelled.
            </p>
          </div>

          <div className="ebi-box">
            <h3>4. History Page</h3>
            <p>
              Displays all equipment borrowing records and allows filtering by
              request status.
            </p>
          </div>
        </div>
      </section>

      <section className="ebi-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "equipmentBorrowingApp": {
    "equipment": {
      "equipmentId1": {
        "equipmentName": "Projector",
        "category": "Audio Visual",
        "totalQuantity": 5,
        "availableQuantity": 5,
        "location": "IT Office",
        "condition": "Good",
        "description": "HDMI projector with remote and cable",
        "status": "Available",
        "createdAt": "2026-05-08T10:30:00.000Z",
        "updatedAt": ""
      }
    },

    "requests": {
      "requestId1": {
        "requestCode": "EQP-123456",
        "equipmentId": "equipmentId1",
        "equipmentName": "Projector",
        "category": "Audio Visual",
        "location": "IT Office",
        "quantity": 1,
        "borrowerName": "Juan Dela Cruz",
        "contactNumber": "09123456789",
        "organization": "BSIT 3A",
        "purpose": "Classroom presentation",
        "borrowDate": "2026-05-08",
        "returnDate": "2026-05-09",
        "status": "Pending",
        "staffRemarks": "",
        "createdAt": "2026-05-08T11:00:00.000Z",
        "updatedAt": "",
        "returnedAt": ""
      }
    }
  }
}`}</code>
        </pre>

        <div className="ebi-note">
          You may add extra nodes such as <code>categories</code>,{" "}
          <code>damageReports</code>, <code>maintenanceLogs</code>,{" "}
          <code>borrowerRecords</code>, or <code>settings</code> if your
          innovation features need them.
        </div>
      </section>

      <section className="ebi-card">
        <h2>Minimum Equipment Manager Page Requirements</h2>

        <ol>
          <li>Allow staff to add a new equipment record.</li>
          <li>Collect the equipment name.</li>
          <li>
            Allow staff to select an equipment category such as{" "}
            <code>Electronics</code>, <code>Sports</code>,{" "}
            <code>Laboratory</code>, <code>Audio Visual</code>,{" "}
            <code>Office</code>, or <code>Tools</code>.
          </li>
          <li>Collect the total quantity.</li>
          <li>Collect the storage location.</li>
          <li>
            Allow staff to select the condition such as{" "}
            <code>Excellent</code>, <code>Good</code>, <code>Fair</code>, or{" "}
            <code>Needs Repair</code>.
          </li>
          <li>Allow an optional equipment description.</li>
          <li>Validate required fields before saving.</li>
          <li>
            Save equipment records to Firebase under{" "}
            <code>equipmentBorrowingApp/equipment</code>.
          </li>
          <li>
            Each new equipment record must store both{" "}
            <code>totalQuantity</code> and <code>availableQuantity</code>.
          </li>
          <li>
            Each new equipment record must have a default status of{" "}
            <code>Available</code>.
          </li>
          <li>Display all equipment records in a card, table, or grid layout.</li>
          <li>Allow searching by equipment name, category, location, or status.</li>
          <li>
            Allow staff to update equipment status to <code>Available</code>.
          </li>
          <li>
            Allow staff to update equipment status to <code>Unavailable</code>.
          </li>
          <li>
            Allow staff to update equipment status to <code>Maintenance</code>.
          </li>
          <li>Allow staff to update equipment quantity.</li>
          <li>Allow staff to delete equipment with confirmation.</li>
          <li>Update the displayed records automatically when Firebase changes.</li>
        </ol>
      </section>

      <section className="ebi-card">
        <h2>Minimum Borrow Request Page Requirements</h2>

        <ol>
          <li>Load equipment records from Firebase.</li>
          <li>
            Only allow borrowing of equipment with status{" "}
            <code>Available</code> and available quantity greater than zero.
          </li>
          <li>Allow the borrower to select equipment.</li>
          <li>Display selected equipment details before request submission.</li>
          <li>Collect the borrower's full name.</li>
          <li>Collect the borrower's contact number.</li>
          <li>Collect the borrower's organization, section, or department.</li>
          <li>Collect the borrowing purpose.</li>
          <li>Collect the borrow date.</li>
          <li>Collect the expected return date.</li>
          <li>Collect the requested quantity.</li>
          <li>Validate required fields before submitting.</li>
          <li>Prevent the return date from being earlier than the borrow date.</li>
          <li>
            Prevent the requested quantity from exceeding the available
            quantity.
          </li>
          <li>
            Generate a unique <strong>request code</strong> for every borrowing
            request.
          </li>
          <li>
            Save the request to Firebase under{" "}
            <code>equipmentBorrowingApp/requests</code>.
          </li>
          <li>
            Each new request must have a default status of{" "}
            <code>Pending</code>.
          </li>
          <li>Display the request code after successful submission.</li>
          <li>Clear the form after successful submission.</li>
        </ol>
      </section>

      <section className="ebi-card">
        <h2>Minimum Staff Request Page Requirements</h2>

        <ol>
          <li>
            Load all borrowing requests from Firebase under{" "}
            <code>equipmentBorrowingApp/requests</code>.
          </li>
          <li>Display the latest borrowing requests first.</li>
          <li>
            Show request code, equipment name, category, quantity, borrower
            name, contact number, organization, purpose, borrow date, return
            date, status, and staff remarks.
          </li>
          <li>
            Allow searching by request code, equipment name, borrower name,
            organization, or purpose.
          </li>
          <li>
            Allow filtering by request status such as <code>Pending</code>,{" "}
            <code>Approved</code>, <code>Rejected</code>,{" "}
            <code>Released</code>, <code>Returned</code>, and{" "}
            <code>Cancelled</code>.
          </li>
          <li>
            Allow staff to update a request to <code>Approved</code>.
          </li>
          <li>
            Allow staff to update a request to <code>Rejected</code>.
          </li>
          <li>
            Allow staff to update a request to <code>Released</code>.
          </li>
          <li>
            Allow staff to update a request to <code>Returned</code>.
          </li>
          <li>
            Allow staff to update a request to <code>Cancelled</code>.
          </li>
          <li>Allow staff to enter remarks when updating request status.</li>
          <li>
            When a request is marked as <code>Released</code>, subtract the
            borrowed quantity from the equipment's available quantity.
          </li>
          <li>
            When a request is marked as <code>Returned</code>, add the borrowed
            quantity back to the equipment's available quantity.
          </li>
          <li>
            Prevent release if the available quantity is not enough.
          </li>
          <li>Display summary counts for pending, approved, released, and returned requests.</li>
        </ol>
      </section>

      <section className="ebi-card">
        <h2>Minimum History Page Requirements</h2>

        <ol>
          <li>
            Load all borrowing request records from Firebase.
          </li>
          <li>Display the latest borrowing records first.</li>
          <li>
            Show request code, equipment name, borrower, quantity, borrow date,
            return date, purpose, status, remarks, and submitted date.
          </li>
          <li>
            Allow filtering by request status.
          </li>
          <li>Allow deleting history records with confirmation.</li>
          <li>Make the history table readable on smaller screens.</li>
          <li>Show a message when no borrowing records are available.</li>
        </ol>
      </section>

      <section className="ebi-card">
        <h2>Required Equipment Fields</h2>

        <ul>
          <li>
            <strong>Equipment Name</strong>
          </li>
          <li>
            <strong>Category</strong>
          </li>
          <li>
            <strong>Total Quantity</strong>
          </li>
          <li>
            <strong>Available Quantity</strong>
          </li>
          <li>
            <strong>Storage Location</strong>
          </li>
          <li>
            <strong>Condition</strong>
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

      <section className="ebi-card">
        <h2>Required Borrowing Request Fields</h2>

        <ul>
          <li>
            <strong>Request Code</strong>
          </li>
          <li>
            <strong>Equipment ID</strong>
          </li>
          <li>
            <strong>Equipment Name</strong>
          </li>
          <li>
            <strong>Category</strong>
          </li>
          <li>
            <strong>Location</strong>
          </li>
          <li>
            <strong>Quantity</strong>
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
            <strong>Expected Return Date</strong>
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
            <strong>Returned At</strong>
          </li>
        </ul>
      </section>

      <section className="ebi-card">
        <h2>Suggested Equipment Categories</h2>

        <ul>
          <li>Electronics</li>
          <li>Audio Visual</li>
          <li>Laboratory</li>
          <li>Sports</li>
          <li>Office</li>
          <li>Tools</li>
          <li>Classroom Materials</li>
          <li>Event Equipment</li>
        </ul>
      </section>

      <section className="ebi-card">
        <h2>Suggested Equipment Statuses</h2>

        <div className="ebi-grid">
          <div className="ebi-box">
            <h3>Available</h3>
            <p>The equipment can be borrowed.</p>
          </div>

          <div className="ebi-box">
            <h3>Unavailable</h3>
            <p>The equipment cannot currently be borrowed.</p>
          </div>

          <div className="ebi-box">
            <h3>Maintenance</h3>
            <p>The equipment is under checking, repair, or maintenance.</p>
          </div>
        </div>
      </section>

      <section className="ebi-card">
        <h2>Suggested Request Statuses</h2>

        <div className="ebi-grid">
          <div className="ebi-box">
            <h3>Pending</h3>
            <p>The request has been submitted and is waiting for staff review.</p>
          </div>

          <div className="ebi-box">
            <h3>Approved</h3>
            <p>The request has been approved but the equipment is not yet released.</p>
          </div>

          <div className="ebi-box">
            <h3>Rejected</h3>
            <p>The request was not approved by staff.</p>
          </div>

          <div className="ebi-box">
            <h3>Released</h3>
            <p>The equipment has already been given to the borrower.</p>
          </div>

          <div className="ebi-box">
            <h3>Returned</h3>
            <p>The equipment has been returned by the borrower.</p>
          </div>

          <div className="ebi-box">
            <h3>Cancelled</h3>
            <p>The request was cancelled and will no longer continue.</p>
          </div>
        </div>
      </section>

      <section className="ebi-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic equipment borrowing problem or improve the
          experience of borrowers, staff, or administrators.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="ebi-grid">
          <div className="ebi-box">
            <h3>Borrower Experience Ideas</h3>
            <ul>
              <li>Request code receipt</li>
              <li>Available quantity display</li>
              <li>Category filter</li>
              <li>Equipment details preview</li>
              <li>Borrowing status lookup by request code</li>
              <li>Mobile-friendly borrowing form</li>
              <li>Borrowing guidelines section</li>
              <li>Expected return reminder display</li>
            </ul>
          </div>

          <div className="ebi-box">
            <h3>Staff Workflow Ideas</h3>
            <ul>
              <li>Quick status update buttons</li>
              <li>Staff remarks per request</li>
              <li>Quantity warning</li>
              <li>Maintenance reason field</li>
              <li>Damage report after return</li>
              <li>Soft delete instead of permanent delete</li>
              <li>Sort requests by date or status</li>
              <li>Separate released item list</li>
            </ul>
          </div>

          <div className="ebi-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total equipment per category</li>
              <li>Available vs borrowed summary</li>
              <li>Most borrowed equipment</li>
              <li>Overdue borrowing report</li>
              <li>Returned vs released summary</li>
              <li>Daily request count</li>
              <li>Printable borrowing history</li>
              <li>Export records as CSV</li>
            </ul>
          </div>
        </div>

        <div className="ebi-note">
          The best innovation features are useful, explainable, and connected to
          your chosen equipment borrowing scenario.
        </div>
      </section>

      <section className="ebi-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid equipment records?</li>
          <li>How do you make sure each Firebase equipment record has a unique key?</li>
          <li>How do you generate a unique borrowing request code?</li>
          <li>How do you prevent users from borrowing unavailable equipment?</li>
          <li>How do you prevent users from requesting more than the available quantity?</li>
          <li>How do you deduct quantity when equipment is released?</li>
          <li>How do you restore quantity when equipment is returned?</li>
          <li>How do you help staff find requests quickly?</li>
          <li>How do your added features improve the borrowing process?</li>
        </ol>
      </section>

      <section className="ebi-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Create new equipment records in Firebase.</li>
          <li>Read equipment records from Firebase.</li>
          <li>Update equipment status and quantity in Firebase.</li>
          <li>Delete equipment records from Firebase.</li>
          <li>Create new borrowing request records in Firebase.</li>
          <li>Read borrowing request records from Firebase.</li>
          <li>Update borrowing request status in Firebase.</li>
          <li>Delete borrowing request records from Firebase.</li>
          <li>Search and filter equipment or request records.</li>
          <li>Generate borrowing request codes.</li>
          <li>Validate required fields before saving data.</li>
          <li>Check available quantity before accepting a request.</li>
          <li>Deduct available quantity when equipment is released.</li>
          <li>Restore available quantity when equipment is returned.</li>
          <li>Use DOM manipulation to update page content.</li>
          <li>Use events such as button clicks, form submissions, and filters.</li>
          <li>Use functions to organize the code.</li>
          <li>
            Use your own logic to implement at least one creative or innovative
            feature.
          </li>
        </ol>
      </section>

      <section className="ebi-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Equipment Borrowing Concept:</strong> What type of equipment
            borrowing system is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What equipment borrowing problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will add equipment, submit
            requests, approve requests, release equipment, and record returns?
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
            equipment creation, request submission, quantity checking, quantity
            deduction, quantity restoration, searching, filtering, and status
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

      <section className="ebi-card">
        <h2>Important Reminders</h2>

        <div className="ebi-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="ebi-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>.
        </div>

        <div className="ebi-note">
          Firebase Realtime Database must be used to store and update equipment
          and borrowing request records.
        </div>

        <div className="ebi-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="ebi-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="ebi-card">
        <h2>Grading Criteria</h2>

        <div className="ebi-table-wrap">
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
                  Core functionality: equipment creation, request submission,
                  request approval, release, return, cancellation, search,
                  filter, and history management
                </td>
                <td className="ebi-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating,
                  deleting, and real-time display of equipment and request
                  records
                </td>
                <td className="ebi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, request code generation, quantity
                  checking, quantity deduction, quantity restoration, and status
                  handling
                </td>
                <td className="ebi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="ebi-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, equipment clarity, request clarity, and ease
                  of use
                </td>
                <td className="ebi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="ebi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="ebi-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="ebi-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default EquipmentBorrowInstructions;