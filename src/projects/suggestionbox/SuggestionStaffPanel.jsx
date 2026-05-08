import { useEffect, useMemo, useState } from "react";
import { onValue, ref, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/suggestionBox.css";

function SuggestionStaffPanel() {
  const [suggestions, setSuggestions] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [message, setMessage] = useState("");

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

  const categories = useMemo(() => {
    const categorySet = new Set(
      suggestions.map((suggestion) => suggestion.category)
    );

    return ["All", ...Array.from(categorySet)];
  }, [suggestions]);

  const filteredSuggestions = useMemo(() => {
    return suggestions.filter((suggestion) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        suggestion.suggestionCode?.toLowerCase().includes(searchValue) ||
        suggestion.title?.toLowerCase().includes(searchValue) ||
        suggestion.message?.toLowerCase().includes(searchValue) ||
        suggestion.category?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || suggestion.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || suggestion.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [suggestions, searchText, statusFilter, categoryFilter]);

  const summary = useMemo(() => {
    return {
      newCount: suggestions.filter((item) => item.status === "New").length,
      reviewed: suggestions.filter((item) => item.status === "Reviewed").length,
      inProgress: suggestions.filter((item) => item.status === "In Progress")
        .length,
      resolved: suggestions.filter((item) => item.status === "Resolved").length,
    };
  }, [suggestions]);

  const handleStatusUpdate = async (suggestion, newStatus) => {
    const staffResponse = window.prompt(
      "Enter staff response:",
      suggestion.staffResponse || ""
    );

    if (staffResponse === null) return;

    const now = new Date().toISOString();
    const suggestionRef = ref(
      db,
      `anonymousSuggestionBox/suggestions/${suggestion.id}`
    );

    await update(suggestionRef, {
      status: newStatus,
      staffResponse: staffResponse.trim(),
      updatedAt: now,
      resolvedAt: newStatus === "Resolved" ? now : suggestion.resolvedAt || "",
    });

    setMessage(`${suggestion.suggestionCode} updated to ${newStatus}.`);
  };

  return (
    <div className="sb-app">
      <div className="sb-section-heading">
        <div>
          <h2>Staff Suggestion Panel</h2>
          <p>Review anonymous suggestions and update their progress.</p>
        </div>

        <div className="sb-count-card">
          <span>{filteredSuggestions.length}</span>
          <small>Suggestions Shown</small>
        </div>
      </div>

      <section className="sb-summary-grid">
        <div className="sb-summary-card">
          <span>{summary.newCount}</span>
          <small>New</small>
        </div>

        <div className="sb-summary-card">
          <span>{summary.reviewed}</span>
          <small>Reviewed</small>
        </div>

        <div className="sb-summary-card">
          <span>{summary.inProgress}</span>
          <small>In Progress</small>
        </div>

        <div className="sb-summary-card">
          <span>{summary.resolved}</span>
          <small>Resolved</small>
        </div>
      </section>

      <section className="sb-controls sb-staff-controls">
        <input
          type="text"
          placeholder="Search code, title, message, or category..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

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

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>
      </section>

      {message && <p className="sb-form-message">{message}</p>}

      <section className="sb-suggestion-list">
        {filteredSuggestions.length === 0 ? (
          <div className="sb-empty-state">
            <h3>No suggestions found</h3>
            <p>Try changing your search keyword or filters.</p>
          </div>
        ) : (
          filteredSuggestions.map((suggestion) => (
            <article key={suggestion.id} className="sb-suggestion-card">
              <div className="sb-suggestion-top">
                <div>
                  <span className="sb-suggestion-code">
                    {suggestion.suggestionCode}
                  </span>
                  <h3>{suggestion.title}</h3>
                  <p>
                    {suggestion.category} • {suggestion.urgency} Priority
                  </p>
                </div>

                <span
                  className={`sb-status ${String(suggestion.status)
                    .replace(" ", "-")
                    .toLowerCase()}`}
                >
                  {suggestion.status}
                </span>
              </div>

              <div className="sb-message-box">
                <strong>Suggestion:</strong>
                <p>{suggestion.message}</p>
              </div>

              <div className="sb-info-grid">
                <p>
                  <strong>Submitted:</strong>{" "}
                  {new Date(suggestion.createdAt).toLocaleString()}
                </p>
                <p>
                  <strong>Last Updated:</strong>{" "}
                  {suggestion.updatedAt
                    ? new Date(suggestion.updatedAt).toLocaleString()
                    : "-"}
                </p>
                <p>
                  <strong>Staff Response:</strong>{" "}
                  {suggestion.staffResponse || "-"}
                </p>
              </div>

              <div className="sb-action-row">
                {["Reviewed", "In Progress", "Resolved", "Rejected"].map(
                  (status) => (
                    <button
                      key={status}
                      className="sb-btn sb-btn-status"
                      type="button"
                      onClick={() => handleStatusUpdate(suggestion, status)}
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

export default SuggestionStaffPanel;