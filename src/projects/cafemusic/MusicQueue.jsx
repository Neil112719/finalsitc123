import { useEffect, useMemo, useState } from "react";
import { onValue, ref } from "firebase/database";
import { db } from "../../firebase";
import "./styles/cafeMusic.css";

function MusicQueue() {
  const [requests, setRequests] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [genreFilter, setGenreFilter] = useState("All");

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

  const genres = useMemo(() => {
    const genreSet = new Set(requests.map((request) => request.genre));
    return ["All", ...Array.from(genreSet)];
  }, [requests]);

  const queueRequests = useMemo(() => {
    return requests.filter(
      (request) =>
        request.status === "Pending" || request.status === "Now Playing"
    );
  }, [requests]);

  const filteredRequests = useMemo(() => {
    return queueRequests.filter((request) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        request.requestCode?.toLowerCase().includes(searchValue) ||
        request.songTitle?.toLowerCase().includes(searchValue) ||
        request.artistName?.toLowerCase().includes(searchValue) ||
        request.customerName?.toLowerCase().includes(searchValue);

      const matchesGenre =
        genreFilter === "All" || request.genre === genreFilter;

      return matchesSearch && matchesGenre;
    });
  }, [queueRequests, searchText, genreFilter]);

  return (
    <div className="cm-app">
      <div className="cm-section-heading">
        <div>
          <h2>Music Request Queue</h2>
          <p>View pending and currently playing song requests.</p>
        </div>

        <div className="cm-count-card">
          <span>{filteredRequests.length}</span>
          <small>In Queue</small>
        </div>
      </div>

      <section className="cm-controls cm-queue-controls">
        <input
          type="text"
          placeholder="Search code, song, artist, or customer..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={genreFilter}
          onChange={(event) => setGenreFilter(event.target.value)}
        >
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre === "All" ? "All Genres" : genre}
            </option>
          ))}
        </select>
      </section>

      <section className="cm-request-list">
        {filteredRequests.length === 0 ? (
          <div className="cm-empty-state">
            <h3>No song requests in queue</h3>
            <p>Submit a song request first or change your filters.</p>
          </div>
        ) : (
          filteredRequests.map((request, index) => (
            <article key={request.id} className="cm-request-card">
              <div className="cm-request-top">
                <div>
                  <span className="cm-request-code">
                    #{index + 1} • {request.requestCode}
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
                  <strong>Requested By:</strong> {request.customerName}
                </p>
                <p>
                  <strong>Table:</strong> {request.tableNumber || "-"}
                </p>
                <p>
                  <strong>Dedication:</strong> {request.dedication || "-"}
                </p>
                <p>
                  <strong>Requested At:</strong>{" "}
                  {new Date(request.createdAt).toLocaleString()}
                </p>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default MusicQueue;