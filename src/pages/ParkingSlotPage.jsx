import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import ParkingDashboard from "../projects/parkingslot/ParkingDashboard";
import ParkingManager from "../projects/parkingslot/ParkingManager";
import ParkingHistory from "../projects/parkingslot/ParkingHistory";
import ParkingInstructions from "../projects/parkingslot/ParkingInstructions";
import "./styles/parkingSlotPage.css";

function ParkingSlotPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/parking-slot-monitor/instructions",
    },
    {
      label: "Monitor",
      path: "/projects/parking-slot-monitor/monitor",
    },
    {
      label: "Manage Slots",
      path: "/projects/parking-slot-monitor/manage",
    },
    {
      label: "History",
      path: "/projects/parking-slot-monitor/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="psp-page">
      <header className="psp-page-header">
        <div>
          <p className="psp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Parking Slot Monitor</h1>
          <p>
            A simple parking monitoring system where staff manage parking slots
            and update slot availability in real time.
          </p>
        </div>

        <Link className="psp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="psp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "psp-page-tab active" : "psp-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="psp-page-content">
        <Routes>
          <Route
            index
            element={<Navigate to="/projects/parking-slot-monitor/instructions" />}
          />
          <Route path="instructions" element={<ParkingInstructions />} />
          <Route path="monitor" element={<ParkingDashboard />} />
          <Route path="manage" element={<ParkingManager />} />
          <Route path="history" element={<ParkingHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default ParkingSlotPage;