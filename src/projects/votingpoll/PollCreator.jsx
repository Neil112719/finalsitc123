import { useState } from "react";
import { push, ref, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/votingPoll.css";

const initialForm = {
  question: "",
  category: "",
  option1: "",
  option2: "",
  option3: "",
  option4: "",
};

function PollCreator() {
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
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

    const options = [
      formData.option1.trim(),
      formData.option2.trim(),
      formData.option3.trim(),
      formData.option4.trim(),
    ].filter((option) => option !== "");

    if (!formData.question.trim() || options.length < 2) {
      setMessage("Please enter a question and at least two options.");
      return;
    }

    setIsSaving(true);
    setMessage("");

    try {
      const pollsRef = ref(db, "votingPollSystem/polls");
      const newPollRef = push(pollsRef);

      const optionData = {};

      options.forEach((optionText, index) => {
        const optionKey = `option${index + 1}`;

        optionData[optionKey] = {
          text: optionText,
          votes: 0,
        };
      });

      await set(newPollRef, {
        question: formData.question.trim(),
        category: formData.category.trim() || "General",
        options: optionData,
        status: "Open",
        createdAt: Date.now(),
        closedAt: null,
      });

      setFormData(initialForm);
      setMessage("Poll created successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to create poll. Please check your Firebase setup.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="vp-app">
      <div className="vp-section-heading">
        <div>
          <h2>Create Poll</h2>
          <p>Create a question and provide at least two voting options.</p>
        </div>
      </div>

      <form className="vp-form" onSubmit={handleSubmit}>
        <div className="vp-form-grid">
          <label className="vp-full">
            Poll Question
            <input
              type="text"
              name="question"
              placeholder="Example: What snack should we prepare for the event?"
              value={formData.question}
              onChange={handleChange}
            />
          </label>

          <label className="vp-full">
            Category
            <input
              type="text"
              name="category"
              placeholder="Example: Event, Classroom, Food, Election"
              value={formData.category}
              onChange={handleChange}
            />
          </label>

          <label>
            Option 1
            <input
              type="text"
              name="option1"
              placeholder="First choice"
              value={formData.option1}
              onChange={handleChange}
            />
          </label>

          <label>
            Option 2
            <input
              type="text"
              name="option2"
              placeholder="Second choice"
              value={formData.option2}
              onChange={handleChange}
            />
          </label>

          <label>
            Option 3
            <input
              type="text"
              name="option3"
              placeholder="Optional"
              value={formData.option3}
              onChange={handleChange}
            />
          </label>

          <label>
            Option 4
            <input
              type="text"
              name="option4"
              placeholder="Optional"
              value={formData.option4}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="vp-form-message">{message}</p>}

        <button className="vp-submit-btn" type="submit" disabled={isSaving}>
          {isSaving ? "Creating..." : "Create Poll"}
        </button>
      </form>
    </div>
  );
}

export default PollCreator;