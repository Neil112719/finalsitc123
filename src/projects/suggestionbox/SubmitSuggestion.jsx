import { useState } from "react";
import { push, ref, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/suggestionBox.css";

const initialForm = {
  category: "General",
  title: "",
  message: "",
  urgency: "Normal",
};

function generateSuggestionCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `SGT-${randomNumber}`;
}

function SubmitSuggestion() {
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [suggestionCode, setSuggestionCode] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.title.trim() || !formData.message.trim()) {
      setMessage("Please enter a suggestion title and message.");
      return;
    }

    try {
      const newSuggestionCode = generateSuggestionCode();
      const suggestionsRef = ref(db, "anonymousSuggestionBox/suggestions");
      const newSuggestionRef = push(suggestionsRef);

      await set(newSuggestionRef, {
        suggestionCode: newSuggestionCode,
        category: formData.category,
        title: formData.title.trim(),
        message: formData.message.trim(),
        urgency: formData.urgency,
        status: "New",
        staffResponse: "",
        createdAt: new Date().toISOString(),
        updatedAt: "",
        resolvedAt: "",
      });

      setFormData(initialForm);
      setSuggestionCode(newSuggestionCode);
      setMessage("Suggestion submitted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit suggestion.");
    }
  };

  return (
    <div className="sb-app">
      <div className="sb-section-heading">
        <div>
          <h2>Submit Anonymous Suggestion</h2>
          <p>
            Share your suggestion without providing your name or personal
            information.
          </p>
        </div>
      </div>

      <form className="sb-form" onSubmit={handleSubmit}>
        <div className="sb-form-grid">
          <label>
            Category
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="General">General</option>
              <option value="Facilities">Facilities</option>
              <option value="Classroom">Classroom</option>
              <option value="Canteen">Canteen</option>
              <option value="Events">Events</option>
              <option value="Safety">Safety</option>
              <option value="Services">Services</option>
            </select>
          </label>

          <label>
            Urgency
            <select
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Normal">Normal</option>
              <option value="High">High</option>
            </select>
          </label>

          <label className="sb-full">
            Suggestion Title *
            <input
              type="text"
              name="title"
              placeholder="Example: Add more trash bins near the canteen"
              value={formData.title}
              onChange={handleChange}
            />
          </label>

          <label className="sb-full">
            Suggestion Message *
            <textarea
              name="message"
              rows="6"
              placeholder="Write your suggestion here..."
              value={formData.message}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="sb-form-message">{message}</p>}

        {suggestionCode && (
          <div className="sb-receipt">
            <span>Your Suggestion Code</span>
            <strong>{suggestionCode}</strong>
            <small>
              Save this code if you want to check your suggestion later.
            </small>
          </div>
        )}

        <button className="sb-submit-btn" type="submit">
          Submit Suggestion
        </button>
      </form>
    </div>
  );
}

export default SubmitSuggestion;