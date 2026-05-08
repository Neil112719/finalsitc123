import "./styles/votingPollInstructions.css";

function VotingPollInstructions() {
  return (
    <main className="vpi-page">
      <header className="vpi-header">
        <h1>Final Project: Firebase Voting and Poll System</h1>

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

      <section className="vpi-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Voting and Poll System</strong> using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow users to create polls, vote on choices, view
          real-time results, close or reopen polls, and delete poll records when
          needed.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="vpi-note">
          You will prepare a short project pitch where you explain your voting
          or polling concept, the decision-making problem you are solving, the
          features you added, and how Firebase helps your results update in real
          time.
        </div>
      </section>

      <section className="vpi-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a class, organization, club, event team, or community
          group needs a simple system for collecting votes. Instead of counting
          votes manually, users can create a poll, allow others to vote, and view
          the results immediately.
        </p>

        <p>You may design your system for any voting or polling concept such as:</p>

        <ul>
          <li>Classroom poll system</li>
          <li>Student organization voting system</li>
          <li>Event food or activity poll</li>
          <li>Class representative voting system</li>
          <li>Club officer election poll</li>
          <li>Project idea voting board</li>
          <li>Community decision-making poll</li>
          <li>Any creative voting or survey-style system</li>
        </ul>
      </section>

      <section className="vpi-card">
        <h2>Required Project Files</h2>

        <pre className="vpi-file-tree">{`voting-poll-system/
├── index.html
├── create.html
├── vote.html
├── results.html
├── style.css
├── create.js
├── vote.js
├── results.js
└── firebase.js`}</pre>

        <div className="vpi-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for creating polls,
          voting, and viewing poll results.
        </div>
      </section>

      <section className="vpi-card">
        <h2>Minimum Required Pages</h2>

        <div className="vpi-grid">
          <div className="vpi-box">
            <h3>1. Home Page</h3>
            <p>
              Displays the project title, short description, navigation links,
              and basic instructions for using the voting system.
            </p>
          </div>

          <div className="vpi-box">
            <h3>2. Create Poll Page</h3>
            <p>
              Allows users to create a poll question with at least two voting
              options.
            </p>
          </div>

          <div className="vpi-box">
            <h3>3. Vote Page</h3>
            <p>
              Displays available polls and allows users to vote on open polls.
            </p>
          </div>

          <div className="vpi-box">
            <h3>4. Results Page</h3>
            <p>
              Shows live vote counts, percentages, result bars, and poll status.
            </p>
          </div>
        </div>
      </section>

      <section className="vpi-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "votingPollSystem": {
    "polls": {
      "pollId1": {
        "question": "What snack should we prepare for the event?",
        "category": "Event",
        "status": "Open",
        "createdAt": 1710000000000,
        "closedAt": null,

        "options": {
          "option1": {
            "text": "Pizza",
            "votes": 10
          },
          "option2": {
            "text": "Burger",
            "votes": 6
          },
          "option3": {
            "text": "Fries",
            "votes": 3
          },
          "option4": {
            "text": "Sandwich",
            "votes": 1
          }
        }
      }
    }
  }
}`}</code>
        </pre>

        <div className="vpi-note">
          You may add extra nodes such as <code>voters</code>,{" "}
          <code>voteLogs</code>, <code>categories</code>,{" "}
          <code>pollComments</code>, or <code>settings</code> if your innovation
          features need them.
        </div>
      </section>

      <section className="vpi-card">
        <h2>Minimum Create Poll Page Requirements</h2>

        <ol>
          <li>Allow the user to enter a poll question.</li>
          <li>Allow the user to enter a poll category.</li>
          <li>Allow the user to enter at least two voting options.</li>
          <li>Allow optional third and fourth options.</li>
          <li>Validate that the poll question is not empty.</li>
          <li>Validate that at least two options are provided.</li>
          <li>
            Save the poll to Firebase under the{" "}
            <code>votingPollSystem/polls</code> node.
          </li>
          <li>Each new option must start with <code>0</code> votes.</li>
          <li>Each new poll must have a default status of <code>Open</code>.</li>
          <li>Save the date or timestamp when the poll was created.</li>
          <li>Clear the form after successful submission.</li>
          <li>Display a success or error message after creating a poll.</li>
        </ol>
      </section>

      <section className="vpi-card">
        <h2>Minimum Vote Page Requirements</h2>

        <ol>
          <li>Load all polls from Firebase.</li>
          <li>Display each poll in a clean and readable card layout.</li>
          <li>Display the poll question, category, status, and options.</li>
          <li>Allow users to vote by clicking an option button.</li>
          <li>Increase the selected option's vote count in Firebase.</li>
          <li>Disable voting if the poll status is <code>Closed</code>.</li>
          <li>Allow searching by poll question or category.</li>
          <li>Allow filtering by poll category.</li>
          <li>Allow filtering by status: <code>All</code>, <code>Open</code>, and <code>Closed</code>.</li>
          <li>Allow closing an open poll.</li>
          <li>Allow reopening a closed poll.</li>
          <li>Update automatically when Firebase data changes.</li>
          <li>Show a message when there are no matching polls.</li>
        </ol>
      </section>

      <section className="vpi-card">
        <h2>Minimum Results Page Requirements</h2>

        <ol>
          <li>Load all polls from Firebase.</li>
          <li>Display each poll's question, category, and status.</li>
          <li>Display the total number of votes per poll.</li>
          <li>Display the vote count for each option.</li>
          <li>Calculate and display the percentage for each option.</li>
          <li>Display a visual result bar for each option.</li>
          <li>Highlight the leading or winning option.</li>
          <li>
            Allow filtering by status: <code>All</code>, <code>Open</code>, and{" "}
            <code>Closed</code>.
          </li>
          <li>Allow deleting poll records with confirmation.</li>
          <li>Update automatically when Firebase data changes.</li>
          <li>Show a message when no poll results are available.</li>
        </ol>
      </section>

      <section className="vpi-card">
        <h2>Required Poll Fields</h2>

        <ul>
          <li>
            <strong>Question</strong>
          </li>
          <li>
            <strong>Category</strong>
          </li>
          <li>
            <strong>Status</strong> - Open or Closed
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Closed At</strong> - optional
          </li>
          <li>
            <strong>Options</strong>
            <ul>
              <li>Option text</li>
              <li>Vote count</li>
            </ul>
          </li>
        </ul>
      </section>

      <section className="vpi-card">
        <h2>Suggested Poll Categories</h2>

        <ul>
          <li>Classroom</li>
          <li>Event</li>
          <li>Food</li>
          <li>Activity</li>
          <li>Election</li>
          <li>Project</li>
          <li>Survey</li>
          <li>Organization</li>
          <li>Others</li>
        </ul>
      </section>

      <section className="vpi-card">
        <h2>Suggested Poll Statuses</h2>

        <div className="vpi-grid">
          <div className="vpi-box">
            <h3>Open</h3>
            <p>
              The poll is currently active and users are allowed to vote.
            </p>
          </div>

          <div className="vpi-box">
            <h3>Closed</h3>
            <p>
              The poll is no longer accepting votes, but the results can still
              be viewed.
            </p>
          </div>
        </div>
      </section>

      <section className="vpi-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic voting problem or improve the experience of
          voters, poll creators, or administrators.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="vpi-grid">
          <div className="vpi-box">
            <h3>Voter Experience Ideas</h3>
            <ul>
              <li>Vote confirmation message</li>
              <li>Poll search and category filter</li>
              <li>Highlighted leading option</li>
              <li>Poll details modal</li>
              <li>Recent polls section</li>
              <li>Copy poll link button</li>
              <li>Mobile-friendly voting layout</li>
              <li>Voting instructions panel</li>
            </ul>
          </div>

          <div className="vpi-box">
            <h3>Poll Management Ideas</h3>
            <ul>
              <li>Close poll confirmation</li>
              <li>Soft delete instead of permanent delete</li>
              <li>Poll edit feature</li>
              <li>Maximum number of choices</li>
              <li>Poll deadline</li>
              <li>Poll activity log</li>
              <li>Duplicate poll warning</li>
              <li>Admin-only controls</li>
            </ul>
          </div>

          <div className="vpi-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total polls created</li>
              <li>Total votes collected</li>
              <li>Winning option display</li>
              <li>Open vs closed poll count</li>
              <li>Most voted category</li>
              <li>Printable poll results</li>
              <li>Export results as CSV</li>
              <li>Vote percentage summary</li>
            </ul>
          </div>
        </div>

        <div className="vpi-note">
          The best innovation features are useful, explainable, and connected to
          your chosen voting or polling scenario.
        </div>
      </section>

      <section className="vpi-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid poll questions?</li>
          <li>How do you require at least two voting options?</li>
          <li>How do you make sure each Firebase poll has a unique key?</li>
          <li>How do you update vote counts correctly?</li>
          <li>How do you prevent voting on closed polls?</li>
          <li>How do you calculate vote percentages?</li>
          <li>How do you clearly show the winning or leading option?</li>
          <li>How do your added features improve the voting process?</li>
        </ol>
      </section>

      <section className="vpi-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Read poll records from Firebase.</li>
          <li>Create new poll records in Firebase.</li>
          <li>Update option vote counts in Firebase.</li>
          <li>Update poll status as Open or Closed.</li>
          <li>Delete poll records from Firebase.</li>
          <li>Validate required fields before saving data.</li>
          <li>Search polls by keyword.</li>
          <li>Filter polls by category or status.</li>
          <li>Calculate total votes per poll.</li>
          <li>Calculate vote percentages.</li>
          <li>Display real-time updates from Firebase.</li>
          <li>Save timestamps such as createdAt and closedAt.</li>
          <li>Use DOM manipulation to update page content.</li>
          <li>
            Use events such as button clicks, form submissions, filters, and
            status changes.
          </li>
          <li>Use functions to organize the code.</li>
          <li>
            Use conditional display for empty states, closed polls, messages,
            and result bars.
          </li>
          <li>
            Use your own logic to implement at least one creative or innovative
            feature.
          </li>
        </ol>
      </section>

      <section className="vpi-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Voting Concept:</strong> What type of voting or polling
            system is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What decision-making problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will create polls, vote, and view
            results?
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
            <strong>Problem Solving:</strong> What logic did you use for poll
            creation, vote counting, percentage calculation, filtering, and poll
            status?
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

      <section className="vpi-card">
        <h2>Important Reminders</h2>

        <div className="vpi-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="vpi-note">
          The application must be written using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
        </div>

        <div className="vpi-note">
          Firebase Realtime Database must be used to store and update poll
          records and vote counts.
        </div>

        <div className="vpi-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="vpi-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>

        <div className="vpi-note">
          Your results page should be easy to understand. Users should quickly
          see the total votes, vote percentages, and leading option.
        </div>
      </section>

      <section className="vpi-card">
        <h2>Grading Criteria</h2>

        <div className="vpi-table-wrap">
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
                  Core functionality: poll creation, voting, real-time results,
                  search, filter, status update, and delete
                </td>
                <td className="vpi-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating, and
                  deleting of poll records and vote counts
                </td>
                <td className="vpi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, unique records, vote counting,
                  percentage calculation, and poll status management
                </td>
                <td className="vpi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="vpi-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, voting clarity, result clarity, and ease of use
                </td>
                <td className="vpi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="vpi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="vpi-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="vpi-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default VotingPollInstructions;