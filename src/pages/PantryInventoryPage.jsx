import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import AddPantryItem from "../projects/pantryinventory/AddPantryItem";
import PantryBoard from "../projects/pantryinventory/PantryBoard";
import PantryStaffPanel from "../projects/pantryinventory/PantryStaffPanel";
import PantryHistory from "../projects/pantryinventory/PantryHistory";
import PantryInstructions from "../projects/pantryinventory/PantryInstructions";
import "./styles/pantryInventoryPage.css";

function PantryInventoryPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/community-pantry-inventory/instructions",
    },
    {
      label: "Add Item",
      path: "/projects/community-pantry-inventory/add",
    },
    {
      label: "Pantry Board",
      path: "/projects/community-pantry-inventory/board",
    },
    {
      label: "Staff Panel",
      path: "/projects/community-pantry-inventory/staff",
    },
    {
      label: "History",
      path: "/projects/community-pantry-inventory/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="pip-page">
      <header className="pip-page-header">
        <div>
          <p className="pip-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Community Pantry Inventory</h1>
          <p>
            A simple pantry inventory system where staff add donated items,
            update stock levels, and visitors view available pantry supplies in
            real time.
          </p>
        </div>

        <Link className="pip-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="pip-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "pip-page-tab active" : "pip-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="pip-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/community-pantry-inventory/instructions" />
            }
          />
          <Route path="instructions" element={<PantryInstructions />} />
          <Route path="add" element={<AddPantryItem />} />
          <Route path="board" element={<PantryBoard />} />
          <Route path="staff" element={<PantryStaffPanel />} />
          <Route path="history" element={<PantryHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default PantryInventoryPage;