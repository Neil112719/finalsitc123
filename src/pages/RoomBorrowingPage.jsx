import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import RoomManager from "../projects/roomborrowing/RoomManager";
import RoomBorrowRequest from "../projects/roomborrowing/RoomBorrowRequest";
import RoomBorrowStaff from "../projects/roomborrowing/RoomBorrowStaff";
import RoomBorrowHistory from "../projects/roomborrowing/RoomBorrowHistory";
import RoomBorrowInstructions from "../projects/roomborrowing/RoomBorrowInstructions";
import "./styles/roomBorrowingPage.css";

function RoomBorrowingPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/room-borrowing-system/instructions",
    },
    {
      label: "Rooms",
      path: "/projects/room-borrowing-system/rooms",
    },
    {
      label: "Request",
      path: "/projects/room-borrowing-system/request",
    },
    {
      label: "Staff",
      path: "/projects/room-borrowing-system/staff",
    },
    {
      label: "History",
      path: "/projects/room-borrowing-system/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="rbp-page">
      <header className="rbp-page-header">
        <div>
          <p className="rbp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Room Borrowing System</h1>
          <p>
            A simple room borrowing system where staff manage rooms, users
            request rooms, and staff update borrowing status in real time.
          </p>
        </div>

        <Link className="rbp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="rbp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "rbp-page-tab active" : "rbp-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="rbp-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/room-borrowing-system/instructions" />
            }
          />
          <Route path="instructions" element={<RoomBorrowInstructions />} />
          <Route path="rooms" element={<RoomManager />} />
          <Route path="request" element={<RoomBorrowRequest />} />
          <Route path="staff" element={<RoomBorrowStaff />} />
          <Route path="history" element={<RoomBorrowHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default RoomBorrowingPage;