import "./styles/libraryBorrowInstructions.css";

function LibraryBorrowInstructions() {
  return (
    <main className="lbi-page">
      <header className="lbi-header">
        <h1>Final Project: Firebase Library Borrow Request System</h1>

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

      <section className="lbi-card">
        <h2>Project Goal</h2>

        <p>
          Your task is to create a{" "}
          <strong>Library Borrow Request System</strong> using{" "}
          <strong>
            plain HTML, CSS, JavaScript, and Firebase Realtime Database
          </strong>
          . The system should allow users to browse available books, submit a
          borrow request, and allow the librarian or admin to approve, decline,
          release, return, or track borrowed books.
        </p>

        <p>
          This project is not only about completing the basic features. Your
          output should show your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>,{" "}
          <strong>user experience decisions</strong>, and{" "}
          <strong>ability to explain your work</strong>.
        </p>

        <div className="lbi-note">
          You will prepare a short project pitch where you explain your library
          concept, the borrowing problem you are solving, the features you added,
          and how Firebase helps your system work in real time.
        </div>
      </section>

      <section className="lbi-card">
        <h2>Project Scenario</h2>

        <p>
          Imagine that a school library needs a simple online borrow request
          system. Students should be able to view available books and request to
          borrow them. The librarian should be able to review requests, approve
          or decline them, mark approved books as released, and mark borrowed
          books as returned.
        </p>

        <p>You may design your system for any library-related concept such as:</p>

        <ul>
          <li>School library borrow request system</li>
          <li>College department library system</li>
          <li>Book reservation and claiming system</li>
          <li>Equipment borrowing system</li>
          <li>Research material request system</li>
          <li>Digital resource access request system</li>
          <li>Classroom book lending tracker</li>
          <li>Any creative borrowing or lending system</li>
        </ul>
      </section>

      <section className="lbi-card">
        <h2>Required Project Files</h2>

        <pre className="lbi-file-tree">{`library-borrow-system/
├── index.html
├── librarian.html
├── catalog.html
├── history.html
├── style.css
├── borrower.js
├── librarian.js
├── catalog.js
├── history.js
└── firebase.js`}</pre>

        <div className="lbi-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for borrower requests,
          librarian management, book catalog, and borrow history.
        </div>
      </section>

      <section className="lbi-card">
        <h2>Minimum Required Pages</h2>

        <div className="lbi-grid">
          <div className="lbi-box">
            <h3>1. Borrower Page</h3>
            <p>
              Allows users to view books, select a book, and submit a borrow
              request with their information.
            </p>
          </div>

          <div className="lbi-box">
            <h3>2. Librarian / Admin Page</h3>
            <p>
              Allows staff to approve, decline, release, return, or cancel
              borrow requests.
            </p>
          </div>

          <div className="lbi-box">
            <h3>3. Book Catalog Page</h3>
            <p>
              Displays all books with details such as title, author, category,
              availability, and stock.
            </p>
          </div>

          <div className="lbi-box">
            <h3>4. Borrow History Page</h3>
            <p>
              Shows approved, declined, released, returned, overdue, or
              cancelled borrow records.
            </p>
          </div>
        </div>
      </section>

      <section className="lbi-card">
        <h2>Firebase Database Structure</h2>

        <p>
          Your Firebase Realtime Database may follow this structure. You may
          improve or extend it depending on your added features.
        </p>

        <pre>
          <code>{`{
  "books": {
    "bookId1": {
      "title": "Introduction to Programming",
      "author": "John Smith",
      "category": "Programming",
      "image": "https://example.com/book.jpg",
      "totalCopies": 5,
      "availableCopies": 3,
      "isActive": true
    }
  },

  "borrowRequests": {
    "BRW123456": {
      "borrowCode": "BRW123456",
      "borrowerName": "Juan Dela Cruz",
      "studentId": "2026-0001",
      "contactNumber": "09123456789",
      "bookId": "bookId1",
      "bookTitle": "Introduction to Programming",
      "requestDate": "2026-05-08",
      "borrowDate": "",
      "dueDate": "",
      "returnDate": "",
      "status": "pending",
      "notes": "Needed for project research",
      "createdAt": "2026-05-08T10:30:00.000Z",
      "updatedAt": ""
    }
  }
}`}</code>
        </pre>

        <div className="lbi-note">
          You may add extra nodes such as <code>categories</code>,{" "}
          <code>penalties</code>, <code>notifications</code>,{" "}
          <code>librarianLogs</code>, or <code>settings</code> if your
          innovation features need them.
        </div>
      </section>

      <section className="lbi-card">
        <h2>Minimum Borrower Page Requirements</h2>

        <ol>
          <li>Load available books from Firebase.</li>
          <li>Display books in a clean and readable catalog layout.</li>
          <li>Allow users to search or filter books by title or category.</li>
          <li>Allow the user to select a book to borrow.</li>
          <li>
            Collect borrower details such as name, student ID, and contact
            number.
          </li>
          <li>Allow optional notes or purpose of borrowing.</li>
          <li>Validate required fields before submitting.</li>
          <li>Prevent borrow requests for unavailable books.</li>
          <li>
            Generate a unique <strong>borrow request code</strong>.
          </li>
          <li>
            Save the request to Firebase under the{" "}
            <code>borrowRequests</code> node.
          </li>
          <li>
            Each new borrow request must have a default status of{" "}
            <code>pending</code>.
          </li>
          <li>Display the borrow request code after successful submission.</li>
        </ol>
      </section>

      <section className="lbi-card">
        <h2>Minimum Librarian / Admin Page Requirements</h2>

        <ol>
          <li>Display all pending borrow requests.</li>
          <li>Allow the librarian to view full borrow request details.</li>
          <li>
            Allow the librarian to mark a request as <code>approved</code>.
          </li>
          <li>
            Allow the librarian to mark a request as <code>declined</code>.
          </li>
          <li>
            Allow the librarian to mark an approved request as{" "}
            <code>released</code>.
          </li>
          <li>
            Allow the librarian to mark a released book as <code>returned</code>.
          </li>
          <li>
            Allow the librarian to mark a request as <code>cancelled</code>.
          </li>
          <li>Update book available copies when a book is released or returned.</li>
          <li>Save timestamps whenever the request status changes.</li>
          <li>Allow staff to add, edit, disable, or enable books.</li>
        </ol>
      </section>

      <section className="lbi-card">
        <h2>Minimum Catalog Page Requirements</h2>

        <ol>
          <li>Load all books from Firebase under the <code>books</code> node.</li>
          <li>Display book title, author, category, image, and availability.</li>
          <li>Show whether a book is available or unavailable.</li>
          <li>Allow basic searching or filtering by title, author, or category.</li>
          <li>Update automatically when Firebase data changes.</li>
        </ol>
      </section>

      <section className="lbi-card">
        <h2>Minimum Borrow History Page Requirements</h2>

        <ol>
          <li>
            Load all borrow requests from Firebase under the{" "}
            <code>borrowRequests</code> node.
          </li>
          <li>
            Display requests with statuses such as <code>pending</code>,{" "}
            <code>approved</code>, <code>released</code>,{" "}
            <code>returned</code>, <code>declined</code>, and{" "}
            <code>cancelled</code>.
          </li>
          <li>Display the latest records first.</li>
          <li>
            Show borrow code, borrower name, book title, status, request date,
            due date, and return date.
          </li>
          <li>Allow filtering by status or book category.</li>
        </ol>
      </section>

      <section className="lbi-card">
        <h2>Book Management Requirements</h2>

        <p>
          The librarian or admin page should allow management of the book
          catalog.
        </p>

        <ol>
          <li>Display all books.</li>
          <li>Add a new book.</li>
          <li>Edit an existing book.</li>
          <li>Disable or enable a book.</li>
          <li>
            Each book should have:
            <ul>
              <li>Book title</li>
              <li>Author</li>
              <li>Category</li>
              <li>Image URL</li>
              <li>Total copies</li>
              <li>Available copies</li>
              <li>Active or inactive status</li>
            </ul>
          </li>
        </ol>
      </section>

      <section className="lbi-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should not be random decorations. They
          should solve a realistic library borrowing problem or improve the
          experience of borrowers, librarians, or library managers.
        </p>

        <p>
          Your group must add at least{" "}
          <strong>two original improvements</strong> beyond the minimum
          requirements. At least one improvement must involve{" "}
          <strong>JavaScript logic</strong> or{" "}
          <strong>Firebase data handling</strong>.
        </p>

        <div className="lbi-grid">
          <div className="lbi-box">
            <h3>Borrower Experience Ideas</h3>
            <ul>
              <li>Borrow request code lookup</li>
              <li>Book search and category filter</li>
              <li>Recommended books section</li>
              <li>Book availability indicator</li>
              <li>Due date reminder display</li>
              <li>Borrowing rules section</li>
              <li>Mobile-friendly request receipt</li>
              <li>Book details modal</li>
            </ul>
          </div>

          <div className="lbi-box">
            <h3>Librarian Workflow Ideas</h3>
            <ul>
              <li>Approval queue</li>
              <li>Decline reason</li>
              <li>Release confirmation</li>
              <li>Return confirmation</li>
              <li>Overdue detection</li>
              <li>Stock warning</li>
              <li>Librarian activity log</li>
              <li>Borrower search</li>
            </ul>
          </div>

          <div className="lbi-box">
            <h3>Management Ideas</h3>
            <ul>
              <li>Most borrowed books</li>
              <li>Popular categories</li>
              <li>Daily borrow summary</li>
              <li>Overdue report</li>
              <li>Borrowed vs returned chart</li>
              <li>Inventory summary</li>
              <li>Exportable borrow history</li>
              <li>Low-copy alert</li>
            </ul>
          </div>
        </div>

        <div className="lbi-note">
          The best innovation features are those that are useful, explainable,
          and connected to your chosen library or borrowing concept.
        </div>
      </section>

      <section className="lbi-card">
        <h2>Problem-Solving Expectations</h2>

        <ol>
          <li>How do you prevent empty or invalid borrow requests?</li>
          <li>How do you prevent duplicate borrow request codes?</li>
          <li>How do you prevent borrowing unavailable books?</li>
          <li>How do you update available copies correctly?</li>
          <li>How do you handle returned books?</li>
          <li>How do you detect or display overdue books?</li>
          <li>How do you make the librarian workflow easy to understand?</li>
          <li>How do your added features improve the borrowing experience?</li>
        </ol>
      </section>

      <section className="lbi-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Read books from Firebase.</li>
          <li>Create new borrow requests in Firebase.</li>
          <li>Read pending and completed borrow requests.</li>
          <li>Update borrow request status.</li>
          <li>Create, edit, and disable books.</li>
          <li>Update available copies when books are released or returned.</li>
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

      <section className="lbi-card">
        <h2>Required Book Fields</h2>

        <ul>
          <li>
            <strong>Title</strong>
          </li>
          <li>
            <strong>Author</strong>
          </li>
          <li>
            <strong>Category</strong>
          </li>
          <li>
            <strong>Image URL</strong>
          </li>
          <li>
            <strong>Total Copies</strong>
          </li>
          <li>
            <strong>Available Copies</strong>
          </li>
          <li>
            <strong>Active Status</strong>
          </li>
        </ul>
      </section>

      <section className="lbi-card">
        <h2>Required Borrow Request Fields</h2>

        <ul>
          <li>
            <strong>Borrow Code</strong>
          </li>
          <li>
            <strong>Borrower Name</strong>
          </li>
          <li>
            <strong>Student ID / Borrower ID</strong>
          </li>
          <li>
            <strong>Contact Number</strong>
          </li>
          <li>
            <strong>Book ID</strong>
          </li>
          <li>
            <strong>Book Title</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Request Date</strong>
          </li>
          <li>
            <strong>Borrow Date</strong>
          </li>
          <li>
            <strong>Due Date</strong>
          </li>
          <li>
            <strong>Return Date</strong>
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Updated At</strong>
          </li>
        </ul>
      </section>

      <section className="lbi-card">
        <h2>Project Pitch Requirement</h2>

        <ol>
          <li>
            <strong>Library Concept:</strong> What type of library or lending
            system is your project designed for?
          </li>
          <li>
            <strong>Problem:</strong> What borrowing-related problem does your
            system solve?
          </li>
          <li>
            <strong>Target Users:</strong> Who will use the borrower page,
            librarian page, catalog page, and history page?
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
            creation, availability checking, status updates, and stock updates?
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

      <section className="lbi-card">
        <h2>Important Reminders</h2>

        <div className="lbi-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="lbi-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>
        </div>

        <div className="lbi-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="lbi-note">
          Your added features must be functional. Do not claim features in your
          pitch that are not working in the actual project.
        </div>
      </section>

      <section className="lbi-card">
        <h2>Grading Criteria</h2>

        <div className="lbi-table-wrap">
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
                  Core functionality: book catalog, borrow request creation,
                  librarian management, and borrow history
                </td>
                <td className="lbi-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating, and
                  managing of books and borrow requests
                </td>
                <td className="lbi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, borrow code uniqueness,
                  availability checking, stock updates, and status management
                </td>
                <td className="lbi-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="lbi-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: readability,
                  responsiveness, catalog clarity, and ease of use
                </td>
                <td className="lbi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions,
                  clear file structure, and meaningful variable names
                </td>
                <td className="lbi-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations,
                  challenges, and live demonstration
                </td>
                <td className="lbi-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="lbi-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default LibraryBorrowInstructions;