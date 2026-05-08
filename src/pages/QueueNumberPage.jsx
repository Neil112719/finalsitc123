import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import CustomerQueue from "../projects/queuenumber/CustomerQueue";
import StaffQueue from "../projects/queuenumber/StaffQueue";
import QueueDisplay from "../projects/queuenumber/QueueDisplay";
import QueueHistory from "../projects/queuenumber/QueueHistory";
import QueueNumberInstructions from "../projects/queuenumber/QueueNumberInstructions";
import "./styles/queueNumberPage.css";

function QueueNumberPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/queue-number-system/instructions",
    },
    {
      label: "Customer",
      path: "/projects/queue-number-system/customer",
    },
    {
      label: "Staff",
      path: "/projects/queue-number-system/staff",
    },
    {
      label: "Display",
      path: "/projects/queue-number-system/display",
    },
    {
      label: "History",
      path: "/projects/queue-number-system/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="qnp-page">
      <header className="qnp-header">
        <div>
          <p className="qnp-eyebrow">Firebase RTDB Sample App</p>
          <h1>Queue Number System</h1>
          <p>
            A simple queue management system where customers get queue numbers,
            staff call the next customer, and queue history is saved using
            Firebase.
          </p>
        </div>

        <Link className="qnp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="qnp-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={isActive(link.path) ? "qnp-tab active" : "qnp-tab"}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="qnp-content">
        <Routes>
          <Route path="/" element={<Navigate to="instructions" replace />} />
          <Route path="instructions" element={<QueueNumberInstructions />} />
          <Route path="customer" element={<CustomerQueue />} />
          <Route path="staff" element={<StaffQueue />} />
          <Route path="display" element={<QueueDisplay />} />
          <Route path="history" element={<QueueHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default QueueNumberPage;