import { useState } from "react";
import { push, ref, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/laundryService.css";

const initialForm = {
  customerName: "",
  contactNumber: "",
  serviceType: "Wash Only",
  laundryType: "Regular Clothes",
  weight: "",
  pricePerKilo: "60",
  notes: "",
};

function generateLaundryCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `LDR-${randomNumber}`;
}

function LaundryCustomer() {
  const [formData, setFormData] = useState(initialForm);
  const [orderCode, setOrderCode] = useState("");
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const totalAmount =
    Number(formData.weight || 0) * Number(formData.pricePerKilo || 0);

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
      !formData.weight ||
      Number(formData.weight) <= 0
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    setIsSaving(true);
    setMessage("");
    setOrderCode("");

    try {
      const newOrderCode = generateLaundryCode();
      const laundryRef = ref(db, "laundryServiceOrders");
      const newLaundryRef = push(laundryRef);

      await set(newLaundryRef, {
        orderCode: newOrderCode,
        customerName: formData.customerName.trim(),
        contactNumber: formData.contactNumber.trim(),
        serviceType: formData.serviceType,
        laundryType: formData.laundryType,
        weight: Number(formData.weight),
        pricePerKilo: Number(formData.pricePerKilo),
        totalAmount,
        notes: formData.notes.trim(),
        status: "Received",
        paidStatus: "Unpaid",
        createdAt: new Date().toISOString(),
        updatedAt: "",
        claimedAt: "",
      });

      setFormData(initialForm);
      setOrderCode(newOrderCode);
      setMessage("Laundry order submitted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit laundry order.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="ls-app">
      <div className="ls-section-heading">
        <div>
          <h2>Submit Laundry Order</h2>
          <p>Create a laundry order and receive a tracking code.</p>
        </div>
      </div>

      <form className="ls-form" onSubmit={handleSubmit}>
        <div className="ls-form-grid">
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

          <label>
            Service Type
            <select
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
            >
              <option value="Wash Only">Wash Only</option>
              <option value="Wash and Dry">Wash and Dry</option>
              <option value="Wash, Dry, and Fold">Wash, Dry, and Fold</option>
              <option value="Dry Cleaning">Dry Cleaning</option>
            </select>
          </label>

          <label>
            Laundry Type
            <select
              name="laundryType"
              value={formData.laundryType}
              onChange={handleChange}
            >
              <option value="Regular Clothes">Regular Clothes</option>
              <option value="Bedsheets">Bedsheets</option>
              <option value="Comforter">Comforter</option>
              <option value="Uniforms">Uniforms</option>
              <option value="Mixed Laundry">Mixed Laundry</option>
            </select>
          </label>

          <label>
            Weight in Kilos *
            <input
              type="number"
              name="weight"
              min="1"
              step="0.1"
              placeholder="Example: 5"
              value={formData.weight}
              onChange={handleChange}
            />
          </label>

          <label>
            Price per Kilo
            <input
              type="number"
              name="pricePerKilo"
              min="1"
              value={formData.pricePerKilo}
              onChange={handleChange}
            />
          </label>

          <label className="ls-full">
            Notes
            <textarea
              name="notes"
              rows="4"
              placeholder="Example: Separate whites and colored clothes."
              value={formData.notes}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="ls-total-box">
          Estimated Total: <strong>₱{totalAmount.toFixed(2)}</strong>
        </div>

        {message && <p className="ls-form-message">{message}</p>}

        {orderCode && (
          <div className="ls-receipt">
            <span>Your Laundry Tracking Code</span>
            <strong>{orderCode}</strong>
          </div>
        )}

        <button className="ls-submit-btn" type="submit" disabled={isSaving}>
          {isSaving ? "Submitting..." : "Submit Laundry Order"}
        </button>
      </form>
    </div>
  );
}

export default LaundryCustomer;