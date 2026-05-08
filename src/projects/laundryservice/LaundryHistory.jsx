import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/laundryService.css";

function LaundryHistory() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [paidFilter, setPaidFilter] = useState("All");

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
      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      const matchesPaid =
        paidFilter === "All" || order.paidStatus === paidFilter;

      return matchesStatus && matchesPaid;
    });
  }, [orders, statusFilter, paidFilter]);

  const handleDelete = async (orderId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this laundry order?"
    );

    if (!confirmDelete) return;

    const orderRef = ref(db, `laundryServiceOrders/${orderId}`);
    await remove(orderRef);
  };

  return (
    <div className="ls-app">
      <div className="ls-section-heading">
        <div>
          <h2>Laundry History</h2>
          <p>View all laundry orders and transaction records.</p>
        </div>
      </div>

      <section className="ls-controls ls-history-controls">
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

      <div className="ls-table-wrap">
        <table className="ls-table">
          <thead>
            <tr>
              <th>Order Code</th>
              <th>Customer</th>
              <th>Contact</th>
              <th>Service</th>
              <th>Type</th>
              <th>Weight</th>
              <th>Total</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Created</th>
              <th>Claimed</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan="12">No laundry records found.</td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.orderCode}</td>
                  <td>{order.customerName}</td>
                  <td>{order.contactNumber}</td>
                  <td>{order.serviceType}</td>
                  <td>{order.laundryType}</td>
                  <td>{order.weight} kg</td>
                  <td>₱{Number(order.totalAmount).toFixed(2)}</td>
                  <td>
                    <span
                      className={`ls-status ${String(order.status)
                        .replace(" ", "-")
                        .toLowerCase()}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <span className={`ls-paid ${String(order.paidStatus).toLowerCase()}`}>
                      {order.paidStatus}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleString()}</td>
                  <td>
                    {order.claimedAt
                      ? new Date(order.claimedAt).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    <button
                      className="ls-btn ls-btn-danger"
                      type="button"
                      onClick={() => handleDelete(order.id)}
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

export default LaundryHistory;