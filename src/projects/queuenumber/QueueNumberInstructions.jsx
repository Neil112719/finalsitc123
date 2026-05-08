import "./styles/queueNumberInstructions.css";

function QueueNumberInstructions() {
  return (
    <main className="qni-page">
      <header className="qni-header">
        <h1>Final Project: Firebase Queue Number System</h1>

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

      <section className="qni-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Queue Number System</strong> using{" "}
          <strong>
            plain HTML, CSS, JavaScript, and Firebase Realtime Database
          </strong>
          . The system should allow users to get a queue number, allow staff to
          call and manage queue numbers, and display the current queue status in
          real time.
        </p>

        <p>
          This project is not only about completing a checklist of features. You
          are expected to design a system that solves a realistic queue problem.
          Your output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="qni-note">
          You will prepare a short project pitch where you explain your concept,
          your added innovations, the problems you encountered, and how your
          system improves the queue experience.
        </div>
      </section>

      <section className="qni-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a school office, clinic, bank, government office,
          registrar, cashier, canteen, or service desk needs a simple but useful
          queue system. The goal is to reduce confusion, organize customers, and
          help staff manage service flow efficiently.
        </p>

        <p>
          You are free to choose your own service concept. Your system may be
          designed for:
        </p>

        <ul>
          <li>School registrar queue system</li>
          <li>Clinic patient queue system</li>
          <li>Bank teller queue system</li>
          <li>Canteen claiming or ordering queue</li>
          <li>Government office service queue</li>
          <li>Enrollment or advising queue</li>
          <li>Tech support helpdesk queue</li>
          <li>Clinic laboratory or pharmacy queue</li>
          <li>Repair shop service queue</li>
          <li>Any creative service-based queue concept</li>
        </ul>

        <div className="qni-note">
          Your design, colors, labels, and features should match the concept you
          choose. A clinic queue system should feel different from a bank,
          registrar, or canteen queue system.
        </div>
      </section>

      <section className="qni-card">
        <h2>Required Project Files</h2>

        <pre className="qni-file-tree">{`queue-number-system/
├── index.html
├── staff.html
├── display.html
├── history.html
├── style.css
├── customer.js
├── staff.js
├── display.js
├── history.js
└── firebase.js`}</pre>

        <div className="qni-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for customer queue
          generation, staff controls, queue display, and queue history.
        </div>
      </section>

      <section className="qni-card">
        <h2>Minimum Required Pages</h2>

        <div className="qni-grid">
          <div className="qni-box">
            <h3>1. Customer Page</h3>
            <p>
              Allows users to select a service and get a queue number. The
              generated queue number must be clearly displayed.
            </p>
          </div>

          <div className="qni-box">
            <h3>2. Staff Page</h3>
            <p>
              Allows staff to view waiting customers, call the next number, and
              update queue status.
            </p>
          </div>

          <div className="qni-box">
            <h3>3. Queue Display Page</h3>
            <p>
              Displays the currently called number, service name, counter, and
              waiting queue numbers. This page should be readable from a
              distance.
            </p>
          </div>

          <div className="qni-box">
            <h3>4. Queue History Page</h3>
            <p>
              Shows served, skipped, cancelled, or completed queue numbers for
              monitoring and review.
            </p>
          </div>
        </div>
      </section>

      <section className="qni-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "services": {
    "serviceId1": {
      "name": "Registrar",
      "prefix": "R",
      "isActive": true
    },
    "serviceId2": {
      "name": "Cashier",
      "prefix": "C",
      "isActive": true
    }
  },

  "queues": {
    "R001": {
      "queueNumber": "R001",
      "serviceId": "serviceId1",
      "serviceName": "Registrar",
      "status": "waiting",
      "counter": "",
      "createdAt": "2026-05-08T10:30:00.000Z",
      "calledAt": "",
      "completedAt": ""
    }
  },

  "currentServing": {
    "counter1": {
      "queueNumber": "R001",
      "serviceName": "Registrar",
      "counter": "Counter 1",
      "status": "serving"
    }
  }
}`}</code>
        </pre>

        <div className="qni-note">
          You may add extra nodes such as <code>reports</code>,{" "}
          <code>settings</code>, <code>announcements</code>,{" "}
          <code>staffLogs</code>, or <code>priorityQueues</code> if your
          innovation features need them.
        </div>
      </section>

      <section className="qni-card">
        <h2>Minimum Customer Page Requirements</h2>

        <ol>
          <li>Load available services from Firebase.</li>
          <li>Allow the user to select a service.</li>
          <li>Generate a queue number based on the selected service.</li>
          <li>
            Save the queue number to Firebase under the <code>queues</code>{" "}
            node.
          </li>
          <li>
            Each new queue must have a default status of <code>waiting</code>.
          </li>
          <li>Display the generated queue number clearly to the user.</li>
          <li>Show the date and time when the queue number was created.</li>
          <li>Prevent users from generating an empty or invalid queue request.</li>
        </ol>
      </section>

      <section className="qni-card">
        <h2>Minimum Staff Page Requirements</h2>

        <ol>
          <li>Display all waiting queue numbers.</li>
          <li>Allow staff to call the next queue number.</li>
          <li>
            When a number is called, update its status to{" "}
            <code>serving</code>.
          </li>
          <li>Allow staff to assign a counter or window number.</li>
          <li>
            Allow staff to mark a queue number as <code>served</code>.
          </li>
          <li>
            Allow staff to mark a queue number as <code>skipped</code>.
          </li>
          <li>
            Allow staff to mark a queue number as <code>cancelled</code>.
          </li>
          <li>Save timestamps such as called time and completed time.</li>
          <li>Update Firebase whenever the queue status changes.</li>
        </ol>
      </section>

      <section className="qni-card">
        <h2>Minimum Queue Display Page Requirements</h2>

        <ol>
          <li>Display the currently serving queue number.</li>
          <li>Display the service name and counter number.</li>
          <li>Display the next few waiting queue numbers.</li>
          <li>Update automatically when Firebase data changes.</li>
          <li>Use a large, readable layout suitable for public viewing.</li>
        </ol>
      </section>

      <section className="qni-card">
        <h2>Minimum Queue History Page Requirements</h2>

        <ol>
          <li>
            Load all queue records from Firebase under the <code>queues</code>{" "}
            node.
          </li>
          <li>
            Display queue records with statuses such as <code>served</code>,{" "}
            <code>skipped</code>, and <code>cancelled</code>.
          </li>
          <li>Display the latest records first.</li>
          <li>
            Show queue number, service name, status, counter, and timestamps.
          </li>
          <li>Allow basic filtering by status or service.</li>
        </ol>
      </section>

      <section className="qni-card">
        <h2>Service Management Requirements</h2>

        <p>
          The staff page or admin section should allow management of queue
          services.
        </p>

        <ol>
          <li>Display all available services.</li>
          <li>Add a new service.</li>
          <li>Edit an existing service.</li>
          <li>Disable or enable a service.</li>
          <li>
            Each service should have:
            <ul>
              <li>Service name</li>
              <li>Queue prefix, such as R, C, A, P, or L</li>
              <li>Active or inactive status</li>
            </ul>
          </li>
        </ol>
      </section>

      <section className="qni-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic queue problem or improve the experience of
          customers, staff, or managers.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="qni-grid">
          <div className="qni-box">
            <h3>Customer Experience Ideas</h3>
            <ul>
              <li>Estimated waiting time</li>
              <li>Queue position tracker</li>
              <li>QR code queue ticket</li>
              <li>Sound or visual alert when called</li>
              <li>Service descriptions</li>
              <li>Priority lane option</li>
              <li>Mobile-friendly ticket view</li>
              <li>Customer notes or purpose of visit</li>
            </ul>
          </div>

          <div className="qni-box">
            <h3>Staff Workflow Ideas</h3>
            <ul>
              <li>Multiple counters or windows</li>
              <li>Call again button</li>
              <li>Skip reason</li>
              <li>Transfer queue to another service</li>
              <li>Priority customer tagging</li>
              <li>Staff activity log</li>
              <li>Pause or close service button</li>
              <li>Serving time tracker</li>
            </ul>
          </div>

          <div className="qni-box">
            <h3>Management Ideas</h3>
            <ul>
              <li>Daily queue summary</li>
              <li>Average waiting time</li>
              <li>Most requested service</li>
              <li>Number of skipped customers</li>
              <li>Service performance dashboard</li>
              <li>Peak hour report</li>
              <li>Served vs cancelled chart</li>
              <li>Exportable queue history</li>
            </ul>
          </div>
        </div>

        <div className="qni-note">
          The best innovation features are those that are useful, explainable,
          and connected to your chosen service concept.
        </div>
      </section>

      <section className="qni-card">
        <h2>Problem-Solving Expectations</h2>

        <p>
          Your project will be evaluated not only by whether it works, but also
          by how well you solve common application problems.
        </p>

        <ol>
          <li>How do you prevent duplicate queue numbers?</li>
          <li>How do you know which queue number should be called next?</li>
          <li>How do you handle skipped customers?</li>
          <li>How do you handle cancelled queue numbers?</li>
          <li>How do you handle multiple services or counters?</li>
          <li>How do you make the display easy to read from a distance?</li>
          <li>How do you prevent staff from calling the wrong queue?</li>
          <li>How do you keep queue status accurate in Firebase?</li>
          <li>How do your added features improve the queue experience?</li>
        </ol>
      </section>

      <section className="qni-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Read available services from Firebase.</li>
          <li>Create new queue numbers in Firebase.</li>
          <li>Read waiting queue numbers.</li>
          <li>Update queue status.</li>
          <li>Update currently serving queue data.</li>
          <li>Create, edit, and disable services.</li>
          <li>Validate required fields before saving data.</li>
          <li>Use functions to organize the code.</li>
          <li>Use DOM manipulation to update page content.</li>
          <li>Use events such as button clicks, form submissions, and filters.</li>
          <li>
            Use your own logic to implement at least one creative or innovative
            feature.
          </li>
        </ol>
      </section>

      <section className="qni-card">
        <h2>Required Service Fields</h2>

        <ul>
          <li>
            <strong>Service Name</strong>
          </li>
          <li>
            <strong>Queue Prefix</strong>
          </li>
          <li>
            <strong>Active Status</strong>
          </li>
        </ul>
      </section>

      <section className="qni-card">
        <h2>Required Queue Fields</h2>

        <ul>
          <li>
            <strong>Queue Number</strong>
          </li>
          <li>
            <strong>Service ID</strong>
          </li>
          <li>
            <strong>Service Name</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Counter</strong>
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Called At</strong>
          </li>
          <li>
            <strong>Completed At</strong>
          </li>
        </ul>
      </section>

      <section className="qni-card">
        <h2>Project Pitch Requirement</h2>

        <p>
          Each group must prepare a short presentation or pitch after completing
          the project. The pitch should explain both the technical side and the
          creative value of your system.
        </p>

        <ol>
          <li>
            <strong>Service Concept:</strong> What type of office, business, or
            organization is your queue system designed for?
          </li>
          <li>
            <strong>Problem:</strong> What queue-related problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will use the customer page, staff
            page, display page, and history page?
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
            <strong>Problem Solving:</strong> What logic did you use for queue
            generation, queue calling, and status updates?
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

        <div className="qni-note">
          During the pitch, be ready to demonstrate your system live and explain
          the logic behind your most important features. Every member should be
          able to explain at least one part of the project.
        </div>
      </section>

      <section className="qni-card">
        <h2>Sample Output Preview</h2>

        <div className="qni-sample-layout">
          <div>
            <p>
              Your final design does not need to look exactly like this. You are
              encouraged to design your own interface as long as the system is
              usable, organized, responsive, and functional.
            </p>

            <p>
              Your design should match your chosen service concept. For example,
              a clinic queue system may look different from a bank, school
              registrar, service center, or canteen queue system.
            </p>
          </div>

          <div className="qni-mockup">
            <div className="qni-preview">
              <div className="qni-preview-top">Queue Display</div>

              <div className="qni-preview-current">
                <span>Now Serving</span>
                <strong>R001</strong>
                <p>Registrar - Counter 1</p>
              </div>

              <div className="qni-preview-bottom">
                <div>
                  <strong>Waiting</strong>
                  <p>R002</p>
                  <p>R003</p>
                  <p>C001</p>
                </div>

                <div>
                  <strong>Services</strong>
                  <p>Registrar</p>
                  <p>Cashier</p>
                  <p>Advising</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="qni-card">
        <h2>Important Reminders</h2>

        <div className="qni-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="qni-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>
        </div>

        <div className="qni-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="qni-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>

        <div className="qni-note">
          Make sure your app works using a local server such as Live Server in
          Visual Studio Code.
        </div>
      </section>

      <section className="qni-card">
        <h2>Grading Criteria</h2>

        <div className="qni-table-wrap">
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
                  Core functionality: queue generation, staff controls, queue
                  display, and history page
                </td>
                <td className="qni-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating, and
                  managing of queue data
                </td>
                <td className="qni-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: duplicate prevention, next queue logic,
                  skipped queue handling, status management, and validation
                </td>
                <td className="qni-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="qni-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, public display quality, and ease of use
                </td>
                <td className="qni-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="qni-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="qni-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="qni-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default QueueNumberInstructions;