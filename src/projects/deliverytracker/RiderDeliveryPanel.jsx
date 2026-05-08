import { useEffect, useMemo, useState } from "react";
import { onValue, ref, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/deliveryTracker.css";

function RiderDeliveryPanel() {
  const [deliveries, setDeliveries] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState("");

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

      deliveryList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setDeliveries(deliveryList);
    });

    return () => unsubscribe();
  }, []);

  const filteredDeliveries = useMemo(() => {
    return deliveries.filter((delivery) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        delivery.trackingCode?.toLowerCase().includes(searchValue) ||
        delivery.customerName?.toLowerCase().includes(searchValue) ||
        delivery.contactNumber?.toLowerCase().includes(searchValue) ||
        delivery.riderName?.toLowerCase().includes(searchValue) ||
        delivery.address?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || delivery.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [deliveries, searchText, statusFilter]);

  const summary = useMemo(() => {
    return {
      pending: deliveries.filter((item) => item.status === "Pending").length,
      pickedUp: deliveries.filter((item) => item.status === "Picked Up").length,
      inTransit: deliveries.filter((item) => item.status === "In Transit")
        .length,
      delivered: deliveries.filter((item) => item.status === "Delivered").length,
    };
  }, [deliveries]);

  const handleStatusUpdate = async (delivery, newStatus) => {
    const riderName = window.prompt(
      "Enter rider name:",
      delivery.riderName || ""
    );

    if (riderName === null) return;

    const now = new Date().toISOString();
    const deliveryRef = ref(db, `simpleDeliveryTracker/deliveries/${delivery.id}`);

    await update(deliveryRef, {
      status: newStatus,
      riderName: riderName.trim(),
      updatedAt: now,
      deliveredAt: newStatus === "Delivered" ? now : delivery.deliveredAt || "",
    });

    setMessage(`${delivery.trackingCode} updated to ${newStatus}.`);
  };

  return (
    <div className="dt-app">
      <div className="dt-section-heading">
        <div>
          <h2>Rider Delivery Panel</h2>
          <p>Update delivery progress and rider assignment.</p>
        </div>

        <div className="dt-count-card">
          <span>{filteredDeliveries.length}</span>
          <small>Deliveries Shown</small>
        </div>
      </div>

      <section className="dt-summary-grid">
        <div className="dt-summary-card">
          <span>{summary.pending}</span>
          <small>Pending</small>
        </div>

        <div className="dt-summary-card">
          <span>{summary.pickedUp}</span>
          <small>Picked Up</small>
        </div>

        <div className="dt-summary-card">
          <span>{summary.inTransit}</span>
          <small>In Transit</small>
        </div>

        <div className="dt-summary-card">
          <span>{summary.delivered}</span>
          <small>Delivered</small>
        </div>
      </section>

      <section className="dt-controls dt-rider-controls">
        <input
          type="text"
          placeholder="Search tracking code, customer, contact, rider, or address..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Picked Up">Picked Up</option>
          <option value="In Transit">In Transit</option>
          <option value="Delivered">Delivered</option>
          <option value="Failed Delivery">Failed Delivery</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </section>

      {message && <p className="dt-form-message">{message}</p>}

      <section className="dt-delivery-list">
        {filteredDeliveries.length === 0 ? (
          <div className="dt-empty-state">
            <h3>No deliveries found</h3>
            <p>Try changing your search keyword or filter.</p>
          </div>
        ) : (
          filteredDeliveries.map((delivery) => (
            <article key={delivery.id} className="dt-delivery-card">
              <div className="dt-delivery-top">
                <div>
                  <span className="dt-tracking-code">
                    {delivery.trackingCode}
                  </span>
                  <h3>{delivery.customerName}</h3>
                  <p>{delivery.itemName}</p>
                </div>

                <span
                  className={`dt-status ${String(delivery.status)
                    .replace(" ", "-")
                    .toLowerCase()}`}
                >
                  {delivery.status}
                </span>
              </div>

              <div className="dt-info-grid">
                <p>
                  <strong>Contact:</strong> {delivery.contactNumber}
                </p>
                <p>
                  <strong>Rider:</strong> {delivery.riderName || "Unassigned"}
                </p>
                <p>
                  <strong>Fee:</strong> ₱
                  {Number(delivery.deliveryFee).toFixed(2)}
                </p>
                <p>
                  <strong>Address:</strong> {delivery.address}
                </p>
                <p>
                  <strong>Notes:</strong> {delivery.notes || "-"}
                </p>
              </div>

              <div className="dt-action-row">
                {[
                  "Pending",
                  "Picked Up",
                  "In Transit",
                  "Delivered",
                  "Failed Delivery",
                  "Cancelled",
                ].map((status) => (
                  <button
                    key={status}
                    className="dt-btn dt-btn-status"
                    type="button"
                    onClick={() => handleStatusUpdate(delivery, status)}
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

export default RiderDeliveryPanel;