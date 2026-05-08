import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import AuctionManager from "../projects/auctionbidding/AuctionManager";
import AuctionBoard from "../projects/auctionbidding/AuctionBoard";
import AuctionStaffPanel from "../projects/auctionbidding/AuctionStaffPanel";
import AuctionHistory from "../projects/auctionbidding/AuctionHistory";
import AuctionInstructions from "../projects/auctionbidding/AuctionInstructions";
import "./styles/auctionBiddingPage.css";

function AuctionBiddingPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/mini-auction-bidding-app/instructions",
    },
    {
      label: "Create Auction",
      path: "/projects/mini-auction-bidding-app/manage",
    },
    {
      label: "Auction Board",
      path: "/projects/mini-auction-bidding-app/board",
    },
    {
      label: "Staff Panel",
      path: "/projects/mini-auction-bidding-app/staff",
    },
    {
      label: "History",
      path: "/projects/mini-auction-bidding-app/history",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="abp-page">
      <header className="abp-page-header">
        <div>
          <p className="abp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Mini Auction and Bidding App</h1>
          <p>
            A simple auction system where sellers create auction items, users
            place bids, and staff manage auction results using Firebase Realtime
            Database.
          </p>
        </div>

        <Link className="abp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="abp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "abp-page-tab active" : "abp-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="abp-page-content">
        <Routes>
          <Route
            index
            element={
              <Navigate to="/projects/mini-auction-bidding-app/instructions" />
            }
          />
          <Route path="instructions" element={<AuctionInstructions />} />
          <Route path="manage" element={<AuctionManager />} />
          <Route path="board" element={<AuctionBoard />} />
          <Route path="staff" element={<AuctionStaffPanel />} />
          <Route path="history" element={<AuctionHistory />} />
        </Routes>
      </section>
    </main>
  );
}

export default AuctionBiddingPage;