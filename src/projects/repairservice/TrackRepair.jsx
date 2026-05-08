import { useEffect, useMemo, useState } from "react";
import { onValue, ref } from "firebase/database";
import { db } from "../../firebase";
import "./styles/repairService.css";

function TrackRepair() {
  const [repairs, setRepairs] = useState([]);
  const [ticketInput, setTicketInput] = useState("");
  const [searchedCode, setSearchedCode] = useState("");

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

      setRepairs(repairList);
    });

    return () => unsubscribe();
  }, []);

  const trackedRepair = useMemo(() => {
    if (!searchedCode.trim()) return null;

    return repairs.find(
      (repair) => repair.ticketCode?.toLowerCase() === searchedCode.toLowerCase()
    );
  }, [repairs, searchedCode]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSearchedCode(ticketInput.trim());
  };

  return (
    <div className="rs-app">
      <div className="rs-section-heading">
        <div>
          <h2>Track Repair</h2>
          <p>Enter your repair ticket code to check service progress.</p>
        </div>
      </div>

      <form className="rs-track-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Example: REP-123456"
          value={ticketInput}
          onChange={(event) => setTicketInput(event.target.value)}
        />

        <button className="rs-submit-btn" type="submit">
          Track
        </button>
      </form>

      {searchedCode && !trackedRepair && (
        <div className="rs-empty-state">
          <h3>No repair ticket found</h3>
          <p>Please check your ticket code and try again.</p>
        </div>
      )}

      {trackedRepair && (
        <article className="rs-track-card">
          <span className="rs-ticket-code">{trackedRepair.ticketCode}</span>

          <h3>{trackedRepair.itemName}</h3>

          <span
            className={`rs-status ${String(trackedRepair.status)
              .replaceAll(" ", "-")
              .toLowerCase()}`}
          >
            {trackedRepair.status}
          </span>

          <div className="rs-progress">
            {[
              "Pending",
              "Diagnosed",
              "In Repair",
              "Ready for Pickup",
              "Completed",
            ].map((status) => (
              <div
                key={status}
                className={
                  trackedRepair.status === status
                    ? "rs-progress-step active"
                    : "rs-progress-step"
                }
              >
                {status}
              </div>
            ))}
          </div>

          <div className="rs-info-grid">
            <p>
              <strong>Customer:</strong> {trackedRepair.customerName}
            </p>
            <p>
              <strong>Contact:</strong> {trackedRepair.contactNumber}
            </p>
            <p>
              <strong>Item Type:</strong> {trackedRepair.itemType}
            </p>
            <p>
              <strong>Service Type:</strong> {trackedRepair.serviceType}
            </p>
            <p>
              <strong>Technician:</strong>{" "}
              {trackedRepair.technicianName || "Unassigned"}
            </p>
            <p>
              <strong>Estimated Cost:</strong> ₱
              {Number(trackedRepair.estimatedCost || 0).toFixed(2)}
            </p>
            <p>
              <strong>Final Cost:</strong> ₱
              {Number(trackedRepair.finalCost || 0).toFixed(2)}
            </p>
            <p>
              <strong>Remarks:</strong> {trackedRepair.staffRemarks || "-"}
            </p>
            <p>
              <strong>Last Updated:</strong>{" "}
              {trackedRepair.updatedAt
                ? new Date(trackedRepair.updatedAt).toLocaleString()
                : "No update yet"}
            </p>
          </div>
        </article>
      )}
    </div>
  );
}

export default TrackRepair;