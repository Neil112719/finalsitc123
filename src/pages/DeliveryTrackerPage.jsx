import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import CreateDelivery from "../projects/deliverytracker/CreateDelivery";
import RiderDeliveryPanel from "../projects/deliverytracker/RiderDeliveryPanel";
import TrackDelivery from "../projects/deliverytracker/TrackDelivery";
import DeliveryHistory from "../projects/deliverytracker/DeliveryHistory";
import DeliveryInstructions from "../projects/deliverytracker/DeliveryInstructions";
import "./styles/deliveryTrackerPage.css";

function DeliveryTrackerPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/simple-delivery-tracker/instructions",
    },
    {
      label: "Create Delivery",
      path: "/projects/simple-delivery-tracker/create",
    },
    {
      label: "Rider Panel",
      path: "/projects/simple-delivery-tracker/rider",
    },
    {
      label: "Track Delivery",
      path: "/projects/simple-delivery-tracker/track",
    },
    {
      label: "History",
      path: "/projects/simple-delivery-tracker/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="dtp-page">
      <header className="dtp-page-header">
        <div>
          <p className="dtp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Simple Delivery Tracker</h1>
          <p>
            A simple delivery tracking system where staff create delivery
            records, riders update status, and customers check delivery progress
            using a tracking code.
          </p>
        </div>

        <Link className="dtp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="dtp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "dtp-page-tab active" : "dtp-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="dtp-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/simple-delivery-tracker/instructions" />
            }
          />
          <Route path="instructions" element={<DeliveryInstructions />} />
          <Route path="create" element={<CreateDelivery />} />
          <Route path="rider" element={<RiderDeliveryPanel />} />
          <Route path="track" element={<TrackDelivery />} />
          <Route path="history" element={<DeliveryHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default DeliveryTrackerPage;