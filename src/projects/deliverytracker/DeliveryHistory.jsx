import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/deliveryTracker.css";

function DeliveryHistory() {
  const [deliveries, setDeliveries] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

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
      return statusFilter === "All" || delivery.status === statusFilter;
    });
  }, [deliveries, statusFilter]);

  const handleDelete = async (deliveryId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this delivery history record?"
    );

    if (!confirmDelete) return;

    const deliveryRef = ref(db, `simpleDeliveryTracker/deliveries/${deliveryId}`);
    await remove(deliveryRef);
  };

  return (
    <div className="dt-app">
      <div className="dt-section-heading">
        <div>
          <h2>Delivery History</h2>
          <p>View all delivery tracking records.</p>
        </div>
      </div>

      <section className="dt-controls dt-history-controls">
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

      <div className="dt-table-wrap">
        <table className="dt-table">
          <thead>
            <tr>
              <th>Tracking Code</th>
              <th>Customer</th>
              <th>Item</th>
              <th>Address</th>
              <th>Rider</th>
              <th>Fee</th>
              <th>Status</th>
              <th>Created</th>
              <th>Updated</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredDeliveries.length === 0 ? (
              <tr>
                <td colSpan="10">No delivery records found.</td>
              </tr>
            ) : (
              filteredDeliveries.map((delivery) => (
                <tr key={delivery.id}>
                  <td>{delivery.trackingCode}</td>
                  <td>
                    <strong>{delivery.customerName}</strong>
                    <br />
                    <small>{delivery.contactNumber}</small>
                  </td>
                  <td>{delivery.itemName}</td>
                  <td>{delivery.address}</td>
                  <td>{delivery.riderName || "Unassigned"}</td>
                  <td>₱{Number(delivery.deliveryFee).toFixed(2)}</td>
                  <td>
                    <span
                      className={`dt-status ${String(delivery.status)
                        .replace(" ", "-")
                        .toLowerCase()}`}
                    >
                      {delivery.status}
                    </span>
                  </td>
                  <td>{new Date(delivery.createdAt).toLocaleString()}</td>
                  <td>
                    {delivery.updatedAt
                      ? new Date(delivery.updatedAt).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    <button
                      className="dt-btn dt-btn-danger"
                      type="button"
                      onClick={() => handleDelete(delivery.id)}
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

export default DeliveryHistory;