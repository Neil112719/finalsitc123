import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import CustomerReservation from "../projects/reservation/CustomerReservation";
import AdminReservation from "../projects/reservation/AdminReservation";
import ReservationSchedule from "../projects/reservation/ReservationSchedule";
import ReservationHistory from "../projects/reservation/ReservationHistory";
import ReservationInstructions from "../projects/reservation/ReservationInstructions";
import "../projects/reservation/styles/reservation.css";

function ReservationPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/reservation-system/instructions",
    },
    {
      label: "Customer",
      path: "/projects/reservation-system/customer",
    },
    {
      label: "Admin",
      path: "/projects/reservation-system/admin",
    },
    {
      label: "Schedule",
      path: "/projects/reservation-system/schedule",
    },
    {
      label: "History",
      path: "/projects/reservation-system/history",
    },
  ];

  return (
    <main className="reservation-page">
      <header className="reservation-main-header">
        <div>
          <h1>Simple Reservation System</h1>
          <p>Firebase Realtime Reservation Management Demo</p>
        </div>

        <Link className="reservation-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="reservation-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              location.pathname === link.path
                ? "reservation-tab active"
                : "reservation-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="reservation-content">
        <Routes>
          <Route path="/" element={<Navigate to="instructions" replace />} />
          <Route path="instructions" element={<ReservationInstructions />} />
          <Route path="customer" element={<CustomerReservation />} />
          <Route path="admin" element={<AdminReservation />} />
          <Route path="schedule" element={<ReservationSchedule />} />
          <Route path="history" element={<ReservationHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default ReservationPage;