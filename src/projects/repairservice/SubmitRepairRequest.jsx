import { useState } from "react";
import { push, ref, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/repairService.css";

const initialForm = {
  customerName: "",
  contactNumber: "",
  itemName: "",
  itemType: "Electronics",
  issueDescription: "",
  serviceType: "Inspection",
  priority: "Normal",
};

function generateTicketCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `REP-${randomNumber}`;
}

function SubmitRepairRequest() {
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [ticketCode, setTicketCode] = useState("");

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
      !formData.itemName.trim() ||
      !formData.issueDescription.trim()
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    try {
      const newTicketCode = generateTicketCode();
      const repairsRef = ref(db, "repairServiceTracker/repairs");
      const newRepairRef = push(repairsRef);

      await set(newRepairRef, {
        ticketCode: newTicketCode,
        customerName: formData.customerName.trim(),
        contactNumber: formData.contactNumber.trim(),
        itemName: formData.itemName.trim(),
        itemType: formData.itemType,
        issueDescription: formData.issueDescription.trim(),
        serviceType: formData.serviceType,
        priority: formData.priority,
        status: "Pending",
        technicianName: "",
        staffRemarks: "",
        estimatedCost: 0,
        finalCost: 0,
        createdAt: new Date().toISOString(),
        updatedAt: "",
        completedAt: "",
      });

      setFormData(initialForm);
      setTicketCode(newTicketCode);
      setMessage("Repair request submitted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit repair request.");
    }
  };

  return (
    <div className="rs-app">
      <div className="rs-section-heading">
        <div>
          <h2>Submit Repair Request</h2>
          <p>Create a repair ticket for an item that needs service.</p>
        </div>
      </div>

      <form className="rs-form" onSubmit={handleSubmit}>
        <div className="rs-form-grid">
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
            Item Name *
            <input
              type="text"
              name="itemName"
              placeholder="Example: Laptop"
              value={formData.itemName}
              onChange={handleChange}
            />
          </label>

          <label>
            Item Type
            <select
              name="itemType"
              value={formData.itemType}
              onChange={handleChange}
            >
              <option value="Electronics">Electronics</option>
              <option value="Appliance">Appliance</option>
              <option value="Computer">Computer</option>
              <option value="Mobile Device">Mobile Device</option>
              <option value="Furniture">Furniture</option>
              <option value="Others">Others</option>
            </select>
          </label>

          <label>
            Service Type
            <select
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
            >
              <option value="Inspection">Inspection</option>
              <option value="Repair">Repair</option>
              <option value="Cleaning">Cleaning</option>
              <option value="Replacement">Replacement</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </label>

          <label>
            Priority
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Normal">Normal</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </label>

          <label className="rs-full">
            Issue Description *
            <textarea
              name="issueDescription"
              rows="5"
              placeholder="Describe the problem..."
              value={formData.issueDescription}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="rs-form-message">{message}</p>}

        {ticketCode && (
          <div className="rs-receipt">
            <span>Your Repair Ticket Code</span>
            <strong>{ticketCode}</strong>
            <small>Save this code to track your repair request.</small>
          </div>
        )}

        <button className="rs-submit-btn" type="submit">
          Submit Repair Request
        </button>
      </form>
    </div>
  );
}

export default SubmitRepairRequest;