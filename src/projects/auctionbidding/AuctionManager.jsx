import { useEffect, useMemo, useState } from "react";
import { onValue, push, ref, remove, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/auctionBidding.css";

const initialForm = {
  itemName: "",
  category: "General",
  description: "",
  startingPrice: "",
  bidIncrement: "",
  sellerName: "",
  endDate: "",
  imageUrl: "",
};

function generateAuctionCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `AUC-${randomNumber}`;
}

function AuctionManager() {
  const [auctions, setAuctions] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");
  const [auctionCode, setAuctionCode] = useState("");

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

      return (
        auction.auctionCode?.toLowerCase().includes(searchValue) ||
        auction.itemName?.toLowerCase().includes(searchValue) ||
        auction.category?.toLowerCase().includes(searchValue) ||
        auction.sellerName?.toLowerCase().includes(searchValue) ||
        auction.status?.toLowerCase().includes(searchValue)
      );
    });
  }, [auctions, searchText]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !formData.itemName.trim() ||
      !formData.description.trim() ||
      !formData.startingPrice ||
      Number(formData.startingPrice) <= 0 ||
      !formData.bidIncrement ||
      Number(formData.bidIncrement) <= 0 ||
      !formData.sellerName.trim() ||
      !formData.endDate
    ) {
      setMessage("Please complete all required fields with valid values.");
      return;
    }

    try {
      const newAuctionCode = generateAuctionCode();
      const auctionsRef = ref(db, "miniAuctionBiddingApp/auctions");
      const newAuctionRef = push(auctionsRef);

      await set(newAuctionRef, {
        auctionCode: newAuctionCode,
        itemName: formData.itemName.trim(),
        category: formData.category,
        description: formData.description.trim(),
        startingPrice: Number(formData.startingPrice),
        currentBid: Number(formData.startingPrice),
        bidIncrement: Number(formData.bidIncrement),
        sellerName: formData.sellerName.trim(),
        endDate: formData.endDate,
        imageUrl: formData.imageUrl.trim(),
        highestBidderName: "",
        highestBidderContact: "",
        totalBids: 0,
        status: "Active",
        staffRemarks: "",
        createdAt: new Date().toISOString(),
        updatedAt: "",
        closedAt: "",
      });

      setFormData(initialForm);
      setAuctionCode(newAuctionCode);
      setMessage("Auction item created successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to create auction item.");
    }
  };

  const handleDelete = async (auctionId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this auction item?"
    );

    if (!confirmDelete) return;

    const auctionRef = ref(db, `miniAuctionBiddingApp/auctions/${auctionId}`);
    await remove(auctionRef);
  };

  return (
    <div className="ab-app">
      <div className="ab-section-heading">
        <div>
          <h2>Create Auction Item</h2>
          <p>Add items that users can bid on.</p>
        </div>

        <div className="ab-count-card">
          <span>{auctions.length}</span>
          <small>Total Auctions</small>
        </div>
      </div>

      <form className="ab-form" onSubmit={handleSubmit}>
        <div className="ab-form-grid">
          <label>
            Item Name *
            <input
              type="text"
              name="itemName"
              placeholder="Example: Wireless Keyboard"
              value={formData.itemName}
              onChange={handleChange}
            />
          </label>

          <label>
            Category
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="General">General</option>
              <option value="Electronics">Electronics</option>
              <option value="Books">Books</option>
              <option value="Clothing">Clothing</option>
              <option value="Collectibles">Collectibles</option>
              <option value="School Items">School Items</option>
              <option value="Others">Others</option>
            </select>
          </label>

          <label>
            Starting Price *
            <input
              type="number"
              name="startingPrice"
              min="1"
              placeholder="Example: 100"
              value={formData.startingPrice}
              onChange={handleChange}
            />
          </label>

          <label>
            Minimum Bid Increment *
            <input
              type="number"
              name="bidIncrement"
              min="1"
              placeholder="Example: 10"
              value={formData.bidIncrement}
              onChange={handleChange}
            />
          </label>

          <label>
            Seller Name *
            <input
              type="text"
              name="sellerName"
              placeholder="Example: Juan Dela Cruz"
              value={formData.sellerName}
              onChange={handleChange}
            />
          </label>

          <label>
            Auction End Date *
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
            />
          </label>

          <label className="ab-full">
            Image URL
            <input
              type="text"
              name="imageUrl"
              placeholder="Optional image link"
              value={formData.imageUrl}
              onChange={handleChange}
            />
          </label>

          <label className="ab-full">
            Description *
            <textarea
              name="description"
              rows="4"
              placeholder="Describe the item condition, details, and included accessories..."
              value={formData.description}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="ab-form-message">{message}</p>}

        {auctionCode && (
          <div className="ab-receipt">
            <span>Auction Code</span>
            <strong>{auctionCode}</strong>
          </div>
        )}

        <button className="ab-submit-btn" type="submit">
          Create Auction
        </button>
      </form>

      <section className="ab-controls">
        <input
          type="text"
          placeholder="Search auction code, item, category, seller, or status..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </section>

      <section className="ab-auction-list">
        {filteredAuctions.length === 0 ? (
          <div className="ab-empty-state">
            <h3>No auction items found</h3>
            <p>Create an auction first or change your search keyword.</p>
          </div>
        ) : (
          filteredAuctions.map((auction) => (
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
                  <strong>Starting Price:</strong> ₱
                  {Number(auction.startingPrice).toFixed(2)}
                </p>
                <p>
                  <strong>Current Bid:</strong> ₱
                  {Number(auction.currentBid).toFixed(2)}
                </p>
                <p>
                  <strong>Total Bids:</strong> {auction.totalBids || 0}
                </p>
                <p>
                  <strong>Highest Bidder:</strong>{" "}
                  {auction.highestBidderName || "-"}
                </p>
                <p>
                  <strong>End Date:</strong> {auction.endDate}
                </p>
                <p>
                  <strong>Description:</strong> {auction.description}
                </p>
              </div>

              <button
                className="ab-btn ab-btn-danger"
                type="button"
                onClick={() => handleDelete(auction.id)}
              >
                Delete
              </button>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default AuctionManager;