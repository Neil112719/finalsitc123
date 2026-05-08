import "./styles/suggestionInstructions.css";

function SuggestionInstructions() {
  return (
    <main className="sbi-page">
      <header className="sbi-header">
        <h1>Final Project: Firebase Anonymous Suggestion Box</h1>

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

      <section className="sbi-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create an <strong>Anonymous Suggestion Box</strong>{" "}
          using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow users to submit anonymous suggestions without
          entering their name, and allow staff to review, respond, update, and
          manage suggestion records.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="sbi-note">
          You will prepare a short project pitch where you explain your
          suggestion box concept, the feedback problem you are solving, the
          features you added, and how Firebase helps your system update
          suggestions in real time.
        </div>
      </section>

      <section className="sbi-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a school, office, club, organization, or department needs
          a simple way to collect honest feedback. Some users may not want to
          give their names, so the system should allow anonymous suggestions.
          Staff can then review the suggestions, respond to them, and update
          their status.
        </p>

        <p>You may design your system for any suggestion-related concept such as:</p>

        <ul>
          <li>School anonymous suggestion box</li>
          <li>Classroom feedback box</li>
          <li>Student council suggestion system</li>
          <li>Canteen improvement suggestion box</li>
          <li>Office improvement suggestion tracker</li>
          <li>Event feedback suggestion system</li>
          <li>Facilities concern suggestion box</li>
          <li>Any creative anonymous feedback system</li>
        </ul>
      </section>

      <section className="sbi-card">
        <h2>Required Project Files</h2>

        <pre className="sbi-file-tree">{`anonymous-suggestion-box/
├── index.html
├── submit.html
├── staff.html
├── history.html
├── style.css
├── submit.js
├── staff.js
├── history.js
└── firebase.js`}</pre>

        <div className="sbi-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for suggestion submission,
          staff review, and suggestion history.
        </div>
      </section>

      <section className="sbi-card">
        <h2>Minimum Required Pages</h2>

        <div className="sbi-grid">
          <div className="sbi-box">
            <h3>1. Submit Suggestion Page</h3>
            <p>
              Allows users to submit anonymous suggestions with category,
              urgency, title, and message.
            </p>
          </div>

          <div className="sbi-box">
            <h3>2. Staff Panel Page</h3>
            <p>
              Allows staff to view, search, filter, respond to, and update
              suggestion status.
            </p>
          </div>

          <div className="sbi-box">
            <h3>3. History Page</h3>
            <p>
              Displays all suggestion records and allows filtering by suggestion
              status.
            </p>
          </div>
        </div>
      </section>

      <section className="sbi-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "anonymousSuggestionBox": {
    "suggestions": {
      "suggestionId1": {
        "suggestionCode": "SGT-123456",
        "category": "Facilities",
        "title": "Add more trash bins",
        "message": "There should be more trash bins near the canteen area.",
        "urgency": "Normal",
        "status": "New",
        "staffResponse": "",
        "createdAt": "2026-05-08T10:30:00.000Z",
        "updatedAt": "",
        "resolvedAt": ""
      }
    }
  }
}`}</code>
        </pre>

        <div className="sbi-note">
          You may add extra nodes such as <code>categories</code>,{" "}
          <code>staffResponses</code>, <code>suggestionLogs</code>,{" "}
          <code>priorityRules</code>, or <code>settings</code> if your
          innovation features need them.
        </div>
      </section>

      <section className="sbi-card">
        <h2>Minimum Submit Suggestion Page Requirements</h2>

        <ol>
          <li>Allow users to submit a new anonymous suggestion.</li>
          <li>
            Do not require the user to enter their name, email, or personal
            identity.
          </li>
          <li>
            Allow users to select a category such as <code>General</code>,{" "}
            <code>Facilities</code>, <code>Classroom</code>,{" "}
            <code>Canteen</code>, <code>Events</code>, <code>Safety</code>, or{" "}
            <code>Services</code>.
          </li>
          <li>
            Allow users to select urgency such as <code>Low</code>,{" "}
            <code>Normal</code>, or <code>High</code>.
          </li>
          <li>Collect the suggestion title.</li>
          <li>Collect the suggestion message.</li>
          <li>Validate required fields before saving.</li>
          <li>
            Generate a unique <strong>suggestion code</strong> for every
            submission.
          </li>
          <li>
            Save the suggestion to Firebase under{" "}
            <code>anonymousSuggestionBox/suggestions</code>.
          </li>
          <li>
            Each new suggestion must have a default status of <code>New</code>.
          </li>
          <li>Display the generated suggestion code after successful submission.</li>
          <li>Clear the form after successful submission.</li>
          <li>
            Remind the user that the suggestion code can be saved for checking
            purposes.
          </li>
        </ol>
      </section>

      <section className="sbi-card">
        <h2>Minimum Staff Panel Page Requirements</h2>

        <ol>
          <li>
            Load all suggestions from Firebase under{" "}
            <code>anonymousSuggestionBox/suggestions</code>.
          </li>
          <li>Display the latest suggestions first.</li>
          <li>
            Show suggestion code, category, title, message, urgency, status,
            staff response, submitted date, and updated date.
          </li>
          <li>
            Allow searching by suggestion code, title, message, or category.
          </li>
          <li>
            Allow filtering by suggestion status such as <code>New</code>,{" "}
            <code>Reviewed</code>, <code>In Progress</code>,{" "}
            <code>Resolved</code>, and <code>Rejected</code>.
          </li>
          <li>Allow filtering by suggestion category.</li>
          <li>Allow staff to update a suggestion to <code>Reviewed</code>.</li>
          <li>Allow staff to update a suggestion to <code>In Progress</code>.</li>
          <li>Allow staff to update a suggestion to <code>Resolved</code>.</li>
          <li>Allow staff to update a suggestion to <code>Rejected</code>.</li>
          <li>Allow staff to enter a response when updating the status.</li>
          <li>
            When a suggestion is marked as <code>Resolved</code>, save the
            resolved date and time.
          </li>
          <li>
            Display summary counts for New, Reviewed, In Progress, and Resolved
            suggestions.
          </li>
          <li>Update the displayed records automatically when Firebase changes.</li>
        </ol>
      </section>

      <section className="sbi-card">
        <h2>Minimum History Page Requirements</h2>

        <ol>
          <li>Load all suggestion records from Firebase.</li>
          <li>Display the latest suggestion records first.</li>
          <li>
            Show suggestion code, category, title, message, urgency, status,
            staff response, submitted date, and updated date.
          </li>
          <li>Allow filtering by suggestion status.</li>
          <li>Allow deleting suggestion records with confirmation.</li>
          <li>Make the history table readable on smaller screens.</li>
          <li>Show a message when no suggestion records are available.</li>
        </ol>
      </section>

      <section className="sbi-card">
        <h2>Required Suggestion Fields</h2>

        <ul>
          <li>
            <strong>Suggestion Code</strong>
          </li>
          <li>
            <strong>Category</strong>
          </li>
          <li>
            <strong>Title</strong>
          </li>
          <li>
            <strong>Message</strong>
          </li>
          <li>
            <strong>Urgency</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Staff Response</strong>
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

      <section className="sbi-card">
        <h2>Suggested Suggestion Categories</h2>

        <ul>
          <li>General</li>
          <li>Facilities</li>
          <li>Classroom</li>
          <li>Canteen</li>
          <li>Events</li>
          <li>Safety</li>
          <li>Services</li>
          <li>Technology</li>
          <li>Student Concerns</li>
        </ul>
      </section>

      <section className="sbi-card">
        <h2>Suggested Suggestion Statuses</h2>

        <div className="sbi-grid">
          <div className="sbi-box">
            <h3>New</h3>
            <p>The suggestion has been submitted and is waiting for review.</p>
          </div>

          <div className="sbi-box">
            <h3>Reviewed</h3>
            <p>The suggestion has already been checked by staff.</p>
          </div>

          <div className="sbi-box">
            <h3>In Progress</h3>
            <p>The suggestion is currently being considered or acted upon.</p>
          </div>

          <div className="sbi-box">
            <h3>Resolved</h3>
            <p>The suggestion has already been handled or addressed.</p>
          </div>

          <div className="sbi-box">
            <h3>Rejected</h3>
            <p>The suggestion was not approved or cannot be implemented.</p>
          </div>
        </div>
      </section>

      <section className="sbi-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic feedback problem or improve the experience of
          students, users, staff, or administrators.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="sbi-grid">
          <div className="sbi-box">
            <h3>User Experience Ideas</h3>
            <ul>
              <li>Suggestion code receipt</li>
              <li>Suggestion status lookup by code</li>
              <li>Category guide</li>
              <li>Anonymous submission reminder</li>
              <li>Character counter for suggestion message</li>
              <li>Mobile-friendly suggestion form</li>
              <li>Thank-you message after submission</li>
              <li>Urgency explanation section</li>
            </ul>
          </div>

          <div className="sbi-box">
            <h3>Staff Workflow Ideas</h3>
            <ul>
              <li>Quick status update buttons</li>
              <li>Staff response field</li>
              <li>Filter by urgency</li>
              <li>Sort by newest, oldest, or urgency</li>
              <li>Highlight high-urgency suggestions</li>
              <li>Soft delete instead of permanent delete</li>
              <li>Separate unresolved suggestion list</li>
              <li>Internal notes for staff</li>
            </ul>
          </div>

          <div className="sbi-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total suggestions per category</li>
              <li>Resolved vs unresolved summary</li>
              <li>High urgency count</li>
              <li>Most common category</li>
              <li>Daily suggestion count</li>
              <li>Printable suggestion history</li>
              <li>Export suggestions as CSV</li>
              <li>Suggestion status percentage</li>
            </ul>
          </div>
        </div>

        <div className="sbi-note">
          The best innovation features are useful, explainable, and connected to
          your chosen anonymous suggestion box scenario.
        </div>
      </section>

      <section className="sbi-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you keep the suggestion anonymous?</li>
          <li>How do you prevent empty or invalid suggestion records?</li>
          <li>
            How do you make sure each Firebase suggestion record has a unique
            key?
          </li>
          <li>How do you generate a unique suggestion code?</li>
          <li>How do you help staff find suggestions quickly?</li>
          <li>How do you clearly show the current suggestion status?</li>
          <li>How do you allow staff to respond without changing anonymity?</li>
          <li>How do your added features improve the suggestion process?</li>
        </ol>
      </section>

      <section className="sbi-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Create new suggestion records in Firebase.</li>
          <li>Read suggestion records from Firebase.</li>
          <li>Update suggestion status in Firebase.</li>
          <li>Update staff response in Firebase.</li>
          <li>Delete suggestion records from Firebase.</li>
          <li>Search and filter suggestion records.</li>
          <li>Generate suggestion codes.</li>
          <li>Validate required fields before saving data.</li>
          <li>Save timestamps such as createdAt, updatedAt, and resolvedAt.</li>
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

      <section className="sbi-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Suggestion Box Concept:</strong> What type of anonymous
            suggestion system is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What feedback or communication problem
            does your system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will submit suggestions, review
            suggestions, respond to suggestions, and manage records?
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
            anonymous submission, suggestion code generation, status updates,
            staff response, searching, filtering, and real-time updates?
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

      <section className="sbi-card">
        <h2>Important Reminders</h2>

        <div className="sbi-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="sbi-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>.
        </div>

        <div className="sbi-note">
          Firebase Realtime Database must be used to store and update anonymous
          suggestion records.
        </div>

        <div className="sbi-note">
          Do not collect names, emails, or personal identities if your project is
          meant to be anonymous.
        </div>

        <div className="sbi-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="sbi-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="sbi-card">
        <h2>Grading Criteria</h2>

        <div className="sbi-table-wrap">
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
                  Core functionality: anonymous suggestion submission,
                  suggestion code generation, staff review, staff response,
                  status updates, search, filter, and history management
                </td>
                <td className="sbi-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating,
                  deleting, and real-time display of suggestion records
                </td>
                <td className="sbi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, anonymity handling, suggestion
                  code generation, status handling, timestamp handling, and clear
                  suggestion progress display
                </td>
                <td className="sbi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="sbi-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, anonymous user clarity, staff clarity, and ease
                  of use
                </td>
                <td className="sbi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="sbi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="sbi-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="sbi-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default SuggestionInstructions;