import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/repairService.css";

function RepairHistory() {
  const [repairs, setRepairs] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const repairsRef = ref(db, "repairServiceTracker/repairs");

    const unsubscribe = onValue(repairsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setRepairs([]);
        return;
      }

      const repairList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      repairList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setRepairs(repairList);
    });

    return () => unsubscribe();
  }, []);

  const filteredRepairs = useMemo(() => {
    return repairs.filter((repair) => {
      return statusFilter === "All" || repair.status === statusFilter;
    });
  }, [repairs, statusFilter]);

  const handleDelete = async (repairId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this repair record?"
    );

    if (!confirmDelete) return;

    const repairRef = ref(db, `repairServiceTracker/repairs/${repairId}`);
    await remove(repairRef);
  };

  return (
    <div className="rs-app">
      <div className="rs-section-heading">
        <div>
          <h2>Repair History</h2>
          <p>View all repair service records.</p>
        </div>
      </div>

      <section className="rs-controls rs-history-controls">
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Diagnosed">Diagnosed</option>
          <option value="Waiting for Parts">Waiting for Parts</option>
          <option value="In Repair">In Repair</option>
          <option value="Ready for Pickup">Ready for Pickup</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </section>

      <div className="rs-table-wrap">
        <table className="rs-table">
          <thead>
            <tr>
              <th>Ticket Code</th>
              <th>Customer</th>
              <th>Item</th>
              <th>Issue</th>
              <th>Technician</th>
              <th>Status</th>
              <th>Estimated</th>
              <th>Final</th>
              <th>Created</th>
              <th>Updated</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRepairs.length === 0 ? (
              <tr>
                <td colSpan="11">No repair records found.</td>
              </tr>
            ) : (
              filteredRepairs.map((repair) => (
                <tr key={repair.id}>
                  <td>{repair.ticketCode}</td>
                  <td>
                    <strong>{repair.customerName}</strong>
                    <br />
                    <small>{repair.contactNumber}</small>
                  </td>
                  <td>
                    <strong>{repair.itemName}</strong>
                    <br />
                    <small>{repair.itemType}</small>
                  </td>
                  <td>{repair.issueDescription}</td>
                  <td>{repair.technicianName || "Unassigned"}</td>
                  <td>
                    <span
                      className={`rs-status ${String(repair.status)
                        .replaceAll(" ", "-")
                        .toLowerCase()}`}
                    >
                      {repair.status}
                    </span>
                  </td>
                  <td>₱{Number(repair.estimatedCost || 0).toFixed(2)}</td>
                  <td>₱{Number(repair.finalCost || 0).toFixed(2)}</td>
                  <td>{new Date(repair.createdAt).toLocaleString()}</td>
                  <td>
                    {repair.updatedAt
                      ? new Date(repair.updatedAt).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    <button
                      className="rs-btn rs-btn-danger"
                      type="button"
                      onClick={() => handleDelete(repair.id)}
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

export default RepairHistory;