import "./styles/pantryInstructions.css";

function PantryInstructions() {
  return (
    <main className="pini-page">
      <header className="pini-header">
        <h1>Final Project: Firebase Community Pantry Inventory</h1>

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

      <section className="pini-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a <strong>Community Pantry Inventory</strong>{" "}
          using{" "}
          <strong>HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The system should allow staff to record donated pantry items, update
          stock levels, track item availability, and display available items to
          the community in real time.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="pini-note">
          You will prepare a short project pitch where you explain your
          community pantry concept, the inventory problem you are solving, the
          features you added, and how Firebase helps your system update pantry
          records in real time.
        </div>
      </section>

      <section className="pini-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a school, barangay, organization, church, club, or small
          community group manages a community pantry. Donations arrive daily, but
          staff need a simple way to track what items are available, what items
          are low in stock, what items are already distributed, and what items
          may expire soon.
        </p>

        <p>You may design your system for any pantry-related concept such as:</p>

        <ul>
          <li>School community pantry inventory</li>
          <li>Barangay pantry donation tracker</li>
          <li>Student council pantry system</li>
          <li>Relief goods inventory tracker</li>
          <li>Food donation inventory system</li>
          <li>Church or organization pantry tracker</li>
          <li>Emergency supply inventory board</li>
          <li>Any creative community pantry inventory system</li>
        </ul>
      </section>

      <section className="pini-card">
        <h2>Required Project Files</h2>

        <pre className="pini-file-tree">{`community-pantry-inventory/
├── index.html
├── add.html
├── board.html
├── staff.html
├── history.html
├── style.css
├── add.js
├── board.js
├── staff.js
├── history.js
└── firebase.js`}</pre>

        <div className="pini-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for adding pantry items,
          viewing available items, updating inventory, and viewing inventory
          history.
        </div>
      </section>

      <section className="pini-card">
        <h2>Minimum Required Pages</h2>

        <div className="pini-grid">
          <div className="pini-box">
            <h3>1. Add Pantry Item Page</h3>
            <p>
              Allows staff to record donated items, quantity, unit, donor,
              expiration date, and notes.
            </p>
          </div>

          <div className="pini-box">
            <h3>2. Pantry Board Page</h3>
            <p>
              Displays available pantry items so community members can see what
              supplies are currently available.
            </p>
          </div>

          <div className="pini-box">
            <h3>3. Staff Panel Page</h3>
            <p>
              Allows staff to update item quantity, item status, and inventory
              notes.
            </p>
          </div>

          <div className="pini-box">
            <h3>4. History Page</h3>
            <p>
              Displays all pantry inventory records and allows filtering by item
              status.
            </p>
          </div>
        </div>
      </section>

      <section className="pini-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "communityPantryInventory": {
    "items": {
      "itemId1": {
        "itemCode": "PNY-123456",
        "itemName": "Canned Sardines",
        "category": "Canned Goods",
        "quantity": 25,
        "unit": "pcs",
        "donorName": "Anonymous",
        "expirationDate": "2026-06-30",
        "notes": "For senior citizens first.",
        "status": "Available",
        "createdAt": "2026-05-08T10:30:00.000Z",
        "updatedAt": "",
        "distributedAt": ""
      }
    }
  }
}`}</code>
        </pre>

        <div className="pini-note">
          You may add extra nodes such as <code>donors</code>,{" "}
          <code>distributionLogs</code>, <code>categories</code>,{" "}
          <code>beneficiaries</code>, or <code>settings</code> if your
          innovation features need them.
        </div>
      </section>

      <section className="pini-card">
        <h2>Minimum Add Pantry Item Page Requirements</h2>

        <ol>
          <li>Allow staff to add a new pantry item record.</li>
          <li>Collect the item name.</li>
          <li>
            Allow staff to select a category such as <code>Food</code>,{" "}
            <code>Rice and Grains</code>, <code>Canned Goods</code>,{" "}
            <code>Vegetables</code>, <code>Hygiene</code>,{" "}
            <code>Medicine</code>, <code>Clothing</code>, or{" "}
            <code>Others</code>.
          </li>
          <li>Collect the item quantity.</li>
          <li>
            Collect the item unit such as pcs, packs, kg, bottles, boxes, or
            sacks.
          </li>
          <li>Allow staff to enter the donor name.</li>
          <li>
            Allow anonymous donations by making the donor name optional.
          </li>
          <li>Allow staff to enter an expiration date if applicable.</li>
          <li>Allow staff to add item notes.</li>
          <li>Validate required fields before saving.</li>
          <li>
            Generate a unique <strong>pantry item code</strong> for every item.
          </li>
          <li>
            Save the item to Firebase under{" "}
            <code>communityPantryInventory/items</code>.
          </li>
          <li>
            If the quantity is greater than 0, the default status should be{" "}
            <code>Available</code>.
          </li>
          <li>
            If the quantity is 0, the default status should be{" "}
            <code>Out of Stock</code>.
          </li>
          <li>Display the generated pantry item code after saving.</li>
          <li>Display all added pantry items.</li>
          <li>
            Allow searching by item code, item name, category, donor, or status.
          </li>
          <li>Allow deleting pantry item records with confirmation.</li>
          <li>Update the displayed records automatically when Firebase changes.</li>
        </ol>
      </section>

      <section className="pini-card">
        <h2>Minimum Pantry Board Page Requirements</h2>

        <ol>
          <li>
            Load all pantry items from Firebase under{" "}
            <code>communityPantryInventory/items</code>.
          </li>
          <li>Only display items with the status <code>Available</code>.</li>
          <li>Display item code, item name, category, quantity, unit, expiration date, and notes.</li>
          <li>Allow searching by item code, item name, or category.</li>
          <li>Allow filtering by category.</li>
          <li>Display a count of currently available items.</li>
          <li>Show a message when no pantry items are available.</li>
          <li>
            Update the pantry board automatically when Firebase records change.
          </li>
          <li>Make the pantry board easy for community members to understand.</li>
        </ol>
      </section>

      <section className="pini-card">
        <h2>Minimum Staff Panel Page Requirements</h2>

        <ol>
          <li>
            Load all pantry records from Firebase under{" "}
            <code>communityPantryInventory/items</code>.
          </li>
          <li>Display the latest pantry records first.</li>
          <li>
            Show item code, item name, category, quantity, unit, donor,
            expiration date, notes, status, created date, and updated date.
          </li>
          <li>
            Allow searching by item code, item name, category, or donor name.
          </li>
          <li>
            Allow filtering by item status such as <code>Available</code>,{" "}
            <code>Low Stock</code>, <code>Out of Stock</code>,{" "}
            <code>Expired</code>, and <code>Distributed</code>.
          </li>
          <li>Allow staff to update item quantity.</li>
          <li>Allow staff to update item status.</li>
          <li>Allow staff to update item notes.</li>
          <li>
            When an item is marked as <code>Distributed</code>, save the
            distributed date and time.
          </li>
          <li>
            Display summary counts for Available, Low Stock, Out of Stock, and
            Expired items.
          </li>
          <li>Update the displayed records automatically when Firebase changes.</li>
        </ol>
      </section>

      <section className="pini-card">
        <h2>Minimum History Page Requirements</h2>

        <ol>
          <li>Load all pantry inventory records from Firebase.</li>
          <li>Display the latest pantry records first.</li>
          <li>
            Show item code, item name, category, quantity, unit, donor,
            expiration date, status, notes, created date, and updated date.
          </li>
          <li>Allow filtering by item status.</li>
          <li>Allow deleting pantry records with confirmation.</li>
          <li>Make the history table readable on smaller screens.</li>
          <li>Show a message when no pantry records are available.</li>
        </ol>
      </section>

      <section className="pini-card">
        <h2>Required Pantry Item Fields</h2>

        <ul>
          <li>
            <strong>Pantry Item Code</strong>
          </li>
          <li>
            <strong>Item Name</strong>
          </li>
          <li>
            <strong>Category</strong>
          </li>
          <li>
            <strong>Quantity</strong>
          </li>
          <li>
            <strong>Unit</strong>
          </li>
          <li>
            <strong>Donor Name</strong>
          </li>
          <li>
            <strong>Expiration Date</strong>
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
            <strong>Distributed At</strong>
          </li>
        </ul>
      </section>

      <section className="pini-card">
        <h2>Suggested Item Categories</h2>

        <ul>
          <li>Food</li>
          <li>Rice and Grains</li>
          <li>Canned Goods</li>
          <li>Vegetables</li>
          <li>Fruits</li>
          <li>Water</li>
          <li>Hygiene</li>
          <li>Medicine</li>
          <li>Clothing</li>
          <li>School Supplies</li>
          <li>Others</li>
        </ul>
      </section>

      <section className="pini-card">
        <h2>Suggested Item Statuses</h2>

        <div className="pini-grid">
          <div className="pini-box">
            <h3>Available</h3>
            <p>The item is currently available in the pantry.</p>
          </div>

          <div className="pini-box">
            <h3>Low Stock</h3>
            <p>The item is almost out and may need restocking soon.</p>
          </div>

          <div className="pini-box">
            <h3>Out of Stock</h3>
            <p>The item quantity is already zero.</p>
          </div>

          <div className="pini-box">
            <h3>Expired</h3>
            <p>The item is no longer safe or valid for distribution.</p>
          </div>

          <div className="pini-box">
            <h3>Distributed</h3>
            <p>The item has already been given to beneficiaries.</p>
          </div>
        </div>
      </section>

      <section className="pini-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic pantry inventory problem or improve the
          experience of staff, donors, beneficiaries, or community members.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="pini-grid">
          <div className="pini-box">
            <h3>Community Experience Ideas</h3>
            <ul>
              <li>Public pantry availability board</li>
              <li>Category filter for available items</li>
              <li>Clear low stock warning</li>
              <li>Expiration date warning</li>
              <li>Mobile-friendly pantry board</li>
              <li>Item request reminder</li>
              <li>Donation guide section</li>
              <li>Printable available items list</li>
            </ul>
          </div>

          <div className="pini-box">
            <h3>Staff Workflow Ideas</h3>
            <ul>
              <li>Quick stock update buttons</li>
              <li>Auto Low Stock status based on quantity</li>
              <li>Auto Expired status based on expiration date</li>
              <li>Filter by expiration date</li>
              <li>Sort by item name, newest, or quantity</li>
              <li>Highlight expired items</li>
              <li>Soft delete instead of permanent delete</li>
              <li>Distribution log per item</li>
            </ul>
          </div>

          <div className="pini-box">
            <h3>Report and Summary Ideas</h3>
            <ul>
              <li>Total available item count</li>
              <li>Total quantity per category</li>
              <li>Low stock count</li>
              <li>Expired item count</li>
              <li>Most donated category</li>
              <li>Donations per donor</li>
              <li>Export records as CSV</li>
              <li>Daily donation count</li>
            </ul>
          </div>
        </div>

        <div className="pini-note">
          The best innovation features are useful, explainable, and connected to
          your chosen community pantry scenario.
        </div>
      </section>

      <section className="pini-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid pantry item records?</li>
          <li>How do you make sure each Firebase pantry record has a unique key?</li>
          <li>How do you generate a unique pantry item code?</li>
          <li>How do you prevent negative item quantities?</li>
          <li>How do you clearly show which items are available?</li>
          <li>How do you help staff find low stock or expired items quickly?</li>
          <li>How do you handle distributed, expired, or out-of-stock items?</li>
          <li>How do your added features improve pantry inventory management?</li>
        </ol>
      </section>

      <section className="pini-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Create new pantry item records in Firebase.</li>
          <li>Read pantry item records from Firebase.</li>
          <li>Update item quantity in Firebase.</li>
          <li>Update item status in Firebase.</li>
          <li>Update item notes in Firebase.</li>
          <li>Delete pantry item records from Firebase.</li>
          <li>Search pantry records by keyword.</li>
          <li>Filter pantry records by category or status.</li>
          <li>Generate pantry item codes.</li>
          <li>Validate required fields before saving data.</li>
          <li>Save timestamps such as createdAt, updatedAt, and distributedAt.</li>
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

      <section className="pini-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Pantry Concept:</strong> What type of community pantry
            inventory system is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What inventory or donation tracking problem
            does your system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will add items, update stock, and
            view available pantry supplies?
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
            <strong>Problem Solving:</strong> What logic did you use for adding
            items, item code generation, quantity updates, status updates,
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

      <section className="pini-card">
        <h2>Important Reminders</h2>

        <div className="pini-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="pini-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>.
        </div>

        <div className="pini-note">
          Firebase Realtime Database must be used to store and update pantry
          inventory records.
        </div>

        <div className="pini-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="pini-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="pini-card">
        <h2>Grading Criteria</h2>

        <div className="pini-table-wrap">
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
                  Core functionality: item creation, item code generation,
                  public pantry board, stock updates, status updates, search,
                  filter, and history management
                </td>
                <td className="pini-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating,
                  deleting, and real-time display of pantry records
                </td>
                <td className="pini-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, quantity handling, status
                  handling, timestamp handling, low-stock or availability logic,
                  and clear inventory display
                </td>
                <td className="pini-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="pini-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, community clarity, staff clarity, and ease of
                  use
                </td>
                <td className="pini-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="pini-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="pini-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="pini-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default PantryInstructions;