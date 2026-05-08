import "./styles/laundryInstructions.css";

function LaundryInstructions() {
  return (
    <main className="ldi-page">
      <header className="ldi-header">
        <h1>Final Project: Firebase Laundry Service Tracker</h1>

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

      <section className="ldi-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Laundry Service Tracker</strong> using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow customers to submit laundry orders and allow
          staff to track each order from receiving, washing, drying, ready for
          pickup, claimed, or cancelled.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="ldi-note">
          You will prepare a short project pitch where you explain your laundry
          service concept, the tracking problem you are solving, the features you
          added, and how Firebase helps your system update laundry order records
          in real time.
        </div>
      </section>

      <section className="ldi-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a laundry shop needs a simple digital system for tracking
          customer laundry orders. Instead of writing orders manually on paper,
          customers can submit laundry details and staff can update the status of
          each order as it moves through the laundry process.
        </p>

        <p>You may design your system for any laundry-related concept such as:</p>

        <ul>
          <li>Small laundry shop tracker</li>
          <li>Dormitory laundry service tracker</li>
          <li>School laundry service system</li>
          <li>Hotel laundry request tracker</li>
          <li>Uniform washing service tracker</li>
          <li>Laundry pickup and claim system</li>
          <li>Wash-and-fold service tracker</li>
          <li>Any creative laundry service management system</li>
        </ul>
      </section>

      <section className="ldi-card">
        <h2>Required Project Files</h2>

        <pre className="ldi-file-tree">{`laundry-service-tracker/
├── index.html
├── staff.html
├── history.html
├── style.css
├── customer.js
├── staff.js
├── history.js
└── firebase.js`}</pre>

        <div className="ldi-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for customer order
          submission, staff order tracking, and laundry history.
        </div>
      </section>

      <section className="ldi-card">
        <h2>Minimum Required Pages</h2>

        <div className="ldi-grid">
          <div className="ldi-box">
            <h3>1. Customer Page</h3>
            <p>
              Allows customers or staff to submit a laundry order with customer
              details, service type, laundry type, weight, price, and notes.
            </p>
          </div>

          <div className="ldi-box">
            <h3>2. Staff Page</h3>
            <p>
              Allows staff to view laundry orders, update order progress, update
              payment status, and monitor active laundry jobs.
            </p>
          </div>

          <div className="ldi-box">
            <h3>3. Laundry History Page</h3>
            <p>
              Displays all laundry transactions, including received, washing,
              drying, ready, claimed, and cancelled orders.
            </p>
          </div>
        </div>
      </section>

      <section className="ldi-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "laundryServiceOrders": {
    "orderId1": {
      "orderCode": "LDR-123456",
      "customerName": "Juan Dela Cruz",
      "contactNumber": "09123456789",
      "serviceType": "Wash, Dry, and Fold",
      "laundryType": "Regular Clothes",
      "weight": 5,
      "pricePerKilo": 60,
      "totalAmount": 300,
      "notes": "Separate white clothes from colored clothes.",
      "status": "Received",
      "paidStatus": "Unpaid",
      "createdAt": "2026-05-08T10:30:00.000Z",
      "updatedAt": "",
      "claimedAt": ""
    }
  }
}`}</code>
        </pre>

        <div className="ldi-note">
          You may add extra nodes such as <code>customers</code>,{" "}
          <code>laundryLogs</code>, <code>serviceTypes</code>,{" "}
          <code>paymentRecords</code>, or <code>settings</code> if your
          innovation features need them.
        </div>
      </section>

      <section className="ldi-card">
        <h2>Minimum Customer Page Requirements</h2>

        <ol>
          <li>Allow the user to submit a new laundry order.</li>
          <li>Collect the customer's name.</li>
          <li>Collect the customer's contact number.</li>
          <li>
            Allow the user to select a service type such as{" "}
            <code>Wash Only</code>, <code>Wash and Dry</code>,{" "}
            <code>Wash, Dry, and Fold</code>, or <code>Dry Cleaning</code>.
          </li>
          <li>
            Allow the user to select a laundry type such as regular clothes,
            bedsheets, comforter, uniforms, or mixed laundry.
          </li>
          <li>Collect the laundry weight in kilos.</li>
          <li>Collect or display the price per kilo.</li>
          <li>Automatically calculate the total amount.</li>
          <li>Allow optional notes or special instructions.</li>
          <li>Validate required fields before submitting.</li>
          <li>
            Generate a unique <strong>laundry tracking code</strong> for every
            order.
          </li>
          <li>
            Save the order to Firebase under the{" "}
            <code>laundryServiceOrders</code> node.
          </li>
          <li>
            Each new order must have a default status of <code>Received</code>.
          </li>
          <li>
            Each new order must have a default payment status of{" "}
            <code>Unpaid</code>.
          </li>
          <li>Display the laundry tracking code after successful submission.</li>
          <li>Clear the form after successful submission.</li>
        </ol>
      </section>

      <section className="ldi-card">
        <h2>Minimum Staff Page Requirements</h2>

        <ol>
          <li>Load all laundry orders from Firebase.</li>
          <li>Display laundry orders in a clean table, card, or queue layout.</li>
          <li>
            Show order code, customer name, contact number, service type,
            laundry type, weight, total amount, status, payment status, and date
            submitted.
          </li>
          <li>
            Allow filtering by laundry status such as <code>Received</code>,{" "}
            <code>Washing</code>, <code>Drying</code>, <code>Ready</code>,{" "}
            <code>Claimed</code>, or <code>Cancelled</code>.
          </li>
          <li>
            Allow filtering by payment status: <code>Paid</code> or{" "}
            <code>Unpaid</code>.
          </li>
          <li>
            Allow searching by order code, customer name, contact number, or
            service type.
          </li>
          <li>
            Allow staff to update the order status to <code>Received</code>.
          </li>
          <li>
            Allow staff to update the order status to <code>Washing</code>.
          </li>
          <li>
            Allow staff to update the order status to <code>Drying</code>.
          </li>
          <li>
            Allow staff to update the order status to <code>Ready</code>.
          </li>
          <li>
            Allow staff to update the order status to <code>Claimed</code>.
          </li>
          <li>
            Allow staff to update the order status to <code>Cancelled</code>.
          </li>
          <li>Allow staff to update payment status to Paid or Unpaid.</li>
          <li>Save timestamps whenever the order status changes.</li>
          <li>Update automatically when Firebase data changes.</li>
        </ol>
      </section>

      <section className="ldi-card">
        <h2>Minimum Laundry History Page Requirements</h2>

        <ol>
          <li>
            Load all laundry orders from Firebase under the{" "}
            <code>laundryServiceOrders</code> node.
          </li>
          <li>
            Display all order records including received, washing, drying,
            ready, claimed, and cancelled orders.
          </li>
          <li>Display the latest orders first.</li>
          <li>
            Show order code, customer name, contact number, service type,
            laundry type, weight, total amount, status, payment status, created
            date, and claimed date.
          </li>
          <li>Allow filtering by status and payment status.</li>
          <li>Allow deleting laundry records with confirmation.</li>
          <li>Make the history table readable on smaller screens.</li>
        </ol>
      </section>

      <section className="ldi-card">
        <h2>Required Laundry Order Fields</h2>

        <ul>
          <li>
            <strong>Order Code</strong>
          </li>
          <li>
            <strong>Customer Name</strong>
          </li>
          <li>
            <strong>Contact Number</strong>
          </li>
          <li>
            <strong>Service Type</strong>
          </li>
          <li>
            <strong>Laundry Type</strong>
          </li>
          <li>
            <strong>Weight</strong>
          </li>
          <li>
            <strong>Price Per Kilo</strong>
          </li>
          <li>
            <strong>Total Amount</strong>
          </li>
          <li>
            <strong>Notes</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Payment Status</strong>
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Updated At</strong>
          </li>
          <li>
            <strong>Claimed At</strong>
          </li>
        </ul>
      </section>

      <section className="ldi-card">
        <h2>Suggested Laundry Statuses</h2>

        <div className="ldi-grid">
          <div className="ldi-box">
            <h3>Received</h3>
            <p>The laundry order has been submitted and accepted by the shop.</p>
          </div>

          <div className="ldi-box">
            <h3>Washing</h3>
            <p>The laundry is currently being washed.</p>
          </div>

          <div className="ldi-box">
            <h3>Drying</h3>
            <p>The laundry is currently being dried.</p>
          </div>

          <div className="ldi-box">
            <h3>Ready</h3>
            <p>The laundry is finished and ready for pickup.</p>
          </div>

          <div className="ldi-box">
            <h3>Claimed</h3>
            <p>The customer has already picked up the laundry order.</p>
          </div>

          <div className="ldi-box">
            <h3>Cancelled</h3>
            <p>The laundry order was cancelled or will no longer be processed.</p>
          </div>
        </div>
      </section>

      <section className="ldi-card">
        <h2>Suggested Service Types</h2>

        <ul>
          <li>Wash Only</li>
          <li>Wash and Dry</li>
          <li>Wash, Dry, and Fold</li>
          <li>Dry Cleaning</li>
          <li>Express Laundry</li>
          <li>Pickup and Delivery Laundry</li>
        </ul>
      </section>

      <section className="ldi-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic laundry service problem or improve the
          experience of customers, staff, or shop owners.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="ldi-grid">
          <div className="ldi-box">
            <h3>Customer Experience Ideas</h3>
            <ul>
              <li>Laundry tracking code lookup</li>
              <li>Order receipt after submission</li>
              <li>Estimated total amount display</li>
              <li>Estimated pickup date</li>
              <li>Special instructions field</li>
              <li>Contact copy button</li>
              <li>Mobile-friendly order form</li>
              <li>Status guide for customers</li>
            </ul>
          </div>

          <div className="ldi-box">
            <h3>Staff Workflow Ideas</h3>
            <ul>
              <li>Quick status buttons</li>
              <li>Payment status update</li>
              <li>Urgent or express order highlight</li>
              <li>Ready-for-pickup section</li>
              <li>Unpaid order warning</li>
              <li>Activity log per order</li>
              <li>Soft delete instead of permanent delete</li>
              <li>Sort by newest or oldest order</li>
            </ul>
          </div>

          <div className="ldi-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total orders today</li>
              <li>Total income estimate</li>
              <li>Total unpaid amount</li>
              <li>Orders by status</li>
              <li>Orders by service type</li>
              <li>Most requested laundry service</li>
              <li>Printable laundry history</li>
              <li>Export records as CSV</li>
            </ul>
          </div>
        </div>

        <div className="ldi-note">
          The best innovation features are useful, explainable, and connected to
          your chosen laundry service scenario.
        </div>
      </section>

      <section className="ldi-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid laundry orders?</li>
          <li>How do you generate a unique laundry tracking code?</li>
          <li>How do you calculate the total amount correctly?</li>
          <li>How do you clearly show the current order status?</li>
          <li>How do you help staff find ready or unpaid orders quickly?</li>
          <li>How do you prevent accidental deletion or wrong updates?</li>
          <li>How do you make the staff page easy to understand?</li>
          <li>How do your added features improve the laundry service process?</li>
        </ol>
      </section>

      <section className="ldi-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Create new laundry orders in Firebase.</li>
          <li>Read submitted laundry orders from Firebase.</li>
          <li>Update laundry order status in Firebase.</li>
          <li>Update payment status in Firebase.</li>
          <li>Read laundry order history from Firebase.</li>
          <li>Search and filter laundry records.</li>
          <li>Automatically calculate total amount based on weight and price.</li>
          <li>Generate a unique laundry tracking code.</li>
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

      <section className="ldi-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Laundry Service Concept:</strong> What type of laundry
            service is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What laundry tracking problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will submit orders, manage
            laundry progress, and review history?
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
            <strong>Problem Solving:</strong> What logic did you use for order
            creation, tracking code generation, price calculation, searching,
            filtering, and status updates?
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

      <section className="ldi-card">
        <h2>Important Reminders</h2>

        <div className="ldi-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="ldi-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>.
        </div>

        <div className="ldi-note">
          Firebase Realtime Database must be used to store and update laundry
          order records.
        </div>

        <div className="ldi-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="ldi-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="ldi-card">
        <h2>Grading Criteria</h2>

        <div className="ldi-table-wrap">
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
                  Core functionality: laundry order submission, staff tracking,
                  status updates, payment updates, search, filter, and history
                </td>
                <td className="ldi-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating, and
                  managing of laundry order records
                </td>
                <td className="ldi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, tracking code generation, price
                  calculation, payment handling, and status updates
                </td>
                <td className="ldi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="ldi-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, order clarity, and ease of use
                </td>
                <td className="ldi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="ldi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="ldi-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="ldi-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default LaundryInstructions;