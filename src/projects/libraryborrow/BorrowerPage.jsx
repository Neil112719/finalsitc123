import { useEffect, useMemo, useState } from "react";
import { ref, onValue, get, set } from "firebase/database";
import { db } from "../../firebase";

function BorrowerPage() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [form, setForm] = useState({
    borrowerName: "",
    studentId: "",
    contactNumber: "",
    notes: "",
  });

  const [message, setMessage] = useState("");
  const [borrowCode, setBorrowCode] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const booksRef = ref(db, "books");

    const unsubscribe = onValue(booksRef, (snapshot) => {
      if (!snapshot.exists()) {
        setBooks([]);
        return;
      }

      const data = snapshot.val();

      const formattedBooks = Object.keys(data)
        .map((key) => ({
          id: key,
          ...data[key],
        }))
        .filter((book) => book.isActive !== false);

      setBooks(formattedBooks);
    });

    return () => unsubscribe();
  }, []);

  const categories = useMemo(() => {
    const values = books
      .map((book) => book.category)
      .filter((category) => category && category.trim());

    return ["all", ...new Set(values)];
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const search = searchText.toLowerCase();

      const matchesSearch =
        book.title?.toLowerCase().includes(search) ||
        book.author?.toLowerCase().includes(search) ||
        book.category?.toLowerCase().includes(search);

      const matchesCategory =
        categoryFilter === "all" || book.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [books, searchText, categoryFilter]);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const generateBorrowCode = () => {
    return `BRW${Math.floor(100000 + Math.random() * 900000)}`;
  };

  const generateUniqueBorrowCode = async () => {
    let code = generateBorrowCode();
    let snapshot = await get(ref(db, `borrowRequests/${code}`));

    while (snapshot.exists()) {
      code = generateBorrowCode();
      snapshot = await get(ref(db, `borrowRequests/${code}`));
    }

    return code;
  };

  const submitBorrowRequest = async (e) => {
    e.preventDefault();

    setMessage("");
    setBorrowCode("");

    if (!selectedBook) {
      setMessage("Please select a book first.");
      return;
    }

    if (!form.borrowerName.trim() || !form.studentId.trim() || !form.contactNumber.trim()) {
      setMessage("Please complete borrower name, student ID, and contact number.");
      return;
    }

    if (Number(selectedBook.availableCopies) <= 0) {
      setMessage("This book is currently unavailable.");
      return;
    }

    try {
      setLoading(true);

      const code = await generateUniqueBorrowCode();

      const today = new Date();
      const requestDate = today.toISOString().slice(0, 10);

      const borrowData = {
        borrowCode: code,
        borrowerName: form.borrowerName.trim(),
        studentId: form.studentId.trim(),
        contactNumber: form.contactNumber.trim(),
        bookId: selectedBook.id,
        bookTitle: selectedBook.title,
        bookAuthor: selectedBook.author || "",
        bookCategory: selectedBook.category || "",
        requestDate,
        borrowDate: "",
        dueDate: "",
        returnDate: "",
        status: "pending",
        notes: form.notes.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: "",
      };

      await set(ref(db, `borrowRequests/${code}`), borrowData);

      setBorrowCode(code);
      setMessage("Borrow request submitted successfully.");

      setSelectedBook(null);
      setForm({
        borrowerName: "",
        studentId: "",
        contactNumber: "",
        notes: "",
      });
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit borrow request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="library-borrower-page">
      <section className="library-card">
        <h2>Borrow a Book</h2>
        <p>Search for a book, select it, then submit your borrow request.</p>

        <div className="library-filter-row">
          <input
            type="text"
            placeholder="Search title, author, or category"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "all" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="library-borrow-layout">
        <div className="library-card">
          <h2>Available Books</h2>

          {filteredBooks.length === 0 ? (
            <div className="library-empty-box">No books found.</div>
          ) : (
            <div className="library-book-grid">
              {filteredBooks.map((book) => (
                <article
                  className={
                    selectedBook?.id === book.id
                      ? "library-book-card selected"
                      : "library-book-card"
                  }
                  key={book.id}
                >
                  <img
                    src={book.image || "https://placehold.co/400x500?text=Book"}
                    alt={book.title}
                  />

                  <h3>{book.title}</h3>
                  <p>{book.author}</p>
                  <span>{book.category}</span>

                  <strong>
                    {book.availableCopies || 0} / {book.totalCopies || 0} available
                  </strong>

                  <button
                    disabled={Number(book.availableCopies) <= 0}
                    onClick={() => setSelectedBook(book)}
                  >
                    {Number(book.availableCopies) <= 0 ? "Unavailable" : "Select"}
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="library-card">
          <h2>Borrower Details</h2>

          {selectedBook ? (
            <div className="library-selected-book">
              <strong>Selected Book</strong>
              <p>{selectedBook.title}</p>
            </div>
          ) : (
            <div className="library-empty-box">No book selected.</div>
          )}

          <form onSubmit={submitBorrowRequest} className="library-form">
            <input
              type="text"
              placeholder="Borrower name *"
              value={form.borrowerName}
              onChange={(e) => handleChange("borrowerName", e.target.value)}
            />

            <input
              type="text"
              placeholder="Student ID / Borrower ID *"
              value={form.studentId}
              onChange={(e) => handleChange("studentId", e.target.value)}
            />

            <input
              type="text"
              placeholder="Contact number *"
              value={form.contactNumber}
              onChange={(e) => handleChange("contactNumber", e.target.value)}
            />

            <textarea
              placeholder="Purpose or notes optional"
              value={form.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
            />

            <button disabled={loading}>
              {loading ? "Submitting..." : "Submit Borrow Request"}
            </button>
          </form>

          {message && <p className="library-message">{message}</p>}

          {borrowCode && (
            <div className="library-ticket">
              <span>Your Borrow Request Code</span>
              <strong>{borrowCode}</strong>
              <p>Please save this code for reference.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default BorrowerPage;