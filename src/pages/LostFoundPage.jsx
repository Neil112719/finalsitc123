import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import LostFoundBoard from "../projects/lostfound/LostFoundBoard";
import AddLostFoundItem from "../projects/lostfound/AddLostFoundItem";
import LostFoundHistory from "../projects/lostfound/LostFoundHistory";
import LostFoundInstructions from "../projects/lostfound/LostFoundInstructions";
import "./styles/lostFoundPage.css";

function LostFoundPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/lost-and-found-board/instructions",
    },
    {
      label: "Board",
      path: "/projects/lost-and-found-board/board",
    },
    {
      label: "Add Item",
      path: "/projects/lost-and-found-board/add",
    },
    {
      label: "History",
      path: "/projects/lost-and-found-board/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="lf-page">
      <header className="lf-page-header">
        <div>
          <p className="lf-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Lost and Found Board</h1>
          <p>
            A simple board where users can post lost or found items, search
            records, update item status, and delete entries.
          </p>
        </div>

        <Link className="lf-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="lf-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={isActive(link.path) ? "lf-page-tab active" : "lf-page-tab"}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="lf-page-content">
        <Routes>
          <Route
            index
            element={<Navigate to="/projects/lost-and-found-board/instructions" />}
          />
          <Route path="instructions" element={<LostFoundInstructions />} />
          <Route path="board" element={<LostFoundBoard />} />
          <Route path="add" element={<AddLostFoundItem />} />
          <Route path="history" element={<LostFoundHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default LostFoundPage;