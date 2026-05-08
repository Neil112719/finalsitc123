import { useEffect, useMemo, useState } from "react";
import { get, onValue, ref, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/equipmentBorrowing.css";

function EquipmentBorrowStaff() {
  const [requests, setRequests] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState("");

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
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        request.requestCode?.toLowerCase().includes(searchValue) ||
        request.equipmentName?.toLowerCase().includes(searchValue) ||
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
      released: requests.filter((request) => request.status === "Released")
        .length,
      returned: requests.filter((request) => request.status === "Returned")
        .length,
    };
  }, [requests]);

  const updateEquipmentQuantity = async (requestItem, mode) => {
    const equipmentRef = ref(
      db,
      `equipmentBorrowingApp/equipment/${requestItem.equipmentId}`
    );

    const snapshot = await get(equipmentRef);
    const equipmentData = snapshot.val();

    if (!equipmentData) return false;

    const currentAvailable = Number(equipmentData.availableQuantity || 0);
    const requestQuantity = Number(requestItem.quantity || 0);

    let newAvailable = currentAvailable;

    if (mode === "release") {
      if (currentAvailable < requestQuantity) {
        setMessage("Not enough available quantity to release this request.");
        return false;
      }

      newAvailable = currentAvailable - requestQuantity;
    }

    if (mode === "return") {
      newAvailable = Math.min(
        currentAvailable + requestQuantity,
        Number(equipmentData.totalQuantity || 0)
      );
    }

    await update(equipmentRef, {
      availableQuantity: newAvailable,
      status: newAvailable > 0 ? "Available" : "Unavailable",
      updatedAt: new Date().toISOString(),
    });

    return true;
  };

  const handleStatusUpdate = async (requestItem, newStatus) => {
    const remarks = window.prompt(
      "Enter staff remarks:",
      requestItem.staffRemarks || ""
    );

    if (remarks === null) return;

    const now = new Date().toISOString();

    if (newStatus === "Released" && requestItem.status !== "Released") {
      const success = await updateEquipmentQuantity(requestItem, "release");
      if (!success) return;
    }

    if (newStatus === "Returned" && requestItem.status !== "Returned") {
      const success = await updateEquipmentQuantity(requestItem, "return");
      if (!success) return;
    }

    const requestRef = ref(
      db,
      `equipmentBorrowingApp/requests/${requestItem.id}`
    );

    await update(requestRef, {
      status: newStatus,
      staffRemarks: remarks,
      updatedAt: now,
      returnedAt: newStatus === "Returned" ? now : requestItem.returnedAt || "",
    });

    setMessage(`${requestItem.requestCode} updated to ${newStatus}.`);
  };

  return (
    <div className="eb-app">
      <div className="eb-section-heading">
        <div>
          <h2>Staff Request Management</h2>
          <p>Review, approve, release, return, or cancel borrowing requests.</p>
        </div>

        <div className="eb-count-card">
          <span>{filteredRequests.length}</span>
          <small>Requests Shown</small>
        </div>
      </div>

      <section className="eb-summary-grid">
        <div className="eb-summary-card">
          <span>{summary.pending}</span>
          <small>Pending</small>
        </div>

        <div className="eb-summary-card">
          <span>{summary.approved}</span>
          <small>Approved</small>
        </div>

        <div className="eb-summary-card">
          <span>{summary.released}</span>
          <small>Released</small>
        </div>

        <div className="eb-summary-card">
          <span>{summary.returned}</span>
          <small>Returned</small>
        </div>
      </section>

      <section className="eb-controls eb-staff-controls">
        <input
          type="text"
          placeholder="Search code, equipment, borrower, organization, or purpose..."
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
          <option value="Released">Released</option>
          <option value="Returned">Returned</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </section>

      {message && <p className="eb-form-message">{message}</p>}

      <section className="eb-request-list">
        {filteredRequests.length === 0 ? (
          <div className="eb-empty-state">
            <h3>No equipment requests found</h3>
            <p>Try changing your search keyword or filter.</p>
          </div>
        ) : (
          filteredRequests.map((request) => (
            <article key={request.id} className="eb-request-card">
              <div className="eb-request-top">
                <div>
                  <span className="eb-request-code">
                    {request.requestCode}
                  </span>
                  <h3>{request.equipmentName}</h3>
                  <p>
                    {request.category} • Quantity: {request.quantity}
                  </p>
                </div>

                <span
                  className={`eb-status ${String(request.status)
                    .replace(" ", "-")
                    .toLowerCase()}`}
                >
                  {request.status}
                </span>
              </div>

              <div className="eb-info-grid">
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
                  <strong>Borrow Date:</strong> {request.borrowDate}
                </p>
                <p>
                  <strong>Return Date:</strong> {request.returnDate}
                </p>
                <p>
                  <strong>Purpose:</strong> {request.purpose}
                </p>
                <p>
                  <strong>Remarks:</strong> {request.staffRemarks || "-"}
                </p>
              </div>

              <div className="eb-action-row">
                {[
                  "Approved",
                  "Rejected",
                  "Released",
                  "Returned",
                  "Cancelled",
                ].map((status) => (
                  <button
                    key={status}
                    className="eb-btn eb-btn-status"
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

export default EquipmentBorrowStaff;