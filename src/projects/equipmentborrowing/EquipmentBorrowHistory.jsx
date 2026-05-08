import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/equipmentBorrowing.css";

function EquipmentBorrowHistory() {
  const [requests, setRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const requestsRef = ref(db, "equipmentBorrowingApp/requests");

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
      "Are you sure you want to delete this equipment borrowing record?"
    );

    if (!confirmDelete) return;

    const requestRef = ref(db, `equipmentBorrowingApp/requests/${requestId}`);
    await remove(requestRef);
  };

  return (
    <div className="eb-app">
      <div className="eb-section-heading">
        <div>
          <h2>Equipment Borrowing History</h2>
          <p>View all equipment borrowing request records.</p>
        </div>
      </div>

      <section className="eb-controls eb-history-controls">
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
          <option value="Released">Released</option>
          <option value="Returned">Returned</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </section>

      <div className="eb-table-wrap">
        <table className="eb-table">
          <thead>
            <tr>
              <th>Request Code</th>
              <th>Equipment</th>
              <th>Borrower</th>
              <th>Quantity</th>
              <th>Borrow Date</th>
              <th>Return Date</th>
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
                <td colSpan="11">No equipment borrowing records found.</td>
              </tr>
            ) : (
              filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td>{request.requestCode}</td>
                  <td>
                    <strong>{request.equipmentName}</strong>
                    <br />
                    <small>{request.category}</small>
                  </td>
                  <td>
                    {request.borrowerName}
                    <br />
                    <small>{request.contactNumber}</small>
                  </td>
                  <td>{request.quantity}</td>
                  <td>{request.borrowDate}</td>
                  <td>{request.returnDate}</td>
                  <td>{request.purpose}</td>
                  <td>
                    <span
                      className={`eb-status ${String(request.status)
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
                      className="eb-btn eb-btn-danger"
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

export default EquipmentBorrowHistory;