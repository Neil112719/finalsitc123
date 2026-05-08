import "./styles/auctionInstructions.css";

function AuctionInstructions() {
  return (
    <main className="abi-page">
      <header className="abi-header">
        <h1>Final Project: Firebase Mini Auction and Bidding App</h1>

        <p>
          <strong>Subject:</strong> Web Development
        </p>

        <p>
          <strong>Topic:</strong> HTML, CSS, JavaScript, Firebase Realtime
          Database, CRUD, UI Design, Creativity, and Problem Solving
        </p>

        <p>
          <strong>Total Points:</strong> 100 points
        </p>
      </header>

      <section className="abi-card">
        <h2>Project Goal</h2>
        <p>
          Create a <strong>Mini Auction and Bidding App</strong> using HTML,
          CSS, JavaScript, and Firebase Realtime Database. The system should
          allow sellers to create auction items, users to place bids, and staff
          to close, award, or cancel auctions.
        </p>

        <div className="abi-note">
          This page can be expanded into the full grading instructions later.
        </div>
      </section>
    </main>
  );
}

export default AuctionInstructions;