import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import SubmitRepairRequest from "../projects/repairservice/SubmitRepairRequest";
import RepairStaffPanel from "../projects/repairservice/RepairStaffPanel";
import TrackRepair from "../projects/repairservice/TrackRepair";
import RepairHistory from "../projects/repairservice/RepairHistory";
import RepairInstructions from "../projects/repairservice/RepairInstructions";
import "./styles/repairServicePage.css";

function RepairServicePage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/repair-service-tracker/instructions",
    },
    {
      label: "Submit Request",
      path: "/projects/repair-service-tracker/submit",
    },
    {
      label: "Staff Panel",
      path: "/projects/repair-service-tracker/staff",
    },
    {
      label: "Track Repair",
      path: "/projects/repair-service-tracker/track",
    },
    {
      label: "History",
      path: "/projects/repair-service-tracker/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="rsp-page">
      <header className="rsp-page-header">
        <div>
          <p className="rsp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Repair Service Tracker</h1>
          <p>
            A simple repair tracking system where customers submit repair
            requests, staff update service progress, and users track repairs
            using a ticket code.
          </p>
        </div>

        <Link className="rsp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="rsp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "rsp-page-tab active" : "rsp-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="rsp-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/repair-service-tracker/instructions" />
            }
          />
          <Route path="instructions" element={<RepairInstructions />} />
          <Route path="submit" element={<SubmitRepairRequest />} />
          <Route path="staff" element={<RepairStaffPanel />} />
          <Route path="track" element={<TrackRepair />} />
          <Route path="history" element={<RepairHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default RepairServicePage;