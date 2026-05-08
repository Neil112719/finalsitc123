import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import PollCreator from "../projects/votingpoll/PollCreator";
import PollVoting from "../projects/votingpoll/PollVoting";
import PollResults from "../projects/votingpoll/PollResults";
import VotingPollInstructions from "../projects/votingpoll/VotingPollInstructions";
import "./styles/votingPollPage.css";

function VotingPollPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/voting-poll-system/instructions",
    },
    {
      label: "Create Poll",
      path: "/projects/voting-poll-system/create",
    },
    {
      label: "Vote",
      path: "/projects/voting-poll-system/vote",
    },
    {
      label: "Results",
      path: "/projects/voting-poll-system/results",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="vpp-page">
      <header className="vpp-page-header">
        <div>
          <p className="vpp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Voting and Poll System</h1>
          <p>
            A simple voting app where users can create polls, vote on choices,
            and view real-time poll results.
          </p>
        </div>

        <Link className="vpp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="vpp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={isActive(link.path) ? "vpp-page-tab active" : "vpp-page-tab"}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="vpp-page-content">
        <Routes>
          <Route
            index
            element={<Navigate to="/projects/voting-poll-system/instructions" />}
          />
          <Route path="instructions" element={<VotingPollInstructions />} />
          <Route path="create" element={<PollCreator />} />
          <Route path="vote" element={<PollVoting />} />
          <Route path="results" element={<PollResults />} />
        </Routes>
      </section>
    </main>
  );
}

export default VotingPollPage;