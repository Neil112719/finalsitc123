import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/auctionBidding.css";

function AuctionHistory() {
  const [auctions, setAuctions] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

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
      return statusFilter === "All" || auction.status === statusFilter;
    });
  }, [auctions, statusFilter]);

  const handleDelete = async (auctionId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this auction history record?"
    );

    if (!confirmDelete) return;

    const auctionRef = ref(db, `miniAuctionBiddingApp/auctions/${auctionId}`);
    await remove(auctionRef);
  };

  return (
    <div className="ab-app">
      <div className="ab-section-heading">
        <div>
          <h2>Auction History</h2>
          <p>View all auction records and final results.</p>
        </div>
      </div>

      <section className="ab-controls ab-history-controls">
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

      <div className="ab-table-wrap">
        <table className="ab-table">
          <thead>
            <tr>
              <th>Auction Code</th>
              <th>Item</th>
              <th>Seller</th>
              <th>Starting Price</th>
              <th>Final Bid</th>
              <th>Highest Bidder</th>
              <th>Total Bids</th>
              <th>Status</th>
              <th>End Date</th>
              <th>Remarks</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredAuctions.length === 0 ? (
              <tr>
                <td colSpan="11">No auction records found.</td>
              </tr>
            ) : (
              filteredAuctions.map((auction) => (
                <tr key={auction.id}>
                  <td>{auction.auctionCode}</td>
                  <td>
                    <strong>{auction.itemName}</strong>
                    <br />
                    <small>{auction.category}</small>
                  </td>
                  <td>{auction.sellerName}</td>
                  <td>₱{Number(auction.startingPrice).toFixed(2)}</td>
                  <td>₱{Number(auction.currentBid).toFixed(2)}</td>
                  <td>
                    {auction.highestBidderName || "-"}
                    <br />
                    <small>{auction.highestBidderContact || ""}</small>
                  </td>
                  <td>{auction.totalBids || 0}</td>
                  <td>
                    <span
                      className={`ab-status ${String(auction.status)
                        .replace(" ", "-")
                        .toLowerCase()}`}
                    >
                      {auction.status}
                    </span>
                  </td>
                  <td>{auction.endDate}</td>
                  <td>{auction.staffRemarks || "-"}</td>
                  <td>
                    <button
                      className="ab-btn ab-btn-danger"
                      type="button"
                      onClick={() => handleDelete(auction.id)}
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

export default AuctionHistory;