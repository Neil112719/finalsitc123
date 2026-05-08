import { useEffect, useMemo, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../../firebase";

function BookCatalog() {
  const [books, setBooks] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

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

  return (
    <main className="library-catalog-page">
      <section className="library-card">
        <h2>Book Catalog</h2>
        <p>Browse all books in the library collection.</p>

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

      <section className="library-card">
        {filteredBooks.length === 0 ? (
          <div className="library-empty-box">No books found.</div>
        ) : (
          <div className="library-book-grid">
            {filteredBooks.map((book) => (
              <article className="library-book-card" key={book.id}>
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

                <div
                  className={
                    Number(book.availableCopies) > 0 && book.isActive !== false
                      ? "library-availability available"
                      : "library-availability unavailable"
                  }
                >
                  {Number(book.availableCopies) > 0 && book.isActive !== false
                    ? "Available"
                    : "Unavailable"}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default BookCatalog;