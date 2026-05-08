import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import EventCreator from "../projects/eventregistration/EventCreator";
import EventRegister from "../projects/eventregistration/EventRegister";
import EventRegistrations from "../projects/eventregistration/EventRegistrations";
import EventRegistrationInstructions from "../projects/eventregistration/EventRegistrationInstructions";
import "./styles/eventRegistrationPage.css";

function EventRegistrationPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/event-registration-app/instructions",
    },
    {
      label: "Create Event",
      path: "/projects/event-registration-app/create",
    },
    {
      label: "Register",
      path: "/projects/event-registration-app/register",
    },
    {
      label: "Registrations",
      path: "/projects/event-registration-app/registrations",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="erp-page">
      <header className="erp-page-header">
        <div>
          <p className="erp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Event Registration App</h1>
          <p>
            A simple event registration system where admins create events,
            participants register, and organizers track registrations in real
            time.
          </p>
        </div>

        <Link className="erp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="erp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "erp-page-tab active" : "erp-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="erp-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/event-registration-app/instructions" />
            }
          />
          <Route path="instructions" element={<EventRegistrationInstructions />} />
          <Route path="create" element={<EventCreator />} />
          <Route path="register" element={<EventRegister />} />
          <Route path="registrations" element={<EventRegistrations />} />
        </Routes>
      </section>
    </main>
  );
}

export default EventRegistrationPage;