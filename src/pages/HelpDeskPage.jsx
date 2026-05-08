import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import HelpDeskRequester from "../projects/helpdesk/HelpDeskRequester";
import HelpDeskStaff from "../projects/helpdesk/HelpDeskStaff";
import HelpDeskHistory from "../projects/helpdesk/HelpDeskHistory";
import HelpDeskInstructions from "../projects/helpdesk/HelpDeskInstructions";
import "./styles/helpDeskPage.css";

function HelpDeskPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/help-desk-ticketing-system/instructions",
    },
    {
      label: "Requester",
      path: "/projects/help-desk-ticketing-system/requester",
    },
    {
      label: "Staff",
      path: "/projects/help-desk-ticketing-system/staff",
    },
    {
      label: "History",
      path: "/projects/help-desk-ticketing-system/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="hdp-page">
      <header className="hdp-page-header">
        <div>
          <p className="hdp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Help Desk Ticketing System</h1>
          <p>
            A simple support ticket system where users submit tickets and staff
            manage status, priority, notes, and history.
          </p>
        </div>

        <Link className="hdp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="hdp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={isActive(link.path) ? "hdp-page-tab active" : "hdp-page-tab"}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="hdp-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/help-desk-ticketing-system/instructions" />
            }
          />
          <Route path="instructions" element={<HelpDeskInstructions />} />
          <Route path="requester" element={<HelpDeskRequester />} />
          <Route path="staff" element={<HelpDeskStaff />} />
          <Route path="history" element={<HelpDeskHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default HelpDeskPage;