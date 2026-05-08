import { useEffect, useMemo, useState } from "react";
import { onValue, ref, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/roomBorrowing.css";

function RoomBorrowStaff() {
  const [requests, setRequests] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const requestsRef = ref(db, "roomBorrowingSystem/requests");

    const unsubscribe = onValue(requestsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setRequests([]);
        return;
      }

      const requestList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      requestList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setRequests(requestList);
    });

    return () => unsubscribe();
  }, []);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        request.requestCode?.toLowerCase().includes(searchValue) ||
        request.roomName?.toLowerCase().includes(searchValue) ||
        request.borrowerName?.toLowerCase().includes(searchValue) ||
        request.organization?.toLowerCase().includes(searchValue) ||
        request.purpose?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, searchText, statusFilter]);

  const summary = useMemo(() => {
    return {
      pending: requests.filter((request) => request.status === "Pending").length,
      approved: requests.filter((request) => request.status === "Approved")
        .length,
      ongoing: requests.filter((request) => request.status === "Ongoing").length,
      completed: requests.filter((request) => request.status === "Completed")
        .length,
    };
  }, [requests]);

  const handleStatusUpdate = async (requestItem, newStatus) => {
    const remarks = window.prompt(
      "Enter staff remarks:",
      requestItem.staffRemarks || ""
    );

    if (remarks === null) return;

    const requestRef = ref(db, `roomBorrowingSystem/requests/${requestItem.id}`);
    const now = new Date().toISOString();

    await update(requestRef, {
      status: newStatus,
      staffRemarks: remarks,
      updatedAt: now,
      completedAt:
        newStatus === "Completed" || newStatus === "Cancelled"
          ? now
          : requestItem.completedAt || "",
    });

    setMessage(`${requestItem.requestCode} updated to ${newStatus}.`);
  };

  return (
    <div className="rb-app">
      <div className="rb-section-heading">
        <div>
          <h2>Staff Request Management</h2>
          <p>Review, approve, reject, and update room borrowing requests.</p>
        </div>

        <div className="rb-count-card">
          <span>{filteredRequests.length}</span>
          <small>Requests Shown</small>
        </div>
      </div>

      <section className="rb-summary-grid">
        <div className="rb-summary-card">
          <span>{summary.pending}</span>
          <small>Pending</small>
        </div>

        <div className="rb-summary-card">
          <span>{summary.approved}</span>
          <small>Approved</small>
        </div>

        <div className="rb-summary-card">
          <span>{summary.ongoing}</span>
          <small>Ongoing</small>
        </div>

        <div className="rb-summary-card">
          <span>{summary.completed}</span>
          <small>Completed</small>
        </div>
      </section>

      <section className="rb-controls rb-staff-controls">
        <input
          type="text"
          placeholder="Search code, room, borrower, organization, or purpose..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
          <option value="Ongoing">Ongoing</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </section>

      {message && <p className="rb-form-message">{message}</p>}

      <section className="rb-request-list">
        {filteredRequests.length === 0 ? (
          <div className="rb-empty-state">
            <h3>No room requests found</h3>
            <p>Try changing your search keyword or filter.</p>
          </div>
        ) : (
          filteredRequests.map((request) => (
            <article key={request.id} className="rb-request-card">
              <div className="rb-request-top">
                <div>
                  <span className="rb-request-code">
                    {request.requestCode}
                  </span>
                  <h3>{request.roomName}</h3>
                  <p>
                    {request.building} • {request.roomType}
                  </p>
                </div>

                <span
                  className={`rb-status ${String(request.status)
                    .replace(" ", "-")
                    .toLowerCase()}`}
                >
                  {request.status}
                </span>
              </div>

              <div className="rb-info-grid">
                <p>
                  <strong>Borrower:</strong> {request.borrowerName}
                </p>
                <p>
                  <strong>Contact:</strong> {request.contactNumber}
                </p>
                <p>
                  <strong>Organization:</strong> {request.organization || "-"}
                </p>
                <p>
                  <strong>Date:</strong> {request.borrowDate}
                </p>
                <p>
                  <strong>Time:</strong> {request.startTime} - {request.endTime}
                </p>
                <p>
                  <strong>Purpose:</strong> {request.purpose}
                </p>
                <p>
                  <strong>Remarks:</strong> {request.staffRemarks || "-"}
                </p>
              </div>

              <div className="rb-action-row">
                {[
                  "Approved",
                  "Rejected",
                  "Ongoing",
                  "Completed",
                  "Cancelled",
                ].map((status) => (
                  <button
                    key={status}
                    className="rb-btn rb-btn-status"
                    type="button"
                    onClick={() => handleStatusUpdate(request, status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default RoomBorrowStaff;