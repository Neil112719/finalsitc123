import { useState } from "react";
import { push, ref, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/helpDesk.css";

const initialForm = {
  requesterName: "",
  requesterContact: "",
  department: "",
  category: "Computer Problem",
  priority: "Medium",
  subject: "",
  description: "",
  location: "",
};

function generateTicketCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `TCK-${randomNumber}`;
}

function HelpDeskRequester() {
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [ticketCode, setTicketCode] = useState("");
  const [isSaving, setIsSaving] = useState(false);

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
      !formData.requesterName.trim() ||
      !formData.requesterContact.trim() ||
      !formData.department.trim() ||
      !formData.subject.trim() ||
      !formData.description.trim()
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    setIsSaving(true);
    setMessage("");
    setTicketCode("");

    try {
      const newTicketCode = generateTicketCode();
      const ticketsRef = ref(db, "helpDeskTickets");
      const newTicketRef = push(ticketsRef);

      await set(newTicketRef, {
        ticketCode: newTicketCode,
        requesterName: formData.requesterName.trim(),
        requesterContact: formData.requesterContact.trim(),
        department: formData.department.trim(),
        category: formData.category,
        priority: formData.priority,
        subject: formData.subject.trim(),
        description: formData.description.trim(),
        location: formData.location.trim(),
        status: "Open",
        assignedTo: "",
        staffNotes: "",
        createdAt: new Date().toISOString(),
        updatedAt: "",
        resolvedAt: "",
      });

      setFormData(initialForm);
      setTicketCode(newTicketCode);
      setMessage("Ticket submitted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit ticket. Please check Firebase setup.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="hd-app">
      <div className="hd-section-heading">
        <div>
          <h2>Submit Help Desk Ticket</h2>
          <p>Report an issue or request support from the staff.</p>
        </div>
      </div>

      <form className="hd-form" onSubmit={handleSubmit}>
        <div className="hd-form-grid">
          <label>
            Requester Name *
            <input
              type="text"
              name="requesterName"
              placeholder="Example: Juan Dela Cruz"
              value={formData.requesterName}
              onChange={handleChange}
            />
          </label>

          <label>
            Contact Information *
            <input
              type="text"
              name="requesterContact"
              placeholder="Example: 09123456789 or email"
              value={formData.requesterContact}
              onChange={handleChange}
            />
          </label>

          <label>
            Department / Section *
            <input
              type="text"
              name="department"
              placeholder="Example: BSIT Department"
              value={formData.department}
              onChange={handleChange}
            />
          </label>

          <label>
            Location
            <input
              type="text"
              name="location"
              placeholder="Example: Computer Lab 2"
              value={formData.location}
              onChange={handleChange}
            />
          </label>

          <label>
            Category
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Computer Problem">Computer Problem</option>
              <option value="Internet / Network Problem">
                Internet / Network Problem
              </option>
              <option value="Account or Login Concern">
                Account or Login Concern
              </option>
              <option value="Printer or Equipment Issue">
                Printer or Equipment Issue
              </option>
              <option value="Software Installation Request">
                Software Installation Request
              </option>
              <option value="Room or Facility Concern">
                Room or Facility Concern
              </option>
              <option value="Website or System Bug">Website or System Bug</option>
              <option value="General Support Request">
                General Support Request
              </option>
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
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </label>

          <label className="hd-full">
            Subject *
            <input
              type="text"
              name="subject"
              placeholder="Example: Computer will not turn on"
              value={formData.subject}
              onChange={handleChange}
            />
          </label>

          <label className="hd-full">
            Description *
            <textarea
              name="description"
              rows="5"
              placeholder="Describe the issue or request..."
              value={formData.description}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="hd-form-message">{message}</p>}

        {ticketCode && (
          <div className="hd-ticket-receipt">
            <span>Your Ticket Code</span>
            <strong>{ticketCode}</strong>
          </div>
        )}

        <button className="hd-submit-btn" type="submit" disabled={isSaving}>
          {isSaving ? "Submitting..." : "Submit Ticket"}
        </button>
      </form>
    </div>
  );
}

export default HelpDeskRequester;