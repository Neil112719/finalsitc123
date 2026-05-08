import "./styles/canteenInstructions.css";

function CanteenInstructions() {
  return (
    <main className="cpi-page">
      <header className="cpi-header">
        <h1>Final Project: Firebase Canteen Pre-Order App</h1>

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

      <section className="cpi-card">
        <h2>Project Goal</h2>
        <p>
          Create a <strong>Canteen Pre-Order App</strong> using HTML, CSS,
          JavaScript, and Firebase Realtime Database. The system should allow
          staff to manage menu items, customers to submit pre-orders, and staff
          to update order status.
        </p>

        <div className="cpi-note">
          This page can be expanded into the full grading instructions later.
        </div>
      </section>
    </main>
  );
}

export default CanteenInstructions;