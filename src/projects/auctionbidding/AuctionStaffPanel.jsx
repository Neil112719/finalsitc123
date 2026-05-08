import { useEffect, useMemo, useState } from "react";
import { onValue, ref, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/auctionBidding.css";

function AuctionStaffPanel() {
  const [auctions, setAuctions] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const auctionsRef = ref(db, "miniAuctionBiddingApp/auctions");

    const unsubscribe = onValue(auctionsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setAuctions([]);
        return;
      }

      const auctionList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      auctionList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setAuctions(auctionList);
    });

    return () => unsubscribe();
  }, []);

  const filteredAuctions = useMemo(() => {
    return auctions.filter((auction) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        auction.auctionCode?.toLowerCase().includes(searchValue) ||
        auction.itemName?.toLowerCase().includes(searchValue) ||
        auction.category?.toLowerCase().includes(searchValue) ||
        auction.sellerName?.toLowerCase().includes(searchValue) ||
        auction.highestBidderName?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || auction.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [auctions, searchText, statusFilter]);

  const summary = useMemo(() => {
    return {
      active: auctions.filter((item) => item.status === "Active").length,
      closed: auctions.filter((item) => item.status === "Closed").length,
      awarded: auctions.filter((item) => item.status === "Awarded").length,
      cancelled: auctions.filter((item) => item.status === "Cancelled").length,
    };
  }, [auctions]);

  const handleStatusUpdate = async (auction, newStatus) => {
    const staffRemarks = window.prompt(
      "Enter staff remarks:",
      auction.staffRemarks || ""
    );

    if (staffRemarks === null) return;

    const now = new Date().toISOString();
    const auctionRef = ref(db, `miniAuctionBiddingApp/auctions/${auction.id}`);

    await update(auctionRef, {
      status: newStatus,
      staffRemarks: staffRemarks.trim(),
      updatedAt: now,
      closedAt:
        newStatus === "Closed" ||
        newStatus === "Awarded" ||
        newStatus === "Cancelled"
          ? now
          : auction.closedAt || "",
    });

    setMessage(`${auction.auctionCode} updated to ${newStatus}.`);
  };

  return (
    <div className="ab-app">
      <div className="ab-section-heading">
        <div>
          <h2>Staff Auction Panel</h2>
          <p>Manage auction status and final results.</p>
        </div>

        <div className="ab-count-card">
          <span>{filteredAuctions.length}</span>
          <small>Auctions Shown</small>
        </div>
      </div>

      <section className="ab-summary-grid">
        <div className="ab-summary-card">
          <span>{summary.active}</span>
          <small>Active</small>
        </div>

        <div className="ab-summary-card">
          <span>{summary.closed}</span>
          <small>Closed</small>
        </div>

        <div className="ab-summary-card">
          <span>{summary.awarded}</span>
          <small>Awarded</small>
        </div>

        <div className="ab-summary-card">
          <span>{summary.cancelled}</span>
          <small>Cancelled</small>
        </div>
      </section>

      <section className="ab-controls ab-staff-controls">
        <input
          type="text"
          placeholder="Search code, item, category, seller, or bidder..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Closed">Closed</option>
          <option value="Awarded">Awarded</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </section>

      {message && <p className="ab-form-message">{message}</p>}

      <section className="ab-auction-list">
        {filteredAuctions.length === 0 ? (
          <div className="ab-empty-state">
            <h3>No auctions found</h3>
            <p>Try changing your search keyword or filter.</p>
          </div>
        ) : (
          filteredAuctions.map((auction) => (
            <article key={auction.id} className="ab-auction-card">
              <div className="ab-auction-top">
                <div>
                  <span className="ab-auction-code">
                    {auction.auctionCode}
                  </span>
                  <h3>{auction.itemName}</h3>
                  <p>
                    {auction.category} • Seller: {auction.sellerName}
                  </p>
                </div>

                <span
                  className={`ab-status ${String(auction.status)
                    .replace(" ", "-")
                    .toLowerCase()}`}
                >
                  {auction.status}
                </span>
              </div>

              <div className="ab-info-grid">
                <p>
                  <strong>Current Bid:</strong> ₱
                  {Number(auction.currentBid).toFixed(2)}
                </p>
                <p>
                  <strong>Highest Bidder:</strong>{" "}
                  {auction.highestBidderName || "-"}
                </p>
                <p>
                  <strong>Bidder Contact:</strong>{" "}
                  {auction.highestBidderContact || "-"}
                </p>
                <p>
                  <strong>Total Bids:</strong> {auction.totalBids || 0}
                </p>
                <p>
                  <strong>End Date:</strong> {auction.endDate}
                </p>
                <p>
                  <strong>Remarks:</strong> {auction.staffRemarks || "-"}
                </p>
              </div>

              <div className="ab-action-row">
                {["Active", "Closed", "Awarded", "Cancelled"].map((status) => (
                  <button
                    key={status}
                    className="ab-btn ab-btn-status"
                    type="button"
                    onClick={() => handleStatusUpdate(auction, status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default AuctionStaffPanel;