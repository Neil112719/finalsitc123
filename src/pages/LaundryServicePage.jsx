import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import LaundryCustomer from "../projects/laundryservice/LaundryCustomer";
import LaundryStaff from "../projects/laundryservice/LaundryStaff";
import LaundryHistory from "../projects/laundryservice/LaundryHistory";
import LaundryInstructions from "../projects/laundryservice/LaundryInstructions";
import "./styles/laundryServicePage.css";

function LaundryServicePage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/laundry-service-tracker/instructions",
    },
    {
      label: "Customer",
      path: "/projects/laundry-service-tracker/customer",
    },
    {
      label: "Staff",
      path: "/projects/laundry-service-tracker/staff",
    },
    {
      label: "History",
      path: "/projects/laundry-service-tracker/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="lsp-page">
      <header className="lsp-page-header">
        <div>
          <p className="lsp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Laundry Service Tracker</h1>
          <p>
            A simple laundry tracking system where customers submit laundry
            orders and staff update order progress in real time.
          </p>
        </div>

        <Link className="lsp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="lsp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "lsp-page-tab active" : "lsp-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="lsp-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/laundry-service-tracker/instructions" />
            }
          />
          <Route path="instructions" element={<LaundryInstructions />} />
          <Route path="customer" element={<LaundryCustomer />} />
          <Route path="staff" element={<LaundryStaff />} />
          <Route path="history" element={<LaundryHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default LaundryServicePage;