import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/helpDesk.css";

function HelpDeskHistory() {
  const [tickets, setTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  useEffect(() => {
    const ticketsRef = ref(db, "helpDeskTickets");

    const unsubscribe = onValue(ticketsRef, (snapshot) => {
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

      setTickets(ticketList);
    });

    return () => unsubscribe();
  }, []);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesStatus =
        statusFilter === "All" || ticket.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || ticket.priority === priorityFilter;

      return matchesStatus && matchesPriority;
    });
  }, [tickets, statusFilter, priorityFilter]);

  const handleDeleteTicket = async (ticketId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmDelete) return;

    const ticketRef = ref(db, `helpDeskTickets/${ticketId}`);
    await remove(ticketRef);
  };

  return (
    <div className="hd-app">
      <div className="hd-section-heading">
        <div>
          <h2>Ticket History</h2>
          <p>View all submitted help desk tickets and their current status.</p>
        </div>
      </div>

      <section className="hd-controls hd-history-controls">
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

      <div className="hd-table-wrap">
        <table className="hd-table">
          <thead>
            <tr>
              <th>Ticket Code</th>
              <th>Requester</th>
              <th>Subject</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Created</th>
              <th>Updated</th>
              <th>Resolved</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredTickets.length === 0 ? (
              <tr>
                <td colSpan="11">No ticket records found.</td>
              </tr>
            ) : (
              filteredTickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>{ticket.ticketCode}</td>
                  <td>{ticket.requesterName}</td>
                  <td>{ticket.subject}</td>
                  <td>{ticket.category}</td>
                  <td>
                    <span className={`hd-priority ${ticket.priority.toLowerCase()}`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`hd-status ${ticket.status.replace(" ", "-").toLowerCase()}`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td>{ticket.assignedTo || "-"}</td>
                  <td>{new Date(ticket.createdAt).toLocaleString()}</td>
                  <td>
                    {ticket.updatedAt
                      ? new Date(ticket.updatedAt).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    {ticket.resolvedAt
                      ? new Date(ticket.resolvedAt).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    <button
                      className="hd-btn hd-btn-danger"
                      onClick={() => handleDeleteTicket(ticket.id)}
                    >
                      Delete
                    </button>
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

export default HelpDeskHistory;