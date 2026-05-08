import { useEffect, useMemo, useState } from "react";
import { onValue, ref, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/cafeMusic.css";

function MusicStaffPanel() {
  const [requests, setRequests] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState("");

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

      requestList.sort((a, b) => Number(a.queueNumber) - Number(b.queueNumber));
      setRequests(requestList);
    });

    return () => unsubscribe();
  }, []);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        request.requestCode?.toLowerCase().includes(searchValue) ||
        request.songTitle?.toLowerCase().includes(searchValue) ||
        request.artistName?.toLowerCase().includes(searchValue) ||
        request.customerName?.toLowerCase().includes(searchValue) ||
        request.genre?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, searchText, statusFilter]);

  const summary = useMemo(() => {
    return {
      pending: requests.filter((item) => item.status === "Pending").length,
      nowPlaying: requests.filter((item) => item.status === "Now Playing")
        .length,
      played: requests.filter((item) => item.status === "Played").length,
      skipped: requests.filter((item) => item.status === "Skipped").length,
    };
  }, [requests]);

  const handleStatusUpdate = async (request, newStatus) => {
    const staffRemarks = window.prompt(
      "Enter staff remarks:",
      request.staffRemarks || ""
    );

    if (staffRemarks === null) return;

    const now = new Date().toISOString();
    const requestRef = ref(db, `cafeMusicRequestApp/requests/${request.id}`);

    await update(requestRef, {
      status: newStatus,
      staffRemarks: staffRemarks.trim(),
      updatedAt: now,
      playedAt: newStatus === "Played" ? now : request.playedAt || "",
    });

    setMessage(`${request.requestCode} updated to ${newStatus}.`);
  };

  return (
    <div className="cm-app">
      <div className="cm-section-heading">
        <div>
          <h2>Music Staff Panel</h2>
          <p>Manage song requests and update request status.</p>
        </div>

        <div className="cm-count-card">
          <span>{filteredRequests.length}</span>
          <small>Requests Shown</small>
        </div>
      </div>

      <section className="cm-summary-grid">
        <div className="cm-summary-card">
          <span>{summary.pending}</span>
          <small>Pending</small>
        </div>

        <div className="cm-summary-card">
          <span>{summary.nowPlaying}</span>
          <small>Now Playing</small>
        </div>

        <div className="cm-summary-card">
          <span>{summary.played}</span>
          <small>Played</small>
        </div>

        <div className="cm-summary-card">
          <span>{summary.skipped}</span>
          <small>Skipped</small>
        </div>
      </section>

      <section className="cm-controls cm-staff-controls">
        <input
          type="text"
          placeholder="Search code, song, artist, customer, or genre..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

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

      {message && <p className="cm-form-message">{message}</p>}

      <section className="cm-request-list">
        {filteredRequests.length === 0 ? (
          <div className="cm-empty-state">
            <h3>No song requests found</h3>
            <p>Try changing your search keyword or filter.</p>
          </div>
        ) : (
          filteredRequests.map((request) => (
            <article key={request.id} className="cm-request-card">
              <div className="cm-request-top">
                <div>
                  <span className="cm-request-code">
                    {request.requestCode}
                  </span>
                  <h3>{request.songTitle}</h3>
                  <p>
                    {request.artistName || "Unknown Artist"} • {request.genre}
                  </p>
                </div>

                <span
                  className={`cm-status ${String(request.status)
                    .replaceAll(" ", "-")
                    .toLowerCase()}`}
                >
                  {request.status}
                </span>
              </div>

              <div className="cm-info-grid">
                <p>
                  <strong>Customer:</strong> {request.customerName}
                </p>
                <p>
                  <strong>Table:</strong> {request.tableNumber || "-"}
                </p>
                <p>
                  <strong>Dedication:</strong> {request.dedication || "-"}
                </p>
                <p>
                  <strong>Remarks:</strong> {request.staffRemarks || "-"}
                </p>
                <p>
                  <strong>Requested:</strong>{" "}
                  {new Date(request.createdAt).toLocaleString()}
                </p>
                <p>
                  <strong>Updated:</strong>{" "}
                  {request.updatedAt
                    ? new Date(request.updatedAt).toLocaleString()
                    : "-"}
                </p>
              </div>

              <div className="cm-action-row">
                {["Now Playing", "Played", "Skipped", "Rejected"].map(
                  (status) => (
                    <button
                      key={status}
                      className="cm-btn cm-btn-status"
                      type="button"
                      onClick={() => handleStatusUpdate(request, status)}
                    >
                      {status}
                    </button>
                  )
                )}
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default MusicStaffPanel;