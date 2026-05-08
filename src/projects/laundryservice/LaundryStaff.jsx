import { useEffect, useMemo, useState } from "react";
import { onValue, ref, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/laundryService.css";

function LaundryStaff() {
  const [orders, setOrders] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paidFilter, setPaidFilter] = useState("All");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const ordersRef = ref(db, "laundryServiceOrders");

    const unsubscribe = onValue(ordersRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setOrders([]);
        return;
      }

      const orderList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      orderList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setOrders(orderList);
    });

    return () => unsubscribe();
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        order.orderCode?.toLowerCase().includes(searchValue) ||
        order.customerName?.toLowerCase().includes(searchValue) ||
        order.contactNumber?.toLowerCase().includes(searchValue) ||
        order.serviceType?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      const matchesPaid =
        paidFilter === "All" || order.paidStatus === paidFilter;

      return matchesSearch && matchesStatus && matchesPaid;
    });
  }, [orders, searchText, statusFilter, paidFilter]);

  const summary = useMemo(() => {
    return {
      received: orders.filter((order) => order.status === "Received").length,
      washing: orders.filter((order) => order.status === "Washing").length,
      ready: orders.filter((order) => order.status === "Ready").length,
      unpaid: orders.filter((order) => order.paidStatus === "Unpaid").length,
    };
  }, [orders]);

  const handleStatusUpdate = async (order, newStatus) => {
    try {
      const orderRef = ref(db, `laundryServiceOrders/${order.id}`);
      const now = new Date().toISOString();

      await update(orderRef, {
        status: newStatus,
        updatedAt: now,
        claimedAt: newStatus === "Claimed" ? now : order.claimedAt || "",
      });

      setMessage(`${order.orderCode} updated to ${newStatus}.`);
    } catch (error) {
      console.error(error);
      setMessage("Failed to update order status.");
    }
  };

  const handlePaidUpdate = async (order, newPaidStatus) => {
    try {
      const orderRef = ref(db, `laundryServiceOrders/${order.id}`);

      await update(orderRef, {
        paidStatus: newPaidStatus,
        updatedAt: new Date().toISOString(),
      });

      setMessage(`${order.orderCode} payment updated to ${newPaidStatus}.`);
    } catch (error) {
      console.error(error);
      setMessage("Failed to update payment status.");
    }
  };

  return (
    <div className="ls-app">
      <div className="ls-section-heading">
        <div>
          <h2>Staff Laundry Tracker</h2>
          <p>View, filter, and update laundry service progress.</p>
        </div>

        <div className="ls-count-card">
          <span>{filteredOrders.length}</span>
          <small>Orders shown</small>
        </div>
      </div>

      <section className="ls-summary-grid">
        <div className="ls-summary-card">
          <span>{summary.received}</span>
          <small>Received</small>
        </div>

        <div className="ls-summary-card">
          <span>{summary.washing}</span>
          <small>Washing</small>
        </div>

        <div className="ls-summary-card">
          <span>{summary.ready}</span>
          <small>Ready</small>
        </div>

        <div className="ls-summary-card">
          <span>{summary.unpaid}</span>
          <small>Unpaid</small>
        </div>
      </section>

      <section className="ls-controls">
        <input
          type="text"
          placeholder="Search code, customer, contact, or service..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Received">Received</option>
          <option value="Washing">Washing</option>
          <option value="Drying">Drying</option>
          <option value="Ready">Ready</option>
          <option value="Claimed">Claimed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <select
          value={paidFilter}
          onChange={(event) => setPaidFilter(event.target.value)}
        >
          <option value="All">All Payment</option>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
        </select>
      </section>

      {message && <p className="ls-form-message">{message}</p>}

      {filteredOrders.length === 0 ? (
        <div className="ls-empty-state">
          <h3>No laundry orders found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      ) : (
        <section className="ls-order-list">
          {filteredOrders.map((order) => (
            <article key={order.id} className="ls-order-card">
              <div className="ls-order-top">
                <div>
                  <span className="ls-order-code">{order.orderCode}</span>
                  <h3>{order.customerName}</h3>
                  <p>
                    {order.serviceType} • {order.laundryType}
                  </p>
                </div>

                <div className="ls-badge-stack">
                  <span
                    className={`ls-status ${String(order.status)
                      .replace(" ", "-")
                      .toLowerCase()}`}
                  >
                    {order.status}
                  </span>

                  <span className={`ls-paid ${String(order.paidStatus).toLowerCase()}`}>
                    {order.paidStatus}
                  </span>
                </div>
              </div>

              <div className="ls-info-grid">
                <p>
                  <strong>Contact:</strong> {order.contactNumber}
                </p>
                <p>
                  <strong>Weight:</strong> {order.weight} kg
                </p>
                <p>
                  <strong>Price/Kilo:</strong> ₱{order.pricePerKilo}
                </p>
                <p>
                  <strong>Total:</strong> ₱{Number(order.totalAmount).toFixed(2)}
                </p>
                <p>
                  <strong>Notes:</strong> {order.notes || "-"}
                </p>
                <p>
                  <strong>Created:</strong>{" "}
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="ls-action-row">
                {["Received", "Washing", "Drying", "Ready", "Claimed", "Cancelled"].map(
                  (status) => (
                    <button
                      key={status}
                      className="ls-btn ls-btn-status"
                      type="button"
                      onClick={() => handleStatusUpdate(order, status)}
                    >
                      {status}
                    </button>
                  )
                )}

                <button
                  className="ls-btn ls-btn-paid"
                  type="button"
                  onClick={() => handlePaidUpdate(order, "Paid")}
                >
                  Paid
                </button>

                <button
                  className="ls-btn ls-btn-unpaid"
                  type="button"
                  onClick={() => handlePaidUpdate(order, "Unpaid")}
                >
                  Unpaid
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

export default LaundryStaff;