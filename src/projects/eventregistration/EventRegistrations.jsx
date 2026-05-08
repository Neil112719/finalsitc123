import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/eventRegistration.css";

function EventRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const registrationsRef = ref(db, "eventRegistrationApp/registrations");

    const unsubscribe = onValue(registrationsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setRegistrations([]);
        return;
      }

      const registrationList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      registrationList.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setRegistrations(registrationList);
    });

    return () => unsubscribe();
  }, []);

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((registration) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        registration.registrationCode?.toLowerCase().includes(searchValue) ||
        registration.eventTitle?.toLowerCase().includes(searchValue) ||
        registration.participantName?.toLowerCase().includes(searchValue) ||
        registration.email?.toLowerCase().includes(searchValue) ||
        registration.contactNumber?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || registration.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [registrations, searchText, statusFilter]);

  const summary = useMemo(() => {
    return {
      total: registrations.length,
      registered: registrations.filter((item) => item.status === "Registered")
        .length,
      attended: registrations.filter((item) => item.status === "Attended")
        .length,
      cancelled: registrations.filter((item) => item.status === "Cancelled")
        .length,
    };
  }, [registrations]);

  const handleStatusUpdate = async (registration, newStatus) => {
    const registrationRef = ref(
      db,
      `eventRegistrationApp/registrations/${registration.id}`
    );

    await update(registrationRef, {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    });

    setMessage(
      `${registration.registrationCode} updated to ${newStatus}.`
    );
  };

  const handleDelete = async (registrationId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this registration?"
    );

    if (!confirmDelete) return;

    const registrationRef = ref(
      db,
      `eventRegistrationApp/registrations/${registrationId}`
    );

    await remove(registrationRef);
  };

  return (
    <div className="er-app">
      <div className="er-section-heading">
        <div>
          <h2>Registration Records</h2>
          <p>View participants and update their registration status.</p>
        </div>

        <div className="er-count-card">
          <span>{filteredRegistrations.length}</span>
          <small>Records shown</small>
        </div>
      </div>

      <section className="er-summary-grid">
        <div className="er-summary-card">
          <span>{summary.total}</span>
          <small>Total</small>
        </div>

        <div className="er-summary-card">
          <span>{summary.registered}</span>
          <small>Registered</small>
        </div>

        <div className="er-summary-card">
          <span>{summary.attended}</span>
          <small>Attended</small>
        </div>

        <div className="er-summary-card">
          <span>{summary.cancelled}</span>
          <small>Cancelled</small>
        </div>
      </section>

      <section className="er-controls er-registration-controls">
        <input
          type="text"
          placeholder="Search registration code, event, participant, email, or contact..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Registered">Registered</option>
          <option value="Attended">Attended</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </section>

      {message && <p className="er-form-message">{message}</p>}

      <div className="er-table-wrap">
        <table className="er-table">
          <thead>
            <tr>
              <th>Reg. Code</th>
              <th>Participant</th>
              <th>Event</th>
              <th>Date</th>
              <th>Contact</th>
              <th>Course/Dept</th>
              <th>Status</th>
              <th>Registered At</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRegistrations.length === 0 ? (
              <tr>
                <td colSpan="9">No registration records found.</td>
              </tr>
            ) : (
              filteredRegistrations.map((registration) => (
                <tr key={registration.id}>
                  <td>{registration.registrationCode}</td>
                  <td>
                    <strong>{registration.participantName}</strong>
                    <br />
                    <small>{registration.email}</small>
                  </td>
                  <td>{registration.eventTitle}</td>
                  <td>
                    {registration.eventDate}
                    <br />
                    <small>{registration.eventTime}</small>
                  </td>
                  <td>{registration.contactNumber}</td>
                  <td>{registration.courseOrDepartment || "-"}</td>
                  <td>
                    <span
                      className={`er-status ${String(registration.status)
                        .replace(" ", "-")
                        .toLowerCase()}`}
                    >
                      {registration.status}
                    </span>
                  </td>
                  <td>{new Date(registration.createdAt).toLocaleString()}</td>
                  <td>
                    <div className="er-table-actions">
                      <button
                        className="er-btn er-btn-open"
                        type="button"
                        onClick={() =>
                          handleStatusUpdate(registration, "Registered")
                        }
                      >
                        Registered
                      </button>

                      <button
                        className="er-btn er-btn-attended"
                        type="button"
                        onClick={() =>
                          handleStatusUpdate(registration, "Attended")
                        }
                      >
                        Attended
                      </button>

                      <button
                        className="er-btn er-btn-cancelled"
                        type="button"
                        onClick={() =>
                          handleStatusUpdate(registration, "Cancelled")
                        }
                      >
                        Cancelled
                      </button>

                      <button
                        className="er-btn er-btn-danger"
                        type="button"
                        onClick={() => handleDelete(registration.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EventRegistrations;