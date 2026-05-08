import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../../firebase";
import "./styles/completedorders.css";

function CompletedOrders() {
  const [completedOrders, setCompletedOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ordersRef = ref(db, "orders");

    const unsubscribe = onValue(ordersRef, (snapshot) => {
      if (!snapshot.exists()) {
        setCompletedOrders([]);
        setLoading(false);
        return;
      }

      const data = snapshot.val();

      const formattedOrders = Object.keys(data)
        .map((key) => ({
          firebaseKey: key,
          ...data[key],
        }))
        .filter((order) => order.status === "completed")
        .sort((a, b) => {
          const dateA = new Date(a.completedAt || a.createdAt || 0);
          const dateB = new Date(b.completedAt || b.createdAt || 0);

          return dateB - dateA;
        });

      setCompletedOrders(formattedOrders);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const formatDate = (dateValue) => {
    if (!dateValue) return "No date";

    return new Date(dateValue).toLocaleString("en-PH", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <main className="completed-page">
      <section className="completed-hero">
        <h1>Completed Orders</h1>
        <p>View all orders that have already been marked as completed.</p>
      </section>

      {loading ? (
        <section className="completed-empty-card">
          <p>Loading completed orders...</p>
        </section>
      ) : completedOrders.length === 0 ? (
        <section className="completed-empty-card">
          <h2>No completed orders yet.</h2>
          <p>Orders will appear here after the cashier completes them.</p>
        </section>
      ) : (
        <section className="completed-orders-grid">
          {completedOrders.map((order) => (
            <article className="completed-order-card" key={order.firebaseKey}>
              <div className="completed-order-header">
                <div>
                  <span>Reference No.</span>
                  <h2>{order.referenceCode}</h2>
                </div>

                <strong className="completed-status">Completed</strong>
              </div>

              <div className="completed-order-meta">
                <p>
                  Completed: <strong>{formatDate(order.completedAt)}</strong>
                </p>

                <p>
                  Created: <strong>{formatDate(order.createdAt)}</strong>
                </p>
              </div>

              <div className="completed-items">
                {order.items && order.items.length > 0 ? (
                  order.items.map((item) => (
                    <div className="completed-item" key={item.id || item.name}>
                      {item.image && <img src={item.image} alt={item.name} />}

                      <div>
                        <strong>{item.name}</strong>
                        <p>
                          ₱{item.price} x {item.quantity}
                        </p>
                      </div>

                      <strong>₱{Number(item.price) * Number(item.quantity)}</strong>
                    </div>
                  ))
                ) : (
                  <p>No items recorded.</p>
                )}
              </div>

              <div className="completed-total">
                <span>Total</span>
                <strong>₱{order.total || 0}</strong>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default CompletedOrders;