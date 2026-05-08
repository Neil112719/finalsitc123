import "./styles/musicInstructions.css";

function MusicInstructions() {
  return (
    <main className="cmi-page">
      <header className="cmi-header">
        <h1>Final Project: Firebase Cafe Music Request App</h1>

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

      <section className="cmi-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Cafe Music Request App</strong> using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow cafe customers to request songs, allow staff to
          manage the music queue, and allow all song requests to be stored in
          history.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="cmi-note">
          You will prepare a short project pitch where you explain your cafe
          music request concept, the queue problem you are solving, the features
          you added, and how Firebase helps your system update song requests in
          real time.
        </div>
      </section>

      <section className="cmi-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a cafe wants to allow customers to request songs while
          they are dining or studying. Instead of customers asking staff directly,
          they can submit a song request online. Staff can then review the queue,
          play songs, skip inappropriate requests, reject unavailable songs, and
          save all request records.
        </p>

        <p>You may design your system for any music-request concept such as:</p>

        <ul>
          <li>Cafe song request system</li>
          <li>Student lounge music queue</li>
          <li>School event music request app</li>
          <li>Small party playlist request system</li>
          <li>Restaurant background music request board</li>
          <li>Acoustic night song request tracker</li>
          <li>Open mic song request system</li>
          <li>Any creative music request queue system</li>
        </ul>
      </section>

      <section className="cmi-card">
        <h2>Required Project Files</h2>

        <pre className="cmi-file-tree">{`cafe-music-request-app/
├── index.html
├── request.html
├── queue.html
├── staff.html
├── history.html
├── style.css
├── request.js
├── queue.js
├── staff.js
├── history.js
└── firebase.js`}</pre>

        <div className="cmi-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for song request
          submission, queue viewing, staff management, and request history.
        </div>
      </section>

      <section className="cmi-card">
        <h2>Minimum Required Pages</h2>

        <div className="cmi-grid">
          <div className="cmi-box">
            <h3>1. Request Song Page</h3>
            <p>
              Allows customers to submit a song request with customer name, song
              title, artist, genre, table number, and optional dedication.
            </p>
          </div>

          <div className="cmi-box">
            <h3>2. Music Queue Page</h3>
            <p>
              Displays pending and currently playing song requests in queue
              order.
            </p>
          </div>

          <div className="cmi-box">
            <h3>3. Staff Panel Page</h3>
            <p>
              Allows staff to update song request status, add remarks, and
              manage the queue.
            </p>
          </div>

          <div className="cmi-box">
            <h3>4. History Page</h3>
            <p>
              Displays all song request records and allows filtering by request
              status.
            </p>
          </div>
        </div>
      </section>

      <section className="cmi-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "cafeMusicRequestApp": {
    "requests": {
      "requestId1": {
        "requestCode": "MUS-123456",
        "customerName": "Ana",
        "songTitle": "Perfect",
        "artistName": "Ed Sheeran",
        "genre": "Pop",
        "dedication": "For my friends at table 5.",
        "tableNumber": "Table 5",
        "status": "Pending",
        "staffRemarks": "",
        "queueNumber": 1760000000000,
        "createdAt": "2026-05-08T10:30:00.000Z",
        "updatedAt": "",
        "playedAt": ""
      }
    }
  }
}`}</code>
        </pre>

        <div className="cmi-note">
          You may add extra nodes such as <code>genres</code>,{" "}
          <code>playlistLogs</code>, <code>blockedSongs</code>,{" "}
          <code>favorites</code>, or <code>settings</code> if your innovation
          features need them.
        </div>
      </section>

      <section className="cmi-card">
        <h2>Minimum Request Song Page Requirements</h2>

        <ol>
          <li>Allow customers to submit a new song request.</li>
          <li>Collect the customer name.</li>
          <li>Collect the song title.</li>
          <li>Allow customers to enter the artist name.</li>
          <li>
            Allow customers to select a genre such as <code>Pop</code>,{" "}
            <code>OPM</code>, <code>Acoustic</code>, <code>Jazz</code>,{" "}
            <code>R&amp;B</code>, <code>Rock</code>, <code>K-Pop</code>, or{" "}
            <code>Others</code>.
          </li>
          <li>Allow customers to enter a table number or seat label.</li>
          <li>Allow customers to enter an optional dedication or message.</li>
          <li>Validate required fields before saving.</li>
          <li>
            Generate a unique <strong>song request code</strong> for every
            request.
          </li>
          <li>
            Save the request to Firebase under{" "}
            <code>cafeMusicRequestApp/requests</code>.
          </li>
          <li>
            Each new song request must have a default status of{" "}
            <code>Pending</code>.
          </li>
          <li>
            Each new song request must have a queue number or timestamp used for
            sorting.
          </li>
          <li>Display the generated song request code after submission.</li>
          <li>Clear the form after successful submission.</li>
          <li>
            Remind the customer that song requests are subject to staff approval.
          </li>
        </ol>
      </section>

      <section className="cmi-card">
        <h2>Minimum Music Queue Page Requirements</h2>

        <ol>
          <li>
            Load all song requests from Firebase under{" "}
            <code>cafeMusicRequestApp/requests</code>.
          </li>
          <li>
            Display only requests with the status <code>Pending</code> or{" "}
            <code>Now Playing</code>.
          </li>
          <li>Display the requests based on queue order.</li>
          <li>
            Show request code, queue number, song title, artist name, genre,
            customer name, table number, dedication, status, and requested time.
          </li>
          <li>Allow searching by request code, song title, artist, or customer.</li>
          <li>Allow filtering by genre.</li>
          <li>Display a count of songs currently in queue.</li>
          <li>Show a message when there are no song requests in queue.</li>
          <li>Update the queue automatically when Firebase records change.</li>
          <li>Make the queue page easy for customers and staff to understand.</li>
        </ol>
      </section>

      <section className="cmi-card">
        <h2>Minimum Staff Panel Page Requirements</h2>

        <ol>
          <li>
            Load all song request records from Firebase under{" "}
            <code>cafeMusicRequestApp/requests</code>.
          </li>
          <li>Display requests based on queue order.</li>
          <li>
            Show request code, song title, artist name, genre, customer name,
            table number, dedication, staff remarks, status, requested date, and
            updated date.
          </li>
          <li>
            Allow searching by request code, song title, artist, customer, or
            genre.
          </li>
          <li>
            Allow filtering by request status such as <code>Pending</code>,{" "}
            <code>Now Playing</code>, <code>Played</code>,{" "}
            <code>Skipped</code>, and <code>Rejected</code>.
          </li>
          <li>Allow staff to update a request to <code>Now Playing</code>.</li>
          <li>Allow staff to update a request to <code>Played</code>.</li>
          <li>Allow staff to update a request to <code>Skipped</code>.</li>
          <li>Allow staff to update a request to <code>Rejected</code>.</li>
          <li>Allow staff to add or update staff remarks.</li>
          <li>
            When a request is marked as <code>Played</code>, save the played date
            and time.
          </li>
          <li>
            Display summary counts for Pending, Now Playing, Played, and Skipped
            requests.
          </li>
          <li>Update the displayed records automatically when Firebase changes.</li>
        </ol>
      </section>

      <section className="cmi-card">
        <h2>Minimum History Page Requirements</h2>

        <ol>
          <li>Load all song request records from Firebase.</li>
          <li>Display the latest song request records first.</li>
          <li>
            Show request code, song title, artist name, genre, customer name,
            table number, dedication, staff remarks, status, and requested date.
          </li>
          <li>Allow filtering by request status.</li>
          <li>Allow deleting request records with confirmation.</li>
          <li>Make the history table readable on smaller screens.</li>
          <li>Show a message when no music request records are available.</li>
        </ol>
      </section>

      <section className="cmi-card">
        <h2>Required Song Request Fields</h2>

        <ul>
          <li>
            <strong>Request Code</strong>
          </li>
          <li>
            <strong>Customer Name</strong>
          </li>
          <li>
            <strong>Song Title</strong>
          </li>
          <li>
            <strong>Artist Name</strong>
          </li>
          <li>
            <strong>Genre</strong>
          </li>
          <li>
            <strong>Dedication</strong>
          </li>
          <li>
            <strong>Table Number</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Staff Remarks</strong>
          </li>
          <li>
            <strong>Queue Number</strong>
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Updated At</strong>
          </li>
          <li>
            <strong>Played At</strong>
          </li>
        </ul>
      </section>

      <section className="cmi-card">
        <h2>Suggested Music Genres</h2>

        <ul>
          <li>Pop</li>
          <li>OPM</li>
          <li>Acoustic</li>
          <li>Jazz</li>
          <li>R&amp;B</li>
          <li>Rock</li>
          <li>K-Pop</li>
          <li>Lo-fi</li>
          <li>Instrumental</li>
          <li>Others</li>
        </ul>
      </section>

      <section className="cmi-card">
        <h2>Suggested Request Statuses</h2>

        <div className="cmi-grid">
          <div className="cmi-box">
            <h3>Pending</h3>
            <p>The song request has been submitted and is waiting in queue.</p>
          </div>

          <div className="cmi-box">
            <h3>Now Playing</h3>
            <p>The song is currently being played or prepared by staff.</p>
          </div>

          <div className="cmi-box">
            <h3>Played</h3>
            <p>The requested song has already been played.</p>
          </div>

          <div className="cmi-box">
            <h3>Skipped</h3>
            <p>The song was skipped temporarily or moved out of the queue.</p>
          </div>

          <div className="cmi-box">
            <h3>Rejected</h3>
            <p>The song request was rejected because it was unavailable or inappropriate.</p>
          </div>
        </div>
      </section>

      <section className="cmi-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic queue, customer experience, staff workflow, or
          music request problem.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="cmi-grid">
          <div className="cmi-box">
            <h3>Customer Experience Ideas</h3>
            <ul>
              <li>Song request receipt</li>
              <li>Request status lookup by code</li>
              <li>Now playing highlight</li>
              <li>Queue position display</li>
              <li>Genre-based browsing</li>
              <li>Dedication display board</li>
              <li>Mobile-friendly request form</li>
              <li>Duplicate song warning</li>
            </ul>
          </div>

          <div className="cmi-box">
            <h3>Staff Workflow Ideas</h3>
            <ul>
              <li>Quick status update buttons</li>
              <li>Filter by genre</li>
              <li>Sort by newest, oldest, or queue order</li>
              <li>Highlight pending requests</li>
              <li>Show only playable requests</li>
              <li>Soft delete instead of permanent delete</li>
              <li>Blocked song or rejected song list</li>
              <li>Staff remarks or reason for rejection</li>
            </ul>
          </div>

          <div className="cmi-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total requests today</li>
              <li>Most requested genre</li>
              <li>Played vs skipped count</li>
              <li>Requests per table</li>
              <li>Top requested songs</li>
              <li>Printable playlist history</li>
              <li>Export records as CSV</li>
              <li>Daily music request count</li>
            </ul>
          </div>
        </div>

        <div className="cmi-note">
          The best innovation features are useful, explainable, and connected to
          your chosen cafe music request scenario.
        </div>
      </section>

      <section className="cmi-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid song requests?</li>
          <li>How do you make sure each Firebase request record has a unique key?</li>
          <li>How do you generate a unique song request code?</li>
          <li>How do you keep the song requests in proper queue order?</li>
          <li>How do you clearly show the current request status?</li>
          <li>How do you help staff find songs quickly?</li>
          <li>How do you handle played, skipped, or rejected songs?</li>
          <li>How do your added features improve the music request process?</li>
        </ol>
      </section>

      <section className="cmi-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Create new song request records in Firebase.</li>
          <li>Read song request records from Firebase.</li>
          <li>Update song request status in Firebase.</li>
          <li>Update staff remarks in Firebase.</li>
          <li>Delete song request records from Firebase.</li>
          <li>Search song requests by keyword.</li>
          <li>Filter song requests by genre or status.</li>
          <li>Generate song request codes.</li>
          <li>Validate required fields before saving data.</li>
          <li>Save timestamps such as createdAt, updatedAt, and playedAt.</li>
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

      <section className="cmi-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Music Request Concept:</strong> What type of music request
            system is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What queue or customer request problem
            does your system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will request songs, view the
            queue, and manage the music requests?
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
            <strong>Problem Solving:</strong> What logic did you use for request
            submission, request code generation, queue ordering, status updates,
            searching, filtering, and real-time updates?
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

      <section className="cmi-card">
        <h2>Important Reminders</h2>

        <div className="cmi-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="cmi-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>.
        </div>

        <div className="cmi-note">
          Firebase Realtime Database must be used to store and update song
          request records.
        </div>

        <div className="cmi-note">
          The staff should be able to reject inappropriate song requests.
        </div>

        <div className="cmi-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="cmi-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="cmi-card">
        <h2>Grading Criteria</h2>

        <div className="cmi-table-wrap">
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
                  Core functionality: song request submission, request code
                  generation, queue display, staff status updates, remarks,
                  search, filter, and history management
                </td>
                <td className="cmi-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating,
                  deleting, and real-time display of song request records
                </td>
                <td className="cmi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, request code generation, queue
                  ordering, status handling, timestamp handling, and clear queue
                  display
                </td>
                <td className="cmi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="cmi-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, customer clarity, staff clarity, and ease of
                  use
                </td>
                <td className="cmi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="cmi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="cmi-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="cmi-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default MusicInstructions;