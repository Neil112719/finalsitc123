import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import EquipmentManager from "../projects/equipmentborrowing/EquipmentManager";
import EquipmentBorrowRequest from "../projects/equipmentborrowing/EquipmentBorrowRequest";
import EquipmentBorrowStaff from "../projects/equipmentborrowing/EquipmentBorrowStaff";
import EquipmentBorrowHistory from "../projects/equipmentborrowing/EquipmentBorrowHistory";
import EquipmentBorrowInstructions from "../projects/equipmentborrowing/EquipmentBorrowInstructions";
import "./styles/equipmentBorrowingPage.css";

function EquipmentBorrowingPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/equipment-borrowing-app/instructions",
    },
    {
      label: "Equipment",
      path: "/projects/equipment-borrowing-app/equipment",
    },
    {
      label: "Request",
      path: "/projects/equipment-borrowing-app/request",
    },
    {
      label: "Staff",
      path: "/projects/equipment-borrowing-app/staff",
    },
    {
      label: "History",
      path: "/projects/equipment-borrowing-app/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="ebp-page">
      <header className="ebp-page-header">
        <div>
          <p className="ebp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Equipment Borrowing App</h1>
          <p>
            A simple borrowing system where staff manage equipment, users submit
            borrowing requests, and staff update request status in real time.
          </p>
        </div>

        <Link className="ebp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="ebp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "ebp-page-tab active" : "ebp-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="ebp-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/equipment-borrowing-app/instructions" />
            }
          />
          <Route path="instructions" element={<EquipmentBorrowInstructions />} />
          <Route path="equipment" element={<EquipmentManager />} />
          <Route path="request" element={<EquipmentBorrowRequest />} />
          <Route path="staff" element={<EquipmentBorrowStaff />} />
          <Route path="history" element={<EquipmentBorrowHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default EquipmentBorrowingPage;