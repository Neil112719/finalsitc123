import { useEffect, useMemo, useState } from "react";
import { onValue, ref, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/repairService.css";

function RepairStaffPanel() {
  const [repairs, setRepairs] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState("");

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
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        repair.ticketCode?.toLowerCase().includes(searchValue) ||
        repair.customerName?.toLowerCase().includes(searchValue) ||
        repair.contactNumber?.toLowerCase().includes(searchValue) ||
        repair.itemName?.toLowerCase().includes(searchValue) ||
        repair.technicianName?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || repair.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [repairs, searchText, statusFilter]);

  const summary = useMemo(() => {
    return {
      pending: repairs.filter((item) => item.status === "Pending").length,
      diagnosed: repairs.filter((item) => item.status === "Diagnosed").length,
      inRepair: repairs.filter((item) => item.status === "In Repair").length,
      completed: repairs.filter((item) => item.status === "Completed").length,
    };
  }, [repairs]);

  const handleStatusUpdate = async (repair, newStatus) => {
    const technicianName = window.prompt(
      "Enter technician name:",
      repair.technicianName || ""
    );

    if (technicianName === null) return;

    const staffRemarks = window.prompt(
      "Enter staff remarks:",
      repair.staffRemarks || ""
    );

    if (staffRemarks === null) return;

    const estimatedCostInput = window.prompt(
      "Enter estimated cost:",
      repair.estimatedCost || "0"
    );

    if (estimatedCostInput === null) return;

    const finalCostInput = window.prompt(
      "Enter final cost:",
      repair.finalCost || "0"
    );

    if (finalCostInput === null) return;

    const now = new Date().toISOString();
    const repairRef = ref(db, `repairServiceTracker/repairs/${repair.id}`);

    await update(repairRef, {
      status: newStatus,
      technicianName: technicianName.trim(),
      staffRemarks: staffRemarks.trim(),
      estimatedCost: Number(estimatedCostInput || 0),
      finalCost: Number(finalCostInput || 0),
      updatedAt: now,
      completedAt: newStatus === "Completed" ? now : repair.completedAt || "",
    });

    setMessage(`${repair.ticketCode} updated to ${newStatus}.`);
  };

  return (
    <div className="rs-app">
      <div className="rs-section-heading">
        <div>
          <h2>Repair Staff Panel</h2>
          <p>Review repair tickets and update service progress.</p>
        </div>

        <div className="rs-count-card">
          <span>{filteredRepairs.length}</span>
          <small>Tickets Shown</small>
        </div>
      </div>

      <section className="rs-summary-grid">
        <div className="rs-summary-card">
          <span>{summary.pending}</span>
          <small>Pending</small>
        </div>

        <div className="rs-summary-card">
          <span>{summary.diagnosed}</span>
          <small>Diagnosed</small>
        </div>

        <div className="rs-summary-card">
          <span>{summary.inRepair}</span>
          <small>In Repair</small>
        </div>

        <div className="rs-summary-card">
          <span>{summary.completed}</span>
          <small>Completed</small>
        </div>
      </section>

      <section className="rs-controls rs-staff-controls">
        <input
          type="text"
          placeholder="Search ticket, customer, contact, item, or technician..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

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

      {message && <p className="rs-form-message">{message}</p>}

      <section className="rs-repair-list">
        {filteredRepairs.length === 0 ? (
          <div className="rs-empty-state">
            <h3>No repair tickets found</h3>
            <p>Try changing your search keyword or filter.</p>
          </div>
        ) : (
          filteredRepairs.map((repair) => (
            <article key={repair.id} className="rs-repair-card">
              <div className="rs-repair-top">
                <div>
                  <span className="rs-ticket-code">{repair.ticketCode}</span>
                  <h3>{repair.itemName}</h3>
                  <p>
                    {repair.itemType} • {repair.serviceType} •{" "}
                    {repair.priority} Priority
                  </p>
                </div>

                <span
                  className={`rs-status ${String(repair.status)
                    .replaceAll(" ", "-")
                    .toLowerCase()}`}
                >
                  {repair.status}
                </span>
              </div>

              <div className="rs-message-box">
                <strong>Issue:</strong>
                <p>{repair.issueDescription}</p>
              </div>

              <div className="rs-info-grid">
                <p>
                  <strong>Customer:</strong> {repair.customerName}
                </p>
                <p>
                  <strong>Contact:</strong> {repair.contactNumber}
                </p>
                <p>
                  <strong>Technician:</strong>{" "}
                  {repair.technicianName || "Unassigned"}
                </p>
                <p>
                  <strong>Estimated Cost:</strong> ₱
                  {Number(repair.estimatedCost || 0).toFixed(2)}
                </p>
                <p>
                  <strong>Final Cost:</strong> ₱
                  {Number(repair.finalCost || 0).toFixed(2)}
                </p>
                <p>
                  <strong>Remarks:</strong> {repair.staffRemarks || "-"}
                </p>
              </div>

              <div className="rs-action-row">
                {[
                  "Diagnosed",
                  "Waiting for Parts",
                  "In Repair",
                  "Ready for Pickup",
                  "Completed",
                  "Cancelled",
                ].map((status) => (
                  <button
                    key={status}
                    className="rs-btn rs-btn-status"
                    type="button"
                    onClick={() => handleStatusUpdate(repair, status)}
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

export default RepairStaffPanel;