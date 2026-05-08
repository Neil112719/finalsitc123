import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/suggestionBox.css";

function SuggestionHistory() {
  const [suggestions, setSuggestions] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const suggestionsRef = ref(db, "anonymousSuggestionBox/suggestions");

    const unsubscribe = onValue(suggestionsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setSuggestions([]);
        return;
      }

      const suggestionList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      suggestionList.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setSuggestions(suggestionList);
    });

    return () => unsubscribe();
  }, []);

  const filteredSuggestions = useMemo(() => {
    return suggestions.filter((suggestion) => {
      return statusFilter === "All" || suggestion.status === statusFilter;
    });
  }, [suggestions, statusFilter]);

  const handleDelete = async (suggestionId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this suggestion record?"
    );

    if (!confirmDelete) return;

    const suggestionRef = ref(
      db,
      `anonymousSuggestionBox/suggestions/${suggestionId}`
    );

    await remove(suggestionRef);
  };

  return (
    <div className="sb-app">
      <div className="sb-section-heading">
        <div>
          <h2>Suggestion History</h2>
          <p>View all anonymous suggestion records.</p>
        </div>
      </div>

      <section className="sb-controls sb-history-controls">
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="New">New</option>
          <option value="Reviewed">Reviewed</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </section>

      <div className="sb-table-wrap">
        <table className="sb-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Category</th>
              <th>Title</th>
              <th>Suggestion</th>
              <th>Urgency</th>
              <th>Status</th>
              <th>Staff Response</th>
              <th>Submitted</th>
              <th>Updated</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredSuggestions.length === 0 ? (
              <tr>
                <td colSpan="10">No suggestion records found.</td>
              </tr>
            ) : (
              filteredSuggestions.map((suggestion) => (
                <tr key={suggestion.id}>
                  <td>{suggestion.suggestionCode}</td>
                  <td>{suggestion.category}</td>
                  <td>{suggestion.title}</td>
                  <td>{suggestion.message}</td>
                  <td>{suggestion.urgency}</td>
                  <td>
                    <span
                      className={`sb-status ${String(suggestion.status)
                        .replace(" ", "-")
                        .toLowerCase()}`}
                    >
                      {suggestion.status}
                    </span>
                  </td>
                  <td>{suggestion.staffResponse || "-"}</td>
                  <td>{new Date(suggestion.createdAt).toLocaleString()}</td>
                  <td>
                    {suggestion.updatedAt
                      ? new Date(suggestion.updatedAt).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    <button
                      className="sb-btn sb-btn-danger"
                      type="button"
                      onClick={() => handleDelete(suggestion.id)}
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

export default SuggestionHistory;