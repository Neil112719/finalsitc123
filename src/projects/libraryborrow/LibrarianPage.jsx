import { useEffect, useMemo, useState } from "react";
import { ref, onValue, push, set, update } from "firebase/database";
import { db } from "../../firebase";

function LibrarianPage() {
  const [books, setBooks] = useState([]);
  const [borrowRequests, setBorrowRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState("pending");
  const [message, setMessage] = useState("");

  const [bookForm, setBookForm] = useState({
    title: "",
    author: "",
    category: "",
    image: "",
    totalCopies: "",
    availableCopies: "",
  });

  const [editingBookId, setEditingBookId] = useState(null);

  useEffect(() => {
    const booksRef = ref(db, "books");

    const unsubscribe = onValue(booksRef, (snapshot) => {
      if (!snapshot.exists()) {
        setBooks([]);
        return;
      }

      const data = snapshot.val();

      const formattedBooks = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));

      setBooks(formattedBooks);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const requestsRef = ref(db, "borrowRequests");

    const unsubscribe = onValue(requestsRef, (snapshot) => {
      if (!snapshot.exists()) {
        setBorrowRequests([]);
        return;
      }

      const data = snapshot.val();

      const formattedRequests = Object.keys(data)
        .map((key) => ({
          id: key,
          ...data[key],
        }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      setBorrowRequests(formattedRequests);
    });

    return () => unsubscribe();
  }, []);

  const filteredRequests = useMemo(() => {
    if (statusFilter === "all") return borrowRequests;

    return borrowRequests.filter((request) => request.status === statusFilter);
  }, [borrowRequests, statusFilter]);

  const handleBookChange = (field, value) => {
    setBookForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetBookForm = () => {
    setBookForm({
      title: "",
      author: "",
      category: "",
      image: "",
      totalCopies: "",
      availableCopies: "",
    });
    setEditingBookId(null);
  };

  const saveBook = async () => {
    const title = bookForm.title.trim();
    const author = bookForm.author.trim();
    const category = bookForm.category.trim();
    const image = bookForm.image.trim();
    const totalCopies = Number(bookForm.totalCopies) || 0;
    const availableCopies = Number(bookForm.availableCopies) || 0;

    setMessage("");

    if (!title || !author || !category) {
      setMessage("Please enter title, author, and category.");
      return;
    }

    if (totalCopies < availableCopies) {
      setMessage("Available copies cannot be greater than total copies.");
      return;
    }

    try {
      if (editingBookId) {
        await update(ref(db, `books/${editingBookId}`), {
          title,
          author,
          category,
          image,
          totalCopies,
          availableCopies,
          updatedAt: new Date().toISOString(),
        });

        setMessage("Book updated.");
      } else {
        const newBookRef = push(ref(db, "books"));

        await set(newBookRef, {
          title,
          author,
          category,
          image,
          totalCopies,
          availableCopies,
          isActive: true,
          createdAt: new Date().toISOString(),
        });

        setMessage("Book added.");
      }

      resetBookForm();
    } catch (error) {
      console.error(error);
      setMessage("Failed to save book.");
    }
  };

  const startEditBook = (book) => {
    setEditingBookId(book.id);
    setBookForm({
      title: book.title || "",
      author: book.author || "",
      category: book.category || "",
      image: book.image || "",
      totalCopies: book.totalCopies || "",
      availableCopies: book.availableCopies || "",
    });
  };

  const toggleBookStatus = async (book) => {
    try {
      await update(ref(db, `books/${book.id}`), {
        isActive: book.isActive === false ? true : false,
        updatedAt: new Date().toISOString(),
      });

      setMessage("Book status updated.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to update book status.");
    }
  };

  const updateRequestStatus = async (request, status) => {
    try {
      const updates = {
        status,
        updatedAt: new Date().toISOString(),
      };

      if (status === "released") {
        const book = books.find((item) => item.id === request.bookId);

        if (!book || Number(book.availableCopies) <= 0) {
          setMessage("Cannot release. No available copies left.");
          return;
        }

        const today = new Date();
        const dueDate = new Date();
        dueDate.setDate(today.getDate() + 7);

        updates.borrowDate = today.toISOString().slice(0, 10);
        updates.dueDate = dueDate.toISOString().slice(0, 10);

        await update(ref(db, `books/${request.bookId}`), {
          availableCopies: Number(book.availableCopies) - 1,
          updatedAt: new Date().toISOString(),
        });
      }

      if (status === "returned") {
        const book = books.find((item) => item.id === request.bookId);

        updates.returnDate = new Date().toISOString().slice(0, 10);

        if (book) {
          await update(ref(db, `books/${request.bookId}`), {
            availableCopies: Number(book.availableCopies || 0) + 1,
            updatedAt: new Date().toISOString(),
          });
        }
      }

      await update(ref(db, `borrowRequests/${request.borrowCode}`), updates);

      setMessage(`${request.borrowCode} marked as ${status}.`);
    } catch (error) {
      console.error(error);
      setMessage("Failed to update borrow request.");
    }
  };

  return (
    <main className="library-librarian-page">
      <section className="library-card">
        <h2>Librarian Management</h2>

        <div className="library-filter-row">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="released">Released</option>
            <option value="returned">Returned</option>
            <option value="declined">Declined</option>
            <option value="cancelled">Cancelled</option>
            <option value="all">All Requests</option>
          </select>
        </div>

        {message && <p className="library-message">{message}</p>}
      </section>

      <section className="library-admin-layout">
        <div className="library-card">
          <h2>Borrow Requests</h2>

          {filteredRequests.length === 0 ? (
            <div className="library-empty-box">No borrow requests found.</div>
          ) : (
            <div className="library-request-list">
              {filteredRequests.map((request) => (
                <article className="library-request-card" key={request.borrowCode}>
                  <div className="library-card-header">
                    <h3>{request.borrowCode}</h3>
                    <span className={`library-status ${request.status}`}>
                      {request.status}
                    </span>
                  </div>

                  <p>
                    Borrower: <strong>{request.borrowerName}</strong>
                  </p>
                  <p>
                    Student ID: <strong>{request.studentId}</strong>
                  </p>
                  <p>
                    Contact: <strong>{request.contactNumber}</strong>
                  </p>
                  <p>
                    Book: <strong>{request.bookTitle}</strong>
                  </p>
                  <p>
                    Request Date: <strong>{request.requestDate}</strong>
                  </p>

                  {request.borrowDate && (
                    <p>
                      Borrow Date: <strong>{request.borrowDate}</strong>
                    </p>
                  )}

                  {request.dueDate && (
                    <p>
                      Due Date: <strong>{request.dueDate}</strong>
                    </p>
                  )}

                  {request.returnDate && (
                    <p>
                      Return Date: <strong>{request.returnDate}</strong>
                    </p>
                  )}

                  {request.notes && (
                    <p>
                      Notes: <strong>{request.notes}</strong>
                    </p>
                  )}

                  <div className="library-action-group">
                    <button onClick={() => updateRequestStatus(request, "approved")}>
                      Approve
                    </button>

                    <button
                      className="library-warning-btn"
                      onClick={() => updateRequestStatus(request, "declined")}
                    >
                      Decline
                    </button>

                    <button
                      className="library-secondary-btn"
                      onClick={() => updateRequestStatus(request, "released")}
                    >
                      Release
                    </button>

                    <button
                      className="library-return-btn"
                      onClick={() => updateRequestStatus(request, "returned")}
                    >
                      Return
                    </button>

                    <button
                      className="library-danger-btn"
                      onClick={() => updateRequestStatus(request, "cancelled")}
                    >
                      Cancel
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="library-card">
          <h2>{editingBookId ? "Edit Book" : "Add Book"}</h2>

          <div className="library-form">
            <input
              type="text"
              placeholder="Book title"
              value={bookForm.title}
              onChange={(e) => handleBookChange("title", e.target.value)}
            />

            <input
              type="text"
              placeholder="Author"
              value={bookForm.author}
              onChange={(e) => handleBookChange("author", e.target.value)}
            />

            <input
              type="text"
              placeholder="Category"
              value={bookForm.category}
              onChange={(e) => handleBookChange("category", e.target.value)}
            />

            <input
              type="text"
              placeholder="Image URL"
              value={bookForm.image}
              onChange={(e) => handleBookChange("image", e.target.value)}
            />

            <input
              type="number"
              placeholder="Total copies"
              value={bookForm.totalCopies}
              onChange={(e) => handleBookChange("totalCopies", e.target.value)}
            />

            <input
              type="number"
              placeholder="Available copies"
              value={bookForm.availableCopies}
              onChange={(e) =>
                handleBookChange("availableCopies", e.target.value)
              }
            />

            <button onClick={saveBook}>
              {editingBookId ? "Save Changes" : "Add Book"}
            </button>

            {editingBookId && (
              <button className="library-secondary-btn" onClick={resetBookForm}>
                Cancel Edit
              </button>
            )}
          </div>

          <h2 className="library-subtitle">Books</h2>

          <div className="library-small-book-list">
            {books.map((book) => (
              <div className="library-small-book-card" key={book.id}>
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <p>{book.category}</p>
                <p>
                  Copies: {book.availableCopies || 0} / {book.totalCopies || 0}
                </p>
                <p>Status: {book.isActive === false ? "Inactive" : "Active"}</p>

                <div className="library-action-group">
                  <button onClick={() => startEditBook(book)}>Edit</button>

                  <button
                    className="library-secondary-btn"
                    onClick={() => toggleBookStatus(book)}
                  >
                    {book.isActive === false ? "Enable" : "Disable"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default LibrarianPage;