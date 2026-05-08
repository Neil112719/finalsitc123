import { useEffect, useMemo, useState } from "react";
import { onValue, push, ref, remove, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/deliveryTracker.css";

const initialForm = {
  customerName: "",
  contactNumber: "",
  address: "",
  itemName: "",
  deliveryFee: "",
  riderName: "",
  notes: "",
};

function generateTrackingCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `DLV-${randomNumber}`;
}

function CreateDelivery() {
  const [deliveries, setDeliveries] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");
  const [trackingCode, setTrackingCode] = useState("");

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

      return (
        delivery.trackingCode?.toLowerCase().includes(searchValue) ||
        delivery.customerName?.toLowerCase().includes(searchValue) ||
        delivery.contactNumber?.toLowerCase().includes(searchValue) ||
        delivery.riderName?.toLowerCase().includes(searchValue) ||
        delivery.status?.toLowerCase().includes(searchValue)
      );
    });
  }, [deliveries, searchText]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !formData.customerName.trim() ||
      !formData.contactNumber.trim() ||
      !formData.address.trim() ||
      !formData.itemName.trim() ||
      !formData.deliveryFee ||
      Number(formData.deliveryFee) < 0
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    try {
      const newTrackingCode = generateTrackingCode();
      const deliveriesRef = ref(db, "simpleDeliveryTracker/deliveries");
      const newDeliveryRef = push(deliveriesRef);

      await set(newDeliveryRef, {
        trackingCode: newTrackingCode,
        customerName: formData.customerName.trim(),
        contactNumber: formData.contactNumber.trim(),
        address: formData.address.trim(),
        itemName: formData.itemName.trim(),
        deliveryFee: Number(formData.deliveryFee),
        riderName: formData.riderName.trim(),
        notes: formData.notes.trim(),
        status: "Pending",
        createdAt: new Date().toISOString(),
        updatedAt: "",
        deliveredAt: "",
      });

      setFormData(initialForm);
      setTrackingCode(newTrackingCode);
      setMessage("Delivery record created successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to create delivery record.");
    }
  };

  const handleDelete = async (deliveryId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this delivery record?"
    );

    if (!confirmDelete) return;

    const deliveryRef = ref(db, `simpleDeliveryTracker/deliveries/${deliveryId}`);
    await remove(deliveryRef);
  };

  return (
    <div className="dt-app">
      <div className="dt-section-heading">
        <div>
          <h2>Create Delivery</h2>
          <p>Add a new delivery record and generate a tracking code.</p>
        </div>

        <div className="dt-count-card">
          <span>{deliveries.length}</span>
          <small>Total Deliveries</small>
        </div>
      </div>

      <form className="dt-form" onSubmit={handleSubmit}>
        <div className="dt-form-grid">
          <label>
            Customer Name *
            <input
              type="text"
              name="customerName"
              placeholder="Example: Juan Dela Cruz"
              value={formData.customerName}
              onChange={handleChange}
            />
          </label>

          <label>
            Contact Number *
            <input
              type="text"
              name="contactNumber"
              placeholder="Example: 09123456789"
              value={formData.contactNumber}
              onChange={handleChange}
            />
          </label>

          <label className="dt-full">
            Delivery Address *
            <textarea
              name="address"
              rows="3"
              placeholder="Complete delivery address"
              value={formData.address}
              onChange={handleChange}
            />
          </label>

          <label>
            Item / Order Name *
            <input
              type="text"
              name="itemName"
              placeholder="Example: Food Package"
              value={formData.itemName}
              onChange={handleChange}
            />
          </label>

          <label>
            Delivery Fee *
            <input
              type="number"
              name="deliveryFee"
              min="0"
              placeholder="Example: 50"
              value={formData.deliveryFee}
              onChange={handleChange}
            />
          </label>

          <label>
            Rider Name
            <input
              type="text"
              name="riderName"
              placeholder="Example: Pedro"
              value={formData.riderName}
              onChange={handleChange}
            />
          </label>

          <label className="dt-full">
            Notes
            <textarea
              name="notes"
              rows="3"
              placeholder="Example: Call customer before delivery."
              value={formData.notes}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="dt-form-message">{message}</p>}

        {trackingCode && (
          <div className="dt-receipt">
            <span>Tracking Code</span>
            <strong>{trackingCode}</strong>
          </div>
        )}

        <button className="dt-submit-btn" type="submit">
          Create Delivery
        </button>
      </form>

      <section className="dt-controls">
        <input
          type="text"
          placeholder="Search tracking code, customer, contact, rider, or status..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </section>

      <section className="dt-delivery-list">
        {filteredDeliveries.length === 0 ? (
          <div className="dt-empty-state">
            <h3>No delivery records found</h3>
            <p>Create a delivery first or change your search keyword.</p>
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

              <button
                className="dt-btn dt-btn-danger"
                type="button"
                onClick={() => handleDelete(delivery.id)}
              >
                Delete
              </button>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default CreateDelivery;