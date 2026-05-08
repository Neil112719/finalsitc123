import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import SubmitSuggestion from "../projects/suggestionbox/SubmitSuggestion";
import SuggestionStaffPanel from "../projects/suggestionbox/SuggestionStaffPanel";
import SuggestionHistory from "../projects/suggestionbox/SuggestionHistory";
import SuggestionInstructions from "../projects/suggestionbox/SuggestionInstructions";
import "./styles/suggestionBoxPage.css";

function SuggestionBoxPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/anonymous-suggestion-box/instructions",
    },
    {
      label: "Submit Suggestion",
      path: "/projects/anonymous-suggestion-box/submit",
    },
    {
      label: "Staff Panel",
      path: "/projects/anonymous-suggestion-box/staff",
    },
    {
      label: "History",
      path: "/projects/anonymous-suggestion-box/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="sbp-page">
      <header className="sbp-page-header">
        <div>
          <p className="sbp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Anonymous Suggestion Box</h1>
          <p>
            A simple anonymous suggestion system where users can submit feedback
            without names, and staff can review, update, and manage suggestions.
          </p>
        </div>

        <Link className="sbp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="sbp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "sbp-page-tab active" : "sbp-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="sbp-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/anonymous-suggestion-box/instructions" />
            }
          />
          <Route path="instructions" element={<SuggestionInstructions />} />
          <Route path="submit" element={<SubmitSuggestion />} />
          <Route path="staff" element={<SuggestionStaffPanel />} />
          <Route path="history" element={<SuggestionHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default SuggestionBoxPage;