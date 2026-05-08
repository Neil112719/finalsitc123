import { useEffect, useMemo, useState } from "react";
import { ref, onValue, push, set, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/queueNumber.css"
function StaffQueue() {
  const [services, setServices] = useState([]);
  const [queues, setQueues] = useState([]);

  const [newServiceName, setNewServiceName] = useState("");
  const [newServicePrefix, setNewServicePrefix] = useState("");

  const [selectedServiceFilter, setSelectedServiceFilter] = useState("all");
  const [counterName, setCounterName] = useState("Counter 1");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const servicesRef = ref(db, "services");

    const unsubscribe = onValue(servicesRef, (snapshot) => {
      if (!snapshot.exists()) {
        setServices([]);
        return;
      }

      const data = snapshot.val();

      const formattedServices = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));

      setServices(formattedServices);
    });

    return () => unsubscribe();
  }, []);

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

  const waitingQueues = useMemo(() => {
    return queues.filter((queue) => {
      const isWaiting = queue.status === "waiting";

      if (selectedServiceFilter === "all") {
        return isWaiting;
      }

      return isWaiting && queue.serviceId === selectedServiceFilter;
    });
  }, [queues, selectedServiceFilter]);

  const servingQueues = queues.filter((queue) => queue.status === "serving");

  const addService = async () => {
    const name = newServiceName.trim();
    const prefix = newServicePrefix.trim().toUpperCase();

    setMessage("");

    if (!name) {
      setMessage("Please enter a service name.");
      return;
    }

    if (!prefix) {
      setMessage("Please enter a queue prefix.");
      return;
    }

    try {
      const newServiceRef = push(ref(db, "services"));

      await set(newServiceRef, {
        name,
        prefix,
        isActive: true,
        createdAt: new Date().toISOString(),
      });

      setNewServiceName("");
      setNewServicePrefix("");
      setMessage("Service added.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to add service.");
    }
  };

  const toggleService = async (service) => {
    try {
      await update(ref(db, `services/${service.id}`), {
        isActive: service.isActive === false ? true : false,
      });

      setMessage("Service status updated.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to update service.");
    }
  };

  const callQueue = async (queue) => {
    if (!counterName.trim()) {
      setMessage("Please enter a counter name.");
      return;
    }

    try {
      const calledAt = new Date().toISOString();

      await update(ref(db, `queues/${queue.queueNumber}`), {
        status: "serving",
        counter: counterName.trim(),
        calledAt,
      });

      await set(ref(db, `currentServing/${queue.queueNumber}`), {
        queueNumber: queue.queueNumber,
        serviceName: queue.serviceName,
        counter: counterName.trim(),
        status: "serving",
        calledAt,
      });

      setMessage(`${queue.queueNumber} is now serving.`);
    } catch (error) {
      console.error(error);
      setMessage("Failed to call queue.");
    }
  };

  const callNext = async () => {
    if (waitingQueues.length === 0) {
      setMessage("No waiting queue numbers.");
      return;
    }

    await callQueue(waitingQueues[0]);
  };

  const updateQueueStatus = async (queue, status) => {
    try {
      const completedAt = new Date().toISOString();

      await update(ref(db, `queues/${queue.queueNumber}`), {
        status,
        completedAt,
      });

      await update(ref(db, `currentServing/${queue.queueNumber}`), {
        status,
        completedAt,
      });

      setMessage(`${queue.queueNumber} marked as ${status}.`);
    } catch (error) {
      console.error(error);
      setMessage("Failed to update queue status.");
    }
  };

  return (
    <main className="queue-staff-page">
      <section className="queue-card">
        <h2>Staff Controls</h2>

        <div className="queue-form-row">
          <input
            type="text"
            placeholder="Counter name e.g. Counter 1"
            value={counterName}
            onChange={(e) => setCounterName(e.target.value)}
          />

          <select
            value={selectedServiceFilter}
            onChange={(e) => setSelectedServiceFilter(e.target.value)}
          >
            <option value="all">All Services</option>

            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
          </select>

          <button onClick={callNext}>Call Next</button>
        </div>

        {message && <p className="queue-message">{message}</p>}
      </section>

      <section className="queue-two-column">
        <div className="queue-card">
          <h2>Waiting Queue</h2>

          {waitingQueues.length === 0 ? (
            <p>No waiting queue numbers.</p>
          ) : (
            <div className="queue-list">
              {waitingQueues.map((queue) => (
                <div className="queue-list-item" key={queue.queueNumber}>
                  <div>
                    <strong>{queue.queueNumber}</strong>
                    <p>{queue.serviceName}</p>
                  </div>

                  <button onClick={() => callQueue(queue)}>Call</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="queue-card">
          <h2>Now Serving</h2>

          {servingQueues.length === 0 ? (
            <p>No queue is currently serving.</p>
          ) : (
            <div className="queue-list">
              {servingQueues.map((queue) => (
                <div className="queue-serving-item" key={queue.queueNumber}>
                  <div>
                    <strong>{queue.queueNumber}</strong>
                    <p>
                      {queue.serviceName} - {queue.counter}
                    </p>
                  </div>

                  <div className="queue-action-group">
                    <button onClick={() => updateQueueStatus(queue, "served")}>
                      Served
                    </button>

                    <button
                      className="warning-btn"
                      onClick={() => updateQueueStatus(queue, "skipped")}
                    >
                      Skipped
                    </button>

                    <button
                      className="danger-btn"
                      onClick={() => updateQueueStatus(queue, "cancelled")}
                    >
                      Cancelled
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="queue-card">
        <h2>Service Management</h2>

        <div className="queue-form-row">
          <input
            type="text"
            placeholder="Service name e.g. Registrar"
            value={newServiceName}
            onChange={(e) => setNewServiceName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Prefix e.g. R"
            maxLength="3"
            value={newServicePrefix}
            onChange={(e) => setNewServicePrefix(e.target.value)}
          />

          <button onClick={addService}>Add Service</button>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service.id}>
              <h3>{service.name}</h3>
              <p>Prefix: {service.prefix}</p>
              <p>Status: {service.isActive === false ? "Inactive" : "Active"}</p>

              <button onClick={() => toggleService(service)}>
                {service.isActive === false ? "Enable" : "Disable"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default StaffQueue;