import "./styles/lostFoundInstructions.css";

function LostFoundInstructions() {
  return (
    <main className="lfi-page">
      <header className="lfi-header">
        <h1>Final Project: Firebase Lost and Found Board</h1>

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

      <section className="lfi-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Lost and Found Board</strong> using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow users to post lost or found items, view all
          posted items, search and filter records, mark items as claimed, and
          delete records when needed.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="lfi-note">
          You will prepare a short project pitch where you explain your lost and
          found concept, the problem you are solving, the features you added,
          and how Firebase helps your system update records in real time.
        </div>
      </section>

      <section className="lfi-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a school, office, dormitory, campus, event venue, or
          public organization needs a simple online board for lost and found
          items. Users should be able to report lost items or found items. Other
          users should be able to browse the board and contact the poster if
          they recognize an item.
        </p>

        <p>You may design your system for any lost and found concept such as:</p>

        <ul>
          <li>School lost and found board</li>
          <li>College campus lost item tracker</li>
          <li>Event venue lost and found system</li>
          <li>Dormitory item recovery board</li>
          <li>Office lost item reporting system</li>
          <li>Transportation terminal lost and found board</li>
          <li>Community item recovery page</li>
          <li>Any creative lost and found system</li>
        </ul>
      </section>

      <section className="lfi-card">
        <h2>Required Project Files</h2>

        <pre className="lfi-file-tree">{`lost-and-found-board/
├── index.html
├── add.html
├── board.html
├── history.html
├── style.css
├── add.js
├── board.js
├── history.js
└── firebase.js`}</pre>

        <div className="lfi-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for adding items, viewing
          the lost and found board, and viewing item history.
        </div>
      </section>

      <section className="lfi-card">
        <h2>Minimum Required Pages</h2>

        <div className="lfi-grid">
          <div className="lfi-box">
            <h3>1. Home / Board Page</h3>
            <p>
              Displays all lost and found posts as cards with search, filters,
              status display, and action buttons.
            </p>
          </div>

          <div className="lfi-box">
            <h3>2. Add Item Page</h3>
            <p>
              Allows users to submit a lost or found item with item details,
              location, contact information, and optional image URL.
            </p>
          </div>

          <div className="lfi-box">
            <h3>3. History Page</h3>
            <p>
              Shows all records in a table format, including item type, item
              name, location, contact information, status, and posting date.
            </p>
          </div>
        </div>

        <div className="lfi-note">
          You may add more pages if needed, but these three pages are the
          minimum required pages.
        </div>
      </section>

      <section className="lfi-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "lostFoundItems": {
    "itemId1": {
      "type": "Lost",
      "itemName": "Black Wallet",
      "description": "Lost near the cafeteria during lunch time.",
      "location": "Cafeteria",
      "category": "Accessories",
      "contact": "09123456789",
      "imageUrl": "https://example.com/wallet.jpg",
      "status": "Open",
      "createdAt": 1710000000000,
      "claimedAt": null
    },

    "itemId2": {
      "type": "Found",
      "itemName": "Blue Umbrella",
      "description": "Found inside Room 204 after class.",
      "location": "Room 204",
      "category": "Others",
      "contact": "student@email.com",
      "imageUrl": "https://example.com/umbrella.jpg",
      "status": "Claimed",
      "createdAt": 1710000000001,
      "claimedAt": 1710000009000
    }
  }
}`}</code>
        </pre>

        <div className="lfi-note">
          You may add extra nodes such as <code>claimRequests</code>,{" "}
          <code>categories</code>, <code>notifications</code>,{" "}
          <code>activityLogs</code>, or <code>settings</code> if your innovation
          features need them.
        </div>
      </section>

      <section className="lfi-card">
        <h2>Minimum Add Item Page Requirements</h2>

        <ol>
          <li>
            Allow the user to choose between <code>Lost</code> and{" "}
            <code>Found</code>.
          </li>
          <li>Collect the item name.</li>
          <li>Collect a clear item description.</li>
          <li>Collect the location where the item was lost or found.</li>
          <li>Collect contact information such as phone number or email.</li>
          <li>Allow the user to select or enter a category.</li>
          <li>Allow an optional image URL.</li>
          <li>Validate required fields before saving.</li>
          <li>
            Save the item to Firebase under the <code>lostFoundItems</code>{" "}
            node.
          </li>
          <li>
            Each new item must have a default status of <code>Open</code>.
          </li>
          <li>Save the date or timestamp when the item was posted.</li>
          <li>Clear the form after successful submission.</li>
          <li>Display a success or error message after submission.</li>
        </ol>
      </section>

      <section className="lfi-card">
        <h2>Minimum Board Page Requirements</h2>

        <ol>
          <li>Load all lost and found records from Firebase.</li>
          <li>Display each item as a clean and readable card.</li>
          <li>Display item image or a placeholder if no image is provided.</li>
          <li>
            Display item type, item name, description, location, category,
            contact, and status.
          </li>
          <li>Allow users to search by item name, description, or location.</li>
          <li>
            Allow filtering by item type: <code>All</code>, <code>Lost</code>,
            and <code>Found</code>.
          </li>
          <li>
            Allow filtering by status: <code>All</code>, <code>Open</code>, and{" "}
            <code>Claimed</code>.
          </li>
          <li>Allow users to mark an open item as <code>Claimed</code>.</li>
          <li>Allow users to reopen a claimed item.</li>
          <li>Allow users to delete an item with confirmation.</li>
          <li>Update automatically when Firebase data changes.</li>
          <li>Show a message when there are no matching records.</li>
        </ol>
      </section>

      <section className="lfi-card">
        <h2>Minimum History Page Requirements</h2>

        <ol>
          <li>Load all lost and found records from Firebase.</li>
          <li>Display records in table format.</li>
          <li>
            Show item type, item name, location, contact, status, and posted
            date.
          </li>
          <li>Display the latest records first.</li>
          <li>Allow filtering by item type or status.</li>
          <li>
            Make the table readable on smaller screens using horizontal
            scrolling.
          </li>
          <li>Update automatically when Firebase data changes.</li>
          <li>Show a message when no records are available.</li>
        </ol>
      </section>

      <section className="lfi-card">
        <h2>Required Item Fields</h2>

        <ul>
          <li>
            <strong>Type</strong> - Lost or Found
          </li>
          <li>
            <strong>Item Name</strong>
          </li>
          <li>
            <strong>Description</strong>
          </li>
          <li>
            <strong>Location</strong>
          </li>
          <li>
            <strong>Category</strong>
          </li>
          <li>
            <strong>Contact Information</strong>
          </li>
          <li>
            <strong>Image URL</strong>
          </li>
          <li>
            <strong>Status</strong> - Open or Claimed
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Claimed At</strong>
          </li>
        </ul>
      </section>

      <section className="lfi-card">
        <h2>Suggested Item Categories</h2>

        <ul>
          <li>Accessories</li>
          <li>Electronics</li>
          <li>Documents</li>
          <li>Clothing</li>
          <li>Bags</li>
          <li>School Supplies</li>
          <li>Keys</li>
          <li>Wallets</li>
          <li>Others</li>
        </ul>
      </section>

      <section className="lfi-card">
        <h2>Suggested Item Statuses</h2>

        <div className="lfi-grid">
          <div className="lfi-box">
            <h3>Open</h3>
            <p>
              The item is still active. A lost item has not been found yet, or a
              found item has not yet been claimed.
            </p>
          </div>

          <div className="lfi-box">
            <h3>Claimed</h3>
            <p>
              The item has already been returned to the owner or resolved by the
              person who posted it.
            </p>
          </div>
        </div>
      </section>

      <section className="lfi-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic lost and found problem or improve the
          experience of users, item owners, or administrators.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="lfi-grid">
          <div className="lfi-box">
            <h3>User Experience Ideas</h3>
            <ul>
              <li>Category filter</li>
              <li>Item details modal</li>
              <li>Recent items section</li>
              <li>Image preview before posting</li>
              <li>Contact button or copy contact button</li>
              <li>Item status badges</li>
              <li>Mobile-friendly item cards</li>
              <li>Helpful posting guidelines</li>
            </ul>
          </div>

          <div className="lfi-box">
            <h3>Board Management Ideas</h3>
            <ul>
              <li>Claim request form</li>
              <li>Claim explanation field</li>
              <li>Admin confirmation before marking claimed</li>
              <li>Soft delete instead of permanent delete</li>
              <li>Activity log</li>
              <li>Duplicate item warning</li>
              <li>Auto-sort by newest items</li>
              <li>Highlight urgent lost items</li>
            </ul>
          </div>

          <div className="lfi-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total lost items</li>
              <li>Total found items</li>
              <li>Total claimed items</li>
              <li>Open item count</li>
              <li>Most common item category</li>
              <li>Location summary</li>
              <li>Claimed vs open report</li>
              <li>Printable item report</li>
            </ul>
          </div>
        </div>

        <div className="lfi-note">
          The best innovation features are useful, explainable, and connected to
          your chosen lost and found scenario.
        </div>
      </section>

      <section className="lfi-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid item reports?</li>
          <li>How do you make sure each Firebase record has a unique key?</li>
          <li>How do you help users find relevant items quickly?</li>
          <li>How do you prevent accidental deletion?</li>
          <li>How do you clearly show whether an item is open or claimed?</li>
          <li>How do you handle missing item images?</li>
          <li>How do you organize the board so it is easy to use?</li>
          <li>How do your added features improve the lost and found process?</li>
        </ol>
      </section>

      <section className="lfi-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Read lost and found items from Firebase.</li>
          <li>Create new item records in Firebase.</li>
          <li>Update item status in Firebase.</li>
          <li>Delete item records from Firebase.</li>
          <li>Validate required fields before saving data.</li>
          <li>Search records by keyword.</li>
          <li>Filter records by type or status.</li>
          <li>Save timestamps such as createdAt and claimedAt.</li>
          <li>Display real-time updates from Firebase.</li>
          <li>Use DOM manipulation to update page content.</li>
          <li>Use events such as button clicks, form submissions, and filters.</li>
          <li>Use functions to organize the code.</li>
          <li>
            Use conditional display for empty states, image placeholders, and
            status buttons.
          </li>
          <li>
            Use your own logic to implement at least one creative or innovative
            feature.
          </li>
        </ol>
      </section>

      <section className="lfi-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Lost and Found Concept:</strong> What type of location or
            organization is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What lost and found problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will post lost items, found
            items, and manage claimed items?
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
            <strong>Problem Solving:</strong> What logic did you use for item
            creation, searching, filtering, status updates, and deleting?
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

      <section className="lfi-card">
        <h2>Important Reminders</h2>

        <div className="lfi-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="lfi-note">
          The application must be written using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
        </div>

        <div className="lfi-note">
          Firebase Realtime Database must be used to store and update lost and
          found records.
        </div>

        <div className="lfi-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="lfi-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="lfi-card">
        <h2>Grading Criteria</h2>

        <div className="lfi-table-wrap">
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
                  Core functionality: add item, display board, search, filter,
                  status update, delete, and history view
                </td>
                <td className="lfi-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating,
                  deleting, and real-time display of lost and found records
                </td>
                <td className="lfi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, unique records, image fallback,
                  status management, timestamp handling, and delete confirmation
                </td>
                <td className="lfi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="lfi-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, card clarity, table clarity, and ease of use
                </td>
                <td className="lfi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="lfi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="lfi-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="lfi-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default LostFoundInstructions;