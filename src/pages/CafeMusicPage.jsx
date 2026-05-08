import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import SubmitSongRequest from "../projects/cafemusic/SubmitSongRequest";
import MusicQueue from "../projects/cafemusic/MusicQueue";
import MusicStaffPanel from "../projects/cafemusic/MusicStaffPanel";
import MusicHistory from "../projects/cafemusic/MusicHistory";
import MusicInstructions from "../projects/cafemusic/MusicInstructions";
import "./styles/cafeMusicPage.css";

function CafeMusicPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/cafe-music-request-app/instructions",
    },
    {
      label: "Request Song",
      path: "/projects/cafe-music-request-app/request",
    },
    {
      label: "Queue",
      path: "/projects/cafe-music-request-app/queue",
    },
    {
      label: "Staff Panel",
      path: "/projects/cafe-music-request-app/staff",
    },
    {
      label: "History",
      path: "/projects/cafe-music-request-app/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="cmp-page">
      <header className="cmp-page-header">
        <div>
          <p className="cmp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Cafe Music Request App</h1>
          <p>
            A simple cafe song request system where customers request music,
            staff manage the queue, and played songs are saved in history.
          </p>
        </div>

        <Link className="cmp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="cmp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "cmp-page-tab active" : "cmp-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="cmp-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/cafe-music-request-app/instructions" />
            }
          />
          <Route path="instructions" element={<MusicInstructions />} />
          <Route path="request" element={<SubmitSongRequest />} />
          <Route path="queue" element={<MusicQueue />} />
          <Route path="staff" element={<MusicStaffPanel />} />
          <Route path="history" element={<MusicHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default CafeMusicPage;