import { useEffect, useMemo, useState } from "react";
import { onValue, ref, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/helpDesk.css";

function HelpDeskStaff() {
  const [tickets, setTickets] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const ticketsRef = ref(db, "helpDeskTickets");

    const unsubscribe = onValue(ticketsRef, (snapshot) => {
      console.log("Firebase snapshot exists:", snapshot.exists());
      console.log("Firebase raw data:", snapshot.val());

      const data = snapshot.val();

      if (!data) {
        setTickets([]);
        return;
      }

      const ticketList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      ticketList.sort((a, b) => {
        return new Date(b.createdAt) - new Date(a.createdAt);
      });

      console.log("Converted ticket list:", ticketList);

      setTickets(ticketList);
    });

    return () => unsubscribe();
  }, []);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        ticket.ticketCode?.toLowerCase().includes(searchValue) ||
        ticket.requesterName?.toLowerCase().includes(searchValue) ||
        ticket.subject?.toLowerCase().includes(searchValue) ||
        ticket.category?.toLowerCase().includes(searchValue) ||
        ticket.department?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || ticket.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || ticket.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tickets, searchText, statusFilter, priorityFilter]);

  const summary = useMemo(() => {
    return {
      open: tickets.filter((ticket) => ticket.status === "Open").length,
      inProgress: tickets.filter((ticket) => ticket.status === "In Progress")
        .length,
      resolved: tickets.filter((ticket) => ticket.status === "Resolved").length,
      urgent: tickets.filter((ticket) => ticket.priority === "Urgent").length,
    };
  }, [tickets]);

  const handleStatusUpdate = async (ticket, newStatus) => {
    try {
      const ticketRef = ref(db, `helpDeskTickets/${ticket.id}`);

      const now = new Date().toISOString();

      await update(ticketRef, {
        status: newStatus,
        updatedAt: now,
        resolvedAt:
          newStatus === "Resolved" || newStatus === "Closed"
            ? now
            : ticket.resolvedAt || "",
      });

      setMessage(`Ticket ${ticket.ticketCode} updated to ${newStatus}.`);
    } catch (error) {
      console.error(error);
      setMessage("Failed to update ticket status.");
    }
  };

  const handleStaffFieldUpdate = async (ticketId, fieldName, value) => {
    try {
      const ticketRef = ref(db, `helpDeskTickets/${ticketId}`);

      await update(ticketRef, {
        [fieldName]: value,
        updatedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error(error);
      setMessage("Failed to update ticket details.");
    }
  };

  return (
    <div className="hd-app">
      <div className="hd-section-heading">
        <div>
          <h2>Staff Ticket Management</h2>
          <p>View, filter, assign, and update help desk tickets.</p>
        </div>

        <div className="hd-count-card">
          <span>{filteredTickets.length}</span>
          <small>Tickets shown</small>
        </div>
      </div>

      <section className="hd-summary-grid">
        <div className="hd-summary-card">
          <span>{summary.open}</span>
          <small>Open</small>
        </div>

        <div className="hd-summary-card">
          <span>{summary.inProgress}</span>
          <small>In Progress</small>
        </div>

        <div className="hd-summary-card">
          <span>{summary.resolved}</span>
          <small>Resolved</small>
        </div>

        <div className="hd-summary-card">
          <span>{summary.urgent}</span>
          <small>Urgent</small>
        </div>
      </section>

      <section className="hd-controls">
        <input
          type="text"
          placeholder="Search ticket code, requester, subject, category, or department..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Closed">Closed</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(event) => setPriorityFilter(event.target.value)}
        >
          <option value="All">All Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Urgent">Urgent</option>
        </select>
      </section>

      {message && <p className="hd-form-message">{message}</p>}

      {filteredTickets.length === 0 ? (
        <div className="hd-empty-state">
          <h3>No tickets found</h3>
          <p>
            Try changing the search keyword or filters. Also check the browser
            console to see if Firebase returned any ticket data.
          </p>
        </div>
      ) : (
        <section className="hd-ticket-list">
          {filteredTickets.map((ticket) => (
            <article key={ticket.id} className="hd-ticket-card">
              <div className="hd-ticket-top">
                <div>
                  <span className="hd-ticket-code">
                    {ticket.ticketCode || "No Ticket Code"}
                  </span>

                  <h3>{ticket.subject || "No Subject"}</h3>

                  <p>{ticket.description || "No description provided."}</p>
                </div>

                <div className="hd-badge-stack">
                  <span
                    className={`hd-status ${String(ticket.status || "Open")
                      .replace(" ", "-")
                      .toLowerCase()}`}
                  >
                    {ticket.status || "Open"}
                  </span>

                  <span
                    className={`hd-priority ${String(
                      ticket.priority || "Medium"
                    ).toLowerCase()}`}
                  >
                    {ticket.priority || "Medium"}
                  </span>
                </div>
              </div>

              <div className="hd-info-grid">
                <p>
                  <strong>Requester:</strong> {ticket.requesterName || "-"}
                </p>

                <p>
                  <strong>Contact:</strong> {ticket.requesterContact || "-"}
                </p>

                <p>
                  <strong>Department:</strong> {ticket.department || "-"}
                </p>

                <p>
                  <strong>Category:</strong> {ticket.category || "-"}
                </p>

                <p>
                  <strong>Location:</strong> {ticket.location || "-"}
                </p>

                <p>
                  <strong>Created:</strong>{" "}
                  {ticket.createdAt
                    ? new Date(ticket.createdAt).toLocaleString()
                    : "-"}
                </p>
              </div>

              <div className="hd-staff-fields">
                <label>
                  Assigned To
                  <input
                    type="text"
                    value={ticket.assignedTo || ""}
                    placeholder="Staff name"
                    onChange={(event) =>
                      handleStaffFieldUpdate(
                        ticket.id,
                        "assignedTo",
                        event.target.value
                      )
                    }
                  />
                </label>

                <label>
                  Staff Notes
                  <textarea
                    rows="3"
                    value={ticket.staffNotes || ""}
                    placeholder="Resolution notes or updates..."
                    onChange={(event) =>
                      handleStaffFieldUpdate(
                        ticket.id,
                        "staffNotes",
                        event.target.value
                      )
                    }
                  />
                </label>
              </div>

              <div className="hd-action-row">
                <button
                  className="hd-btn hd-btn-progress"
                  type="button"
                  onClick={() => handleStatusUpdate(ticket, "In Progress")}
                >
                  In Progress
                </button>

                <button
                  className="hd-btn hd-btn-success"
                  type="button"
                  onClick={() => handleStatusUpdate(ticket, "Resolved")}
                >
                  Resolved
                </button>

                <button
                  className="hd-btn hd-btn-warning"
                  type="button"
                  onClick={() => handleStatusUpdate(ticket, "Cancelled")}
                >
                  Cancelled
                </button>

                <button
                  className="hd-btn hd-btn-secondary"
                  type="button"
                  onClick={() => handleStatusUpdate(ticket, "Closed")}
                >
                  Closed
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

export default HelpDeskStaff;