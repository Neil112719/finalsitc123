import { useState } from "react";
import { push, ref, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/cafeMusic.css";

const initialForm = {
  customerName: "",
  songTitle: "",
  artistName: "",
  genre: "Pop",
  dedication: "",
  tableNumber: "",
};

function generateRequestCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `MUS-${randomNumber}`;
}

function SubmitSongRequest() {
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [requestCode, setRequestCode] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.customerName.trim() || !formData.songTitle.trim()) {
      setMessage("Please enter your name and song title.");
      return;
    }

    try {
      const newRequestCode = generateRequestCode();
      const requestsRef = ref(db, "cafeMusicRequestApp/requests");
      const newRequestRef = push(requestsRef);

      await set(newRequestRef, {
        requestCode: newRequestCode,
        customerName: formData.customerName.trim(),
        songTitle: formData.songTitle.trim(),
        artistName: formData.artistName.trim(),
        genre: formData.genre,
        dedication: formData.dedication.trim(),
        tableNumber: formData.tableNumber.trim(),
        status: "Pending",
        staffRemarks: "",
        queueNumber: Date.now(),
        createdAt: new Date().toISOString(),
        updatedAt: "",
        playedAt: "",
      });

      setFormData(initialForm);
      setRequestCode(newRequestCode);
      setMessage("Song request submitted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit song request.");
    }
  };

  return (
    <div className="cm-app">
      <div className="cm-section-heading">
        <div>
          <h2>Request a Song</h2>
          <p>Submit a song request for the cafe playlist.</p>
        </div>
      </div>

      <form className="cm-form" onSubmit={handleSubmit}>
        <div className="cm-form-grid">
          <label>
            Customer Name *
            <input
              type="text"
              name="customerName"
              placeholder="Example: Ana"
              value={formData.customerName}
              onChange={handleChange}
            />
          </label>

          <label>
            Table Number
            <input
              type="text"
              name="tableNumber"
              placeholder="Example: Table 5"
              value={formData.tableNumber}
              onChange={handleChange}
            />
          </label>

          <label>
            Song Title *
            <input
              type="text"
              name="songTitle"
              placeholder="Example: Perfect"
              value={formData.songTitle}
              onChange={handleChange}
            />
          </label>

          <label>
            Artist Name
            <input
              type="text"
              name="artistName"
              placeholder="Example: Ed Sheeran"
              value={formData.artistName}
              onChange={handleChange}
            />
          </label>

          <label>
            Genre
            <select name="genre" value={formData.genre} onChange={handleChange}>
              <option value="Pop">Pop</option>
              <option value="OPM">OPM</option>
              <option value="Acoustic">Acoustic</option>
              <option value="Jazz">Jazz</option>
              <option value="R&B">R&B</option>
              <option value="Rock">Rock</option>
              <option value="K-Pop">K-Pop</option>
              <option value="Others">Others</option>
            </select>
          </label>

          <label className="cm-full">
            Dedication / Message
            <textarea
              name="dedication"
              rows="4"
              placeholder="Optional message or dedication..."
              value={formData.dedication}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="cm-form-message">{message}</p>}

        {requestCode && (
          <div className="cm-receipt">
            <span>Your Song Request Code</span>
            <strong>{requestCode}</strong>
            <small>Save this code if you want to check your request later.</small>
          </div>
        )}

        <button className="cm-submit-btn" type="submit">
          Submit Song Request
        </button>
      </form>
    </div>
  );
}

export default SubmitSongRequest;