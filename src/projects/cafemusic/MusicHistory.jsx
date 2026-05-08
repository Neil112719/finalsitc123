import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/cafeMusic.css";

function MusicHistory() {
  const [requests, setRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const requestsRef = ref(db, "cafeMusicRequestApp/requests");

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
      "Are you sure you want to delete this song request record?"
    );

    if (!confirmDelete) return;

    const requestRef = ref(db, `cafeMusicRequestApp/requests/${requestId}`);
    await remove(requestRef);
  };

  return (
    <div className="cm-app">
      <div className="cm-section-heading">
        <div>
          <h2>Music Request History</h2>
          <p>View all cafe song request records.</p>
        </div>
      </div>

      <section className="cm-controls cm-history-controls">
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Now Playing">Now Playing</option>
          <option value="Played">Played</option>
          <option value="Skipped">Skipped</option>
          <option value="Rejected">Rejected</option>
        </select>
      </section>

      <div className="cm-table-wrap">
        <table className="cm-table">
          <thead>
            <tr>
              <th>Request Code</th>
              <th>Song</th>
              <th>Artist</th>
              <th>Genre</th>
              <th>Customer</th>
              <th>Table</th>
              <th>Status</th>
              <th>Dedication</th>
              <th>Remarks</th>
              <th>Requested</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.length === 0 ? (
              <tr>
                <td colSpan="11">No music request records found.</td>
              </tr>
            ) : (
              filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td>{request.requestCode}</td>
                  <td>{request.songTitle}</td>
                  <td>{request.artistName || "-"}</td>
                  <td>{request.genre}</td>
                  <td>{request.customerName}</td>
                  <td>{request.tableNumber || "-"}</td>
                  <td>
                    <span
                      className={`cm-status ${String(request.status)
                        .replaceAll(" ", "-")
                        .toLowerCase()}`}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td>{request.dedication || "-"}</td>
                  <td>{request.staffRemarks || "-"}</td>
                  <td>{new Date(request.createdAt).toLocaleString()}</td>
                  <td>
                    <button
                      className="cm-btn cm-btn-danger"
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

export default MusicHistory;