import { useEffect, useMemo, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../../firebase";
import "./styles/queueNumber.css"
function QueueHistory() {
  const [queues, setQueues] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const queuesRef = ref(db, "queues");

    const unsubscribe = onValue(queuesRef, (snapshot) => {
      if (!snapshot.exists()) {
        setQueues([]);
        return;
      }

      const data = snapshot.val();

      const formattedQueues = Object.keys(data)
        .map((key) => ({
          id: key,
          ...data[key],
        }))
        .sort((a, b) => {
          const dateA = new Date(a.completedAt || a.calledAt || a.createdAt);
          const dateB = new Date(b.completedAt || b.calledAt || b.createdAt);

          return dateB - dateA;
        });

      setQueues(formattedQueues);
    });

    return () => unsubscribe();
  }, []);

  const filteredQueues = useMemo(() => {
    const historyStatuses = ["served", "skipped", "cancelled"];

    return queues.filter((queue) => {
      const isHistory = historyStatuses.includes(queue.status);

      if (!isHistory) return false;

      if (statusFilter === "all") return true;

      return queue.status === statusFilter;
    });
  }, [queues, statusFilter]);

  const formatDate = (dateValue) => {
    if (!dateValue) return "N/A";

    return new Date(dateValue).toLocaleString("en-PH", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <main className="queue-history-page">
      <section className="queue-card">
        <div className="history-header">
          <div>
            <h2>Queue History</h2>
            <p>View served, skipped, and cancelled queue numbers.</p>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="served">Served</option>
            <option value="skipped">Skipped</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {filteredQueues.length === 0 ? (
          <div className="queue-empty-box">No queue history yet.</div>
        ) : (
          <div className="history-grid">
            {filteredQueues.map((queue) => (
              <article className="history-card" key={queue.queueNumber}>
                <div className="history-card-header">
                  <h3>{queue.queueNumber}</h3>
                  <span className={`status-pill ${queue.status}`}>
                    {queue.status}
                  </span>
                </div>

                <p>
                  Service: <strong>{queue.serviceName}</strong>
                </p>

                <p>
                  Counter: <strong>{queue.counter || "N/A"}</strong>
                </p>

                <p>
                  Created: <strong>{formatDate(queue.createdAt)}</strong>
                </p>

                <p>
                  Called: <strong>{formatDate(queue.calledAt)}</strong>
                </p>

                <p>
                  Completed: <strong>{formatDate(queue.completedAt)}</strong>
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default QueueHistory;