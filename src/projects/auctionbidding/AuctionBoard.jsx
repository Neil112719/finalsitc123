import { useEffect, useMemo, useState } from "react";
import { get, onValue, push, ref, set, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/auctionBidding.css";

function AuctionBoard() {
  const [auctions, setAuctions] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [bidForms, setBidForms] = useState({});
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

  const categories = useMemo(() => {
    const categorySet = new Set(auctions.map((auction) => auction.category));
    return ["All", ...Array.from(categorySet)];
  }, [auctions]);

  const activeAuctions = useMemo(() => {
    return auctions.filter((auction) => auction.status === "Active");
  }, [auctions]);

  const filteredAuctions = useMemo(() => {
    return activeAuctions.filter((auction) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        auction.auctionCode?.toLowerCase().includes(searchValue) ||
        auction.itemName?.toLowerCase().includes(searchValue) ||
        auction.category?.toLowerCase().includes(searchValue) ||
        auction.sellerName?.toLowerCase().includes(searchValue);

      const matchesCategory =
        categoryFilter === "All" || auction.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [activeAuctions, searchText, categoryFilter]);

  const handleBidFormChange = (auctionId, field, value) => {
    setBidForms((previous) => ({
      ...previous,
      [auctionId]: {
        ...previous[auctionId],
        [field]: value,
      },
    }));
  };

  const handlePlaceBid = async (auction) => {
    const currentForm = bidForms[auction.id] || {};
    const bidderName = currentForm.bidderName || "";
    const bidderContact = currentForm.bidderContact || "";
    const bidAmount = Number(currentForm.bidAmount || 0);

    const minimumBid =
      Number(auction.currentBid || auction.startingPrice) +
      Number(auction.bidIncrement || 1);

    if (!bidderName.trim() || !bidderContact.trim() || !bidAmount) {
      setMessage("Please enter bidder name, contact number, and bid amount.");
      return;
    }

    if (bidAmount < minimumBid) {
      setMessage(`Bid must be at least ₱${minimumBid.toFixed(2)}.`);
      return;
    }

    try {
      const auctionRef = ref(db, `miniAuctionBiddingApp/auctions/${auction.id}`);
      const auctionSnapshot = await get(auctionRef);
      const latestAuction = auctionSnapshot.val();

      if (!latestAuction || latestAuction.status !== "Active") {
        setMessage("This auction is no longer active.");
        return;
      }

      const latestMinimumBid =
        Number(latestAuction.currentBid || latestAuction.startingPrice) +
        Number(latestAuction.bidIncrement || 1);

      if (bidAmount < latestMinimumBid) {
        setMessage(`Someone already placed a higher bid. Minimum bid is now ₱${latestMinimumBid.toFixed(2)}.`);
        return;
      }

      const bidsRef = ref(db, `miniAuctionBiddingApp/bids/${auction.id}`);
      const newBidRef = push(bidsRef);

      await set(newBidRef, {
        auctionId: auction.id,
        auctionCode: auction.auctionCode,
        itemName: auction.itemName,
        bidderName: bidderName.trim(),
        bidderContact: bidderContact.trim(),
        bidAmount,
        createdAt: new Date().toISOString(),
      });

      await update(auctionRef, {
        currentBid: bidAmount,
        highestBidderName: bidderName.trim(),
        highestBidderContact: bidderContact.trim(),
        totalBids: Number(latestAuction.totalBids || 0) + 1,
        updatedAt: new Date().toISOString(),
      });

      setBidForms((previous) => ({
        ...previous,
        [auction.id]: {
          bidderName: "",
          bidderContact: "",
          bidAmount: "",
        },
      }));

      setMessage(`Bid placed successfully for ${auction.itemName}.`);
    } catch (error) {
      console.error(error);
      setMessage("Failed to place bid.");
    }
  };

  return (
    <div className="ab-app">
      <div className="ab-section-heading">
        <div>
          <h2>Auction Board</h2>
          <p>View active auction items and place bids.</p>
        </div>

        <div className="ab-count-card">
          <span>{filteredAuctions.length}</span>
          <small>Active Items</small>
        </div>
      </div>

      <section className="ab-controls ab-board-controls">
        <input
          type="text"
          placeholder="Search auction code, item, category, or seller..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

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

      {message && <p className="ab-form-message">{message}</p>}

      <section className="ab-auction-list">
        {filteredAuctions.length === 0 ? (
          <div className="ab-empty-state">
            <h3>No active auctions found</h3>
            <p>Create active auctions first or change your filters.</p>
          </div>
        ) : (
          filteredAuctions.map((auction) => {
            const minimumBid =
              Number(auction.currentBid || auction.startingPrice) +
              Number(auction.bidIncrement || 1);

            return (
              <article key={auction.id} className="ab-auction-card">
                {auction.imageUrl && (
                  <img
                    className="ab-auction-image"
                    src={auction.imageUrl}
                    alt={auction.itemName}
                  />
                )}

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

                  <span className="ab-status active">Active</span>
                </div>

                <p className="ab-description">{auction.description}</p>

                <div className="ab-info-grid">
                  <p>
                    <strong>Current Bid:</strong> ₱
                    {Number(auction.currentBid).toFixed(2)}
                  </p>
                  <p>
                    <strong>Minimum Next Bid:</strong> ₱
                    {minimumBid.toFixed(2)}
                  </p>
                  <p>
                    <strong>Highest Bidder:</strong>{" "}
                    {auction.highestBidderName || "No bids yet"}
                  </p>
                  <p>
                    <strong>Total Bids:</strong> {auction.totalBids || 0}
                  </p>
                  <p>
                    <strong>End Date:</strong> {auction.endDate}
                  </p>
                  <p>
                    <strong>Increment:</strong> ₱
                    {Number(auction.bidIncrement).toFixed(2)}
                  </p>
                </div>

                <div className="ab-bid-form">
                  <input
                    type="text"
                    placeholder="Bidder name"
                    value={bidForms[auction.id]?.bidderName || ""}
                    onChange={(event) =>
                      handleBidFormChange(
                        auction.id,
                        "bidderName",
                        event.target.value
                      )
                    }
                  />

                  <input
                    type="text"
                    placeholder="Contact number"
                    value={bidForms[auction.id]?.bidderContact || ""}
                    onChange={(event) =>
                      handleBidFormChange(
                        auction.id,
                        "bidderContact",
                        event.target.value
                      )
                    }
                  />

                  <input
                    type="number"
                    min={minimumBid}
                    placeholder={`Minimum ₱${minimumBid}`}
                    value={bidForms[auction.id]?.bidAmount || ""}
                    onChange={(event) =>
                      handleBidFormChange(
                        auction.id,
                        "bidAmount",
                        event.target.value
                      )
                    }
                  />

                  <button
                    className="ab-submit-btn"
                    type="button"
                    onClick={() => handlePlaceBid(auction)}
                  >
                    Place Bid
                  </button>
                </div>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}

export default AuctionBoard;