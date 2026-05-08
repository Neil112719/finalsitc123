import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/votingPoll.css";

function PollResults() {
  const [polls, setPolls] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const pollsRef = ref(db, "votingPollSystem/polls");

    const unsubscribe = onValue(pollsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setPolls([]);
        return;
      }

      const pollList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      pollList.sort((a, b) => b.createdAt - a.createdAt);
      setPolls(pollList);
    });

    return () => unsubscribe();
  }, []);

  const filteredPolls = useMemo(() => {
    return polls.filter((poll) => {
      return statusFilter === "All" || poll.status === statusFilter;
    });
  }, [polls, statusFilter]);

  const getTotalVotes = (options) => {
    if (!options) return 0;

    return Object.values(options).reduce((total, option) => {
      return total + (option.votes || 0);
    }, 0);
  };

  const handleDeletePoll = async (pollId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this poll?"
    );

    if (!confirmDelete) return;

    const pollRef = ref(db, `votingPollSystem/polls/${pollId}`);
    await remove(pollRef);
  };

  return (
    <div className="vp-app">
      <div className="vp-section-heading">
        <div>
          <h2>Poll Results</h2>
          <p>View live vote counts and percentages.</p>
        </div>
      </div>

      <section className="vp-controls vp-results-controls">
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Polls</option>
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
        </select>
      </section>

      {filteredPolls.length === 0 ? (
        <div className="vp-empty-state">
          <h3>No poll results found</h3>
          <p>Create a poll first or change your filter.</p>
        </div>
      ) : (
        <section className="vp-results-list">
          {filteredPolls.map((poll) => {
            const options = poll.options ? Object.entries(poll.options) : [];
            const totalVotes = getTotalVotes(poll.options);

            return (
              <article key={poll.id} className="vp-result-card">
                <div className="vp-card-header">
                  <span className="vp-category">{poll.category || "General"}</span>
                  <span
                    className={
                      poll.status === "Open"
                        ? "vp-status vp-status-open"
                        : "vp-status vp-status-closed"
                    }
                  >
                    {poll.status}
                  </span>
                </div>

                <h3>{poll.question}</h3>

                <p className="vp-total-votes">
                  Total Votes: <strong>{totalVotes}</strong>
                </p>

                <div className="vp-result-options">
                  {options.map(([optionId, option]) => {
                    const votes = option.votes || 0;
                    const percentage =
                      totalVotes === 0 ? 0 : Math.round((votes / totalVotes) * 100);

                    return (
                      <div key={optionId} className="vp-result-row">
                        <div className="vp-result-label">
                          <span>{option.text}</span>
                          <strong>
                            {votes} vote{votes !== 1 ? "s" : ""} • {percentage}%
                          </strong>
                        </div>

                        <div className="vp-result-bar">
                          <div style={{ width: `${percentage}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="vp-card-footer">
                  <small>
                    Created: {new Date(poll.createdAt).toLocaleString()}
                  </small>

                  <button
                    className="vp-btn vp-btn-danger"
                    onClick={() => handleDeletePoll(poll.id)}
                  >
                    Delete Poll
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}

export default PollResults;