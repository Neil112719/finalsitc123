import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import BorrowerPage from "../projects/libraryborrow/BorrowerPage";
import LibrarianPage from "../projects/libraryborrow/LibrarianPage";
import BookCatalog from "../projects/libraryborrow/BookCatalog";
import BorrowHistory from "../projects/libraryborrow/BorrowHistory";
import LibraryBorrowInstructions from "../projects/libraryborrow/LibraryBorrowInstructions";
import "../projects/libraryborrow/styles/libraryBorrow.css";

function LibraryBorrowPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/library-borrow-system/instructions",
    },
    {
      label: "Borrower",
      path: "/projects/library-borrow-system/borrower",
    },
    {
      label: "Librarian",
      path: "/projects/library-borrow-system/librarian",
    },
    {
      label: "Catalog",
      path: "/projects/library-borrow-system/catalog",
    },
    {
      label: "History",
      path: "/projects/library-borrow-system/history",
    },
  ];

  return (
    <main className="library-page">
      <header className="library-main-header">
        <div>
          <h1>Library Borrow Request System</h1>
          <p>Firebase Realtime Library Borrowing Demo</p>
        </div>

        <Link className="library-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="library-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              location.pathname === link.path
                ? "library-tab active"
                : "library-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="library-content">
        <Routes>
          <Route path="/" element={<Navigate to="instructions" replace />} />
          <Route path="instructions" element={<LibraryBorrowInstructions />} />
          <Route path="borrower" element={<BorrowerPage />} />
          <Route path="librarian" element={<LibrarianPage />} />
          <Route path="catalog" element={<BookCatalog />} />
          <Route path="history" element={<BorrowHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default LibraryBorrowPage;