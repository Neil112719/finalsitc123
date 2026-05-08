import { useEffect, useMemo, useState } from "react";
import { onValue, ref } from "firebase/database";
import { db } from "../../firebase";
import "./styles/deliveryTracker.css";

function TrackDelivery() {
  const [deliveries, setDeliveries] = useState([]);
  const [trackingInput, setTrackingInput] = useState("");
  const [searchedCode, setSearchedCode] = useState("");

  useEffect(() => {
    const deliveriesRef = ref(db, "simpleDeliveryTracker/deliveries");

    const unsubscribe = onValue(deliveriesRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setDeliveries([]);
        return;
      }

      const deliveryList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      setDeliveries(deliveryList);
    });

    return () => unsubscribe();
  }, []);

  const trackedDelivery = useMemo(() => {
    if (!searchedCode.trim()) return null;

    return deliveries.find(
      (delivery) =>
        delivery.trackingCode?.toLowerCase() === searchedCode.toLowerCase()
    );
  }, [deliveries, searchedCode]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSearchedCode(trackingInput.trim());
  };

  return (
    <div className="dt-app">
      <div className="dt-section-heading">
        <div>
          <h2>Track Delivery</h2>
          <p>Enter your tracking code to check delivery progress.</p>
        </div>
      </div>

      <form className="dt-track-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Example: DLV-123456"
          value={trackingInput}
          onChange={(event) => setTrackingInput(event.target.value)}
        />

        <button className="dt-submit-btn" type="submit">
          Track
        </button>
      </form>

      {searchedCode && !trackedDelivery && (
        <div className="dt-empty-state">
          <h3>No delivery found</h3>
          <p>Please check your tracking code and try again.</p>
        </div>
      )}

      {trackedDelivery && (
        <article className="dt-track-card">
          <span className="dt-tracking-code">
            {trackedDelivery.trackingCode}
          </span>

          <h3>{trackedDelivery.customerName}</h3>

          <span
            className={`dt-status ${String(trackedDelivery.status)
              .replace(" ", "-")
              .toLowerCase()}`}
          >
            {trackedDelivery.status}
          </span>

          <div className="dt-progress">
            {["Pending", "Picked Up", "In Transit", "Delivered"].map(
              (status) => (
                <div
                  key={status}
                  className={
                    trackedDelivery.status === status
                      ? "dt-progress-step active"
                      : "dt-progress-step"
                  }
                >
                  {status}
                </div>
              )
            )}
          </div>

          <div className="dt-info-grid">
            <p>
              <strong>Item:</strong> {trackedDelivery.itemName}
            </p>
            <p>
              <strong>Contact:</strong> {trackedDelivery.contactNumber}
            </p>
            <p>
              <strong>Rider:</strong>{" "}
              {trackedDelivery.riderName || "Not yet assigned"}
            </p>
            <p>
              <strong>Address:</strong> {trackedDelivery.address}
            </p>
            <p>
              <strong>Last Updated:</strong>{" "}
              {trackedDelivery.updatedAt
                ? new Date(trackedDelivery.updatedAt).toLocaleString()
                : "No update yet"}
            </p>
          </div>
        </article>
      )}
    </div>
  );
}

export default TrackDelivery;