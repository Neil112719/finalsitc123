import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/roomBorrowing.css";

function RoomBorrowHistory() {
  const [requests, setRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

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
      return statusFilter === "All" || request.status === statusFilter;
    });
  }, [requests, statusFilter]);

  const handleDelete = async (requestId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this room borrowing record?"
    );

    if (!confirmDelete) return;

    const requestRef = ref(db, `roomBorrowingSystem/requests/${requestId}`);
    await remove(requestRef);
  };

  return (
    <div className="rb-app">
      <div className="rb-section-heading">
        <div>
          <h2>Room Borrowing History</h2>
          <p>View all room borrowing request records.</p>
        </div>
      </div>

      <section className="rb-controls rb-history-controls">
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

      <div className="rb-table-wrap">
        <table className="rb-table">
          <thead>
            <tr>
              <th>Request Code</th>
              <th>Room</th>
              <th>Borrower</th>
              <th>Date</th>
              <th>Time</th>
              <th>Purpose</th>
              <th>Status</th>
              <th>Remarks</th>
              <th>Submitted</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.length === 0 ? (
              <tr>
                <td colSpan="10">No room borrowing records found.</td>
              </tr>
            ) : (
              filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td>{request.requestCode}</td>
                  <td>
                    <strong>{request.roomName}</strong>
                    <br />
                    <small>
                      {request.building} • {request.roomType}
                    </small>
                  </td>
                  <td>
                    {request.borrowerName}
                    <br />
                    <small>{request.contactNumber}</small>
                  </td>
                  <td>{request.borrowDate}</td>
                  <td>
                    {request.startTime} - {request.endTime}
                  </td>
                  <td>{request.purpose}</td>
                  <td>
                    <span
                      className={`rb-status ${String(request.status)
                        .replace(" ", "-")
                        .toLowerCase()}`}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td>{request.staffRemarks || "-"}</td>
                  <td>{new Date(request.createdAt).toLocaleString()}</td>
                  <td>
                    <button
                      className="rb-btn rb-btn-danger"
                      type="button"
                      onClick={() => handleDelete(request.id)}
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

export default RoomBorrowHistory;