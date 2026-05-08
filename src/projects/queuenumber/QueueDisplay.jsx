import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../../firebase";
import "./styles/queueNumber.css"
function QueueDisplay() {
  const [queues, setQueues] = useState([]);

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
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

      setQueues(formattedQueues);
    });

    return () => unsubscribe();
  }, []);

  const servingQueues = queues.filter((queue) => queue.status === "serving");
  const waitingQueues = queues.filter((queue) => queue.status === "waiting");

  return (
    <main className="queue-display-page">
      <section className="display-header">
        <h1>Queue Display</h1>
        <p>Please wait for your queue number to be called.</p>
      </section>

      <section className="now-serving-section">
        <h2>Now Serving</h2>

        {servingQueues.length === 0 ? (
          <div className="display-empty">No queue is currently serving.</div>
        ) : (
          <div className="serving-grid">
            {servingQueues.map((queue) => (
              <div className="serving-display-card" key={queue.queueNumber}>
                <span>{queue.serviceName}</span>
                <strong>{queue.queueNumber}</strong>
                <p>{queue.counter}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="waiting-display-section">
        <h2>Waiting Queue</h2>

        {waitingQueues.length === 0 ? (
          <div className="display-empty">No waiting queue numbers.</div>
        ) : (
          <div className="waiting-number-grid">
            {waitingQueues.slice(0, 12).map((queue) => (
              <div className="waiting-number-card" key={queue.queueNumber}>
                <strong>{queue.queueNumber}</strong>
                <span>{queue.serviceName}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default QueueDisplay;