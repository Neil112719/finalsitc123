import "./styles/deliveryInstructions.css";

function DeliveryInstructions() {
  return (
    <main className="dti-page">
      <header className="dti-header">
        <h1>Final Project: Firebase Simple Delivery Tracker</h1>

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

      <section className="dti-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Simple Delivery Tracker</strong>{" "}
          using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow staff to create delivery records, allow riders
          to update delivery progress, and allow customers to track their
          delivery using a tracking code.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="dti-note">
          You will prepare a short project pitch where you explain your delivery
          tracker concept, the delivery problem you are solving, the features
          you added, and how Firebase helps your system update delivery records
          in real time.
        </div>
      </section>

      <section className="dti-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a small business, canteen, school store, courier service,
          or online seller needs a simple digital delivery tracking system.
          Instead of sending manual text updates, staff can create delivery
          records, riders can update the progress, and customers can check their
          delivery status using a tracking code.
        </p>

        <p>You may design your system for any delivery-related concept such as:</p>

        <ul>
          <li>Canteen food delivery tracker</li>
          <li>School document delivery tracker</li>
          <li>Online shop delivery tracker</li>
          <li>Small courier tracking system</li>
          <li>Package delivery status board</li>
          <li>Water delivery tracker</li>
          <li>Laundry delivery tracker</li>
          <li>Any creative delivery tracking system</li>
        </ul>
      </section>

      <section className="dti-card">
        <h2>Required Project Files</h2>

        <pre className="dti-file-tree">{`simple-delivery-tracker/
├── index.html
├── create.html
├── rider.html
├── track.html
├── history.html
├── style.css
├── create.js
├── rider.js
├── track.js
├── history.js
└── firebase.js`}</pre>

        <div className="dti-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for creating deliveries,
          rider status updates, customer tracking, and delivery history.
        </div>
      </section>

      <section className="dti-card">
        <h2>Minimum Required Pages</h2>

        <div className="dti-grid">
          <div className="dti-box">
            <h3>1. Create Delivery Page</h3>
            <p>
              Allows staff to create delivery records and generate a tracking
              code for each delivery.
            </p>
          </div>

          <div className="dti-box">
            <h3>2. Rider Panel Page</h3>
            <p>
              Allows riders or staff to update delivery status such as Pending,
              Picked Up, In Transit, Delivered, Failed Delivery, or Cancelled.
            </p>
          </div>

          <div className="dti-box">
            <h3>3. Track Delivery Page</h3>
            <p>
              Allows customers to enter a tracking code and view the current
              delivery progress.
            </p>
          </div>

          <div className="dti-box">
            <h3>4. History Page</h3>
            <p>
              Displays all delivery records and allows filtering by delivery
              status.
            </p>
          </div>
        </div>
      </section>

      <section className="dti-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "simpleDeliveryTracker": {
    "deliveries": {
      "deliveryId1": {
        "trackingCode": "DLV-123456",
        "customerName": "Juan Dela Cruz",
        "contactNumber": "09123456789",
        "address": "Sample Street, Sample City",
        "itemName": "Food Package",
        "deliveryFee": 50,
        "riderName": "Pedro Santos",
        "notes": "Call customer before delivery.",
        "status": "Pending",
        "createdAt": "2026-05-08T10:30:00.000Z",
        "updatedAt": "",
        "deliveredAt": ""
      }
    }
  }
}`}</code>
        </pre>

        <div className="dti-note">
          You may add extra nodes such as <code>riders</code>,{" "}
          <code>deliveryLogs</code>, <code>failedDeliveryReasons</code>,{" "}
          <code>areas</code>, or <code>settings</code> if your innovation
          features need them.
        </div>
      </section>

      <section className="dti-card">
        <h2>Minimum Create Delivery Page Requirements</h2>

        <ol>
          <li>Allow staff to create a new delivery record.</li>
          <li>Collect the customer name.</li>
          <li>Collect the customer contact number.</li>
          <li>Collect the complete delivery address.</li>
          <li>Collect the item or order name.</li>
          <li>Collect the delivery fee.</li>
          <li>Allow staff to assign a rider name.</li>
          <li>Allow staff to add optional delivery notes.</li>
          <li>Validate required fields before saving.</li>
          <li>
            Generate a unique <strong>tracking code</strong> for every delivery.
          </li>
          <li>
            Save the delivery record to Firebase under{" "}
            <code>simpleDeliveryTracker/deliveries</code>.
          </li>
          <li>
            Each new delivery record must have a default status of{" "}
            <code>Pending</code>.
          </li>
          <li>Display the generated tracking code after saving.</li>
          <li>Display all created delivery records.</li>
          <li>
            Allow searching by tracking code, customer name, contact number,
            rider name, or status.
          </li>
          <li>Allow deleting delivery records with confirmation.</li>
          <li>Update the displayed records automatically when Firebase changes.</li>
        </ol>
      </section>

      <section className="dti-card">
        <h2>Minimum Rider Panel Page Requirements</h2>

        <ol>
          <li>
            Load all delivery records from Firebase under{" "}
            <code>simpleDeliveryTracker/deliveries</code>.
          </li>
          <li>Display the latest delivery records first.</li>
          <li>
            Show tracking code, customer name, contact number, item name,
            address, rider name, delivery fee, notes, and status.
          </li>
          <li>
            Allow searching by tracking code, customer name, contact number,
            rider name, or address.
          </li>
          <li>
            Allow filtering by delivery status such as <code>Pending</code>,{" "}
            <code>Picked Up</code>, <code>In Transit</code>,{" "}
            <code>Delivered</code>, <code>Failed Delivery</code>, and{" "}
            <code>Cancelled</code>.
          </li>
          <li>Allow the rider name to be updated when changing status.</li>
          <li>Allow updating a delivery to <code>Pending</code>.</li>
          <li>Allow updating a delivery to <code>Picked Up</code>.</li>
          <li>Allow updating a delivery to <code>In Transit</code>.</li>
          <li>Allow updating a delivery to <code>Delivered</code>.</li>
          <li>Allow updating a delivery to <code>Failed Delivery</code>.</li>
          <li>Allow updating a delivery to <code>Cancelled</code>.</li>
          <li>
            When a delivery is marked as <code>Delivered</code>, save the
            delivery completion date and time.
          </li>
          <li>
            Display summary counts for Pending, Picked Up, In Transit, and
            Delivered deliveries.
          </li>
        </ol>
      </section>

      <section className="dti-card">
        <h2>Minimum Track Delivery Page Requirements</h2>

        <ol>
          <li>Allow customers to enter a tracking code.</li>
          <li>Search Firebase records using the entered tracking code.</li>
          <li>Display a message if no matching delivery record is found.</li>
          <li>
            If a record is found, display customer name, item name, contact
            number, address, rider name, current status, and last updated time.
          </li>
          <li>
            Show a simple visual progress display for delivery stages such as{" "}
            <code>Pending</code>, <code>Picked Up</code>,{" "}
            <code>In Transit</code>, and <code>Delivered</code>.
          </li>
          <li>
            Update the displayed tracking information automatically when Firebase
            data changes.
          </li>
          <li>Make the tracking page easy for customers to understand.</li>
        </ol>
      </section>

      <section className="dti-card">
        <h2>Minimum History Page Requirements</h2>

        <ol>
          <li>Load all delivery records from Firebase.</li>
          <li>Display the latest delivery records first.</li>
          <li>
            Show tracking code, customer details, item name, address, rider,
            delivery fee, status, created date, and updated date.
          </li>
          <li>Allow filtering by delivery status.</li>
          <li>Allow deleting history records with confirmation.</li>
          <li>Make the history table readable on smaller screens.</li>
          <li>Show a message when no delivery records are available.</li>
        </ol>
      </section>

      <section className="dti-card">
        <h2>Required Delivery Fields</h2>

        <ul>
          <li>
            <strong>Tracking Code</strong>
          </li>
          <li>
            <strong>Customer Name</strong>
          </li>
          <li>
            <strong>Contact Number</strong>
          </li>
          <li>
            <strong>Delivery Address</strong>
          </li>
          <li>
            <strong>Item / Order Name</strong>
          </li>
          <li>
            <strong>Delivery Fee</strong>
          </li>
          <li>
            <strong>Rider Name</strong>
          </li>
          <li>
            <strong>Notes</strong>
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
          <li>
            <strong>Delivered At</strong>
          </li>
        </ul>
      </section>

      <section className="dti-card">
        <h2>Suggested Delivery Statuses</h2>

        <div className="dti-grid">
          <div className="dti-box">
            <h3>Pending</h3>
            <p>The delivery record has been created but is not yet picked up.</p>
          </div>

          <div className="dti-box">
            <h3>Picked Up</h3>
            <p>The rider has received or picked up the item for delivery.</p>
          </div>

          <div className="dti-box">
            <h3>In Transit</h3>
            <p>The item is currently on the way to the customer.</p>
          </div>

          <div className="dti-box">
            <h3>Delivered</h3>
            <p>The item has been successfully delivered to the customer.</p>
          </div>

          <div className="dti-box">
            <h3>Failed Delivery</h3>
            <p>The rider was unable to complete the delivery.</p>
          </div>

          <div className="dti-box">
            <h3>Cancelled</h3>
            <p>The delivery was cancelled and will no longer continue.</p>
          </div>
        </div>
      </section>

      <section className="dti-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic delivery tracking problem or improve the
          experience of customers, riders, or staff.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="dti-grid">
          <div className="dti-box">
            <h3>Customer Experience Ideas</h3>
            <ul>
              <li>Tracking code receipt</li>
              <li>Delivery progress timeline</li>
              <li>Estimated delivery time display</li>
              <li>Customer status lookup page</li>
              <li>Delivery instructions or notes</li>
              <li>Mobile-friendly tracking layout</li>
              <li>Clear failed delivery message</li>
              <li>Copy tracking code button</li>
            </ul>
          </div>

          <div className="dti-box">
            <h3>Rider Workflow Ideas</h3>
            <ul>
              <li>Quick status update buttons</li>
              <li>Rider assignment field</li>
              <li>Failed delivery reason</li>
              <li>Delivery area filter</li>
              <li>Sort deliveries by status</li>
              <li>Separate active delivery list</li>
              <li>Delivery notes highlight</li>
              <li>Completed delivery timestamp</li>
            </ul>
          </div>

          <div className="dti-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total deliveries today</li>
              <li>Delivered vs pending summary</li>
              <li>Failed delivery count</li>
              <li>Total delivery fee collection</li>
              <li>Deliveries per rider</li>
              <li>Printable delivery history</li>
              <li>Export records as CSV</li>
              <li>Daily delivery count</li>
            </ul>
          </div>
        </div>

        <div className="dti-note">
          The best innovation features are useful, explainable, and connected to
          your chosen delivery tracking scenario.
        </div>
      </section>

      <section className="dti-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid delivery records?</li>
          <li>How do you make sure each Firebase delivery record has a unique key?</li>
          <li>How do you generate a unique tracking code?</li>
          <li>How do you help customers find their delivery status?</li>
          <li>How do you clearly show the current delivery progress?</li>
          <li>How do you help riders find active deliveries quickly?</li>
          <li>How do you handle failed or cancelled deliveries?</li>
          <li>How do your added features improve the delivery process?</li>
        </ol>
      </section>

      <section className="dti-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Create new delivery records in Firebase.</li>
          <li>Read delivery records from Firebase.</li>
          <li>Update delivery status in Firebase.</li>
          <li>Update rider assignment in Firebase.</li>
          <li>Delete delivery records from Firebase.</li>
          <li>Search delivery records using a tracking code.</li>
          <li>Search and filter delivery records by status or keyword.</li>
          <li>Generate tracking codes.</li>
          <li>Validate required fields before saving data.</li>
          <li>Save timestamps such as createdAt, updatedAt, and deliveredAt.</li>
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

      <section className="dti-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Delivery Tracker Concept:</strong> What type of delivery
            tracking system is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What delivery tracking problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will create deliveries, update
            delivery status, and track deliveries?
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
            delivery creation, tracking code generation, status updates,
            searching, filtering, and real-time tracking?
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

      <section className="dti-card">
        <h2>Important Reminders</h2>

        <div className="dti-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="dti-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>.
        </div>

        <div className="dti-note">
          Firebase Realtime Database must be used to store and update delivery
          tracking records.
        </div>

        <div className="dti-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="dti-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="dti-card">
        <h2>Grading Criteria</h2>

        <div className="dti-table-wrap">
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
                  Core functionality: delivery creation, tracking code
                  generation, rider updates, customer tracking, status updates,
                  search, filter, and history management
                </td>
                <td className="dti-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating,
                  deleting, and real-time display of delivery records
                </td>
                <td className="dti-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, tracking code lookup, status
                  handling, timestamp handling, and clear delivery progress
                  display
                </td>
                <td className="dti-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="dti-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, customer clarity, rider clarity, and ease of
                  use
                </td>
                <td className="dti-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="dti-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="dti-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="dti-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default DeliveryInstructions;