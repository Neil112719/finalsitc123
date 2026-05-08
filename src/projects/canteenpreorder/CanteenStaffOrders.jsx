import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/canteenPreOrder.css";

function CanteenStaffOrders() {
  const [orders, setOrders] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paidFilter, setPaidFilter] = useState("All");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const ordersRef = ref(db, "canteenPreOrderApp/orders");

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
        order.contactNumber?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      const matchesPaid =
        paidFilter === "All" || order.paidStatus === paidFilter;

      return matchesSearch && matchesStatus && matchesPaid;
    });
  }, [orders, searchText, statusFilter, paidFilter]);

  const summary = useMemo(() => {
    return {
      pending: orders.filter((order) => order.status === "Pending").length,
      preparing: orders.filter((order) => order.status === "Preparing").length,
      ready: orders.filter((order) => order.status === "Ready").length,
      unpaid: orders.filter((order) => order.paidStatus === "Unpaid").length,
    };
  }, [orders]);

  const handleStatusUpdate = async (order, newStatus) => {
    const orderRef = ref(db, `canteenPreOrderApp/orders/${order.id}`);
    const now = new Date().toISOString();

    await update(orderRef, {
      status: newStatus,
      updatedAt: now,
      claimedAt: newStatus === "Claimed" ? now : order.claimedAt || "",
    });

    setMessage(`${order.orderCode} updated to ${newStatus}.`);
  };

  const handlePaidUpdate = async (order, newPaidStatus) => {
    const orderRef = ref(db, `canteenPreOrderApp/orders/${order.id}`);

    await update(orderRef, {
      paidStatus: newPaidStatus,
      updatedAt: new Date().toISOString(),
    });

    setMessage(`${order.orderCode} payment updated to ${newPaidStatus}.`);
  };

  const handleDelete = async (orderId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmDelete) return;

    const orderRef = ref(db, `canteenPreOrderApp/orders/${orderId}`);
    await remove(orderRef);
  };

  return (
    <div className="cp-app">
      <div className="cp-section-heading">
        <div>
          <h2>Staff Orders</h2>
          <p>Manage canteen pre-orders and payment status.</p>
        </div>

        <div className="cp-count-card">
          <span>{filteredOrders.length}</span>
          <small>Orders Shown</small>
        </div>
      </div>

      <section className="cp-summary-grid">
        <div className="cp-summary-card">
          <span>{summary.pending}</span>
          <small>Pending</small>
        </div>

        <div className="cp-summary-card">
          <span>{summary.preparing}</span>
          <small>Preparing</small>
        </div>

        <div className="cp-summary-card">
          <span>{summary.ready}</span>
          <small>Ready</small>
        </div>

        <div className="cp-summary-card">
          <span>{summary.unpaid}</span>
          <small>Unpaid</small>
        </div>
      </section>

      <section className="cp-controls cp-staff-controls">
        <input
          type="text"
          placeholder="Search order code, customer, or contact..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Preparing">Preparing</option>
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

      {message && <p className="cp-form-message">{message}</p>}

      <section className="cp-order-list">
        {filteredOrders.length === 0 ? (
          <div className="cp-empty-state">
            <h3>No orders found</h3>
            <p>Try changing the search keyword or filters.</p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <article key={order.id} className="cp-order-card">
              <div className="cp-order-top">
                <div>
                  <span className="cp-order-code">{order.orderCode}</span>
                  <h3>{order.customerName}</h3>
                  <p>
                    Pickup Time: <strong>{order.pickupTime}</strong>
                  </p>
                </div>

                <div className="cp-badge-stack">
                  <span
                    className={`cp-status ${String(order.status)
                      .replace(" ", "-")
                      .toLowerCase()}`}
                  >
                    {order.status}
                  </span>

                  <span
                    className={`cp-paid ${String(order.paidStatus).toLowerCase()}`}
                  >
                    {order.paidStatus}
                  </span>
                </div>
              </div>

              <div className="cp-order-details">
                <p>
                  <strong>Contact:</strong> {order.contactNumber}
                </p>

                <p>
                  <strong>Notes:</strong> {order.notes || "-"}
                </p>

                <p>
                  <strong>Created:</strong>{" "}
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="cp-items-box">
                {(order.items || []).map((item) => (
                  <div key={item.itemId} className="cp-items-row">
                    <span>
                      {item.itemName} x {item.quantity}
                    </span>
                    <strong>₱{Number(item.subtotal).toFixed(2)}</strong>
                  </div>
                ))}

                <div className="cp-items-total">
                  <span>Total</span>
                  <strong>₱{Number(order.totalAmount).toFixed(2)}</strong>
                </div>
              </div>

              <div className="cp-action-row">
                {["Pending", "Preparing", "Ready", "Claimed", "Cancelled"].map(
                  (status) => (
                    <button
                      key={status}
                      className="cp-btn cp-btn-status"
                      type="button"
                      onClick={() => handleStatusUpdate(order, status)}
                    >
                      {status}
                    </button>
                  )
                )}

                <button
                  className="cp-btn cp-btn-success"
                  type="button"
                  onClick={() => handlePaidUpdate(order, "Paid")}
                >
                  Paid
                </button>

                <button
                  className="cp-btn cp-btn-warning"
                  type="button"
                  onClick={() => handlePaidUpdate(order, "Unpaid")}
                >
                  Unpaid
                </button>

                <button
                  className="cp-btn cp-btn-danger"
                  type="button"
                  onClick={() => handleDelete(order.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default CanteenStaffOrders;