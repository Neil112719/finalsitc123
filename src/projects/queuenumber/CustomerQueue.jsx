import { useEffect, useState } from "react";
import { ref, onValue, get, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/queueNumber.css"

function CustomerQueue() {
  const [services, setServices] = useState([]);
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [generatedQueue, setGeneratedQueue] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const servicesRef = ref(db, "services");

    const unsubscribe = onValue(servicesRef, (snapshot) => {
      if (!snapshot.exists()) {
        setServices([]);
        return;
      }

      const data = snapshot.val();

      const formattedServices = Object.keys(data)
        .map((key) => ({
          id: key,
          ...data[key],
        }))
        .filter((service) => service.isActive !== false);

      setServices(formattedServices);
    });

    return () => unsubscribe();
  }, []);

  const padNumber = (number) => {
    return String(number).padStart(3, "0");
  };

  const generateNextQueueNumber = async (service) => {
    const queuesRef = ref(db, "queues");
    const snapshot = await get(queuesRef);

    if (!snapshot.exists()) {
      return `${service.prefix}${padNumber(1)}`;
    }

    const data = snapshot.val();

    const samePrefixQueues = Object.keys(data).filter((queueNumber) =>
      queueNumber.startsWith(service.prefix)
    );

    const highestNumber = samePrefixQueues.reduce((highest, queueNumber) => {
      const numericPart = Number(queueNumber.replace(service.prefix, ""));
      return numericPart > highest ? numericPart : highest;
    }, 0);

    return `${service.prefix}${padNumber(highestNumber + 1)}`;
  };

  const createQueue = async () => {
    setMessage("");
    setGeneratedQueue(null);

    if (!selectedServiceId) {
      setMessage("Please select a service first.");
      return;
    }

    const selectedService = services.find(
      (service) => service.id === selectedServiceId
    );

    if (!selectedService) {
      setMessage("Selected service was not found.");
      return;
    }

    try {
      setLoading(true);

      const queueNumber = await generateNextQueueNumber(selectedService);

      const queueData = {
        queueNumber,
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        status: "waiting",
        counter: "",
        createdAt: new Date().toISOString(),
        calledAt: "",
        completedAt: "",
      };

      await set(ref(db, `queues/${queueNumber}`), queueData);

      setGeneratedQueue(queueData);
      setSelectedServiceId("");
    } catch (error) {
      console.error(error);
      setMessage("Failed to generate queue number.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="queue-customer-page">
      <section className="queue-card queue-center-card">
        <h2>Get Queue Number</h2>
        <p>Select the service you need and generate your queue number.</p>

        {services.length === 0 ? (
          <div className="queue-empty-box">
            <p>No active services available.</p>
            <p>Please ask the staff to create services first.</p>
          </div>
        ) : (
          <>
            <select
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
            >
              <option value="">Select service</option>

              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>

            <button onClick={createQueue} disabled={loading}>
              {loading ? "Generating..." : "Get Queue Number"}
            </button>
          </>
        )}

        {message && <p className="queue-message">{message}</p>}

        {generatedQueue && (
          <div className="queue-ticket">
            <span>Your Queue Number</span>
            <strong>{generatedQueue.queueNumber}</strong>
            <p>{generatedQueue.serviceName}</p>
          </div>
        )}
      </section>
    </main>
  );
}

export default CustomerQueue;