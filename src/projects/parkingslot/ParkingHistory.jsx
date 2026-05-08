import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/parkingSlot.css";

function ParkingHistory() {
  const [logs, setLogs] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const logsRef = ref(db, "parkingSlotMonitor/logs");

    const unsubscribe = onValue(logsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setLogs([]);
        return;
      }

      const logList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      logList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setLogs(logList);
    });

    return () => unsubscribe();
  }, []);

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      return statusFilter === "All" || log.status === statusFilter;
    });
  }, [logs, statusFilter]);

  const handleDelete = async (logId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this parking history record?"
    );

    if (!confirmDelete) return;

    const logRef = ref(db, `parkingSlotMonitor/logs/${logId}`);
    await remove(logRef);
  };

  return (
    <div className="ps-app">
      <div className="ps-section-heading">
        <div>
          <h2>Parking History</h2>
          <p>View recorded parking slot status updates.</p>
        </div>
      </div>

      <section className="ps-controls ps-history-controls">
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
          <option value="Reserved">Reserved</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </section>

      <div className="ps-table-wrap">
        <table className="ps-table">
          <thead>
            <tr>
              <th>Slot</th>
              <th>Area</th>
              <th>Vehicle Type</th>
              <th>Status</th>
              <th>Plate Number</th>
              <th>Driver</th>
              <th>Date Updated</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredLogs.length === 0 ? (
              <tr>
                <td colSpan="8">No parking history records found.</td>
              </tr>
            ) : (
              filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td>{log.slotNumber}</td>
                  <td>{log.area}</td>
                  <td>{log.vehicleType}</td>
                  <td>
                    <span
                      className={`ps-status ${String(log.status)
                        .replace(" ", "-")
                        .toLowerCase()}`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td>{log.plateNumber || "-"}</td>
                  <td>{log.driverName || "-"}</td>
                  <td>{new Date(log.createdAt).toLocaleString()}</td>
                  <td>
                    <button
                      className="ps-btn ps-btn-danger"
                      type="button"
                      onClick={() => handleDelete(log.id)}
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

export default ParkingHistory;