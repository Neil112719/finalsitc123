import { useEffect, useMemo, useState } from "react";
import { get, onValue, ref, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/votingPoll.css";

function PollVoting() {
  const [polls, setPolls] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [message, setMessage] = useState("");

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

  const categories = useMemo(() => {
    const uniqueCategories = new Set(
      polls.map((poll) => poll.category || "General")
    );

    return ["All", ...Array.from(uniqueCategories)];
  }, [polls]);

  const filteredPolls = useMemo(() => {
    return polls.filter((poll) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        poll.question?.toLowerCase().includes(searchValue) ||
        poll.category?.toLowerCase().includes(searchValue);

      const matchesCategory =
        categoryFilter === "All" || poll.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [polls, searchText, categoryFilter]);

  const handleVote = async (pollId, optionId) => {
    try {
      const optionRef = ref(
        db,
        `votingPollSystem/polls/${pollId}/options/${optionId}`
      );

      const snapshot = await get(optionRef);

      if (!snapshot.exists()) {
        setMessage("Option not found.");
        return;
      }

      const option = snapshot.val();
      const currentVotes = option.votes || 0;

      await update(optionRef, {
        votes: currentVotes + 1,
      });

      setMessage("Vote submitted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit vote.");
    }
  };

  const handleClosePoll = async (pollId) => {
    const confirmClose = window.confirm("Are you sure you want to close this poll?");

    if (!confirmClose) return;

    const pollRef = ref(db, `votingPollSystem/polls/${pollId}`);

    await update(pollRef, {
      status: "Closed",
      closedAt: Date.now(),
    });
  };

  const handleReopenPoll = async (pollId) => {
    const pollRef = ref(db, `votingPollSystem/polls/${pollId}`);

    await update(pollRef, {
      status: "Open",
      closedAt: null,
    });
  };

  return (
    <div className="vp-app">
      <div className="vp-section-heading">
        <div>
          <h2>Vote on Polls</h2>
          <p>Select an option from any open poll.</p>
        </div>

        <div className="vp-count-card">
          <span>{filteredPolls.length}</span>
          <small>Polls shown</small>
        </div>
      </div>

      <section className="vp-controls">
        <input
          type="text"
          placeholder="Search poll question or category..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </section>

      {message && <p className="vp-form-message">{message}</p>}

      {filteredPolls.length === 0 ? (
        <div className="vp-empty-state">
          <h3>No polls found</h3>
          <p>Create a poll first or change your search keyword.</p>
        </div>
      ) : (
        <section className="vp-card-grid">
          {filteredPolls.map((poll) => {
            const options = poll.options ? Object.entries(poll.options) : [];

            return (
              <article key={poll.id} className="vp-card">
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

                <div className="vp-option-list">
                  {options.map(([optionId, option]) => (
                    <button
                      key={optionId}
                      className="vp-option-btn"
                      disabled={poll.status !== "Open"}
                      onClick={() => handleVote(poll.id, optionId)}
                    >
                      {option.text}
                    </button>
                  ))}
                </div>

                <div className="vp-card-footer">
                  <small>
                    Created: {new Date(poll.createdAt).toLocaleString()}
                  </small>

                  {poll.status === "Open" ? (
                    <button
                      className="vp-btn vp-btn-danger"
                      onClick={() => handleClosePoll(poll.id)}
                    >
                      Close Poll
                    </button>
                  ) : (
                    <button
                      className="vp-btn vp-btn-secondary"
                      onClick={() => handleReopenPoll(poll.id)}
                    >
                      Reopen
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}

export default PollVoting;