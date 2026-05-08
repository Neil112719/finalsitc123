import { useState } from "react";
import { push, ref, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/lostFound.css";

const initialForm = {
  type: "Lost",
  itemName: "",
description: "",  
  location: "",
  contact: "",
  imageUrl: "",
};

function AddLostFoundItem() {
  const [formData, setFormData] = useState(initialForm);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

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
      !formData.type ||
      !formData.itemName ||
      !formData.description ||
      !formData.location ||
      !formData.contact
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    setIsSaving(true);
    setMessage("");

    try {
      const itemsRef = ref(db, "lostFoundItems");
      const newItemRef = push(itemsRef);

      await set(newItemRef, {
        ...formData,
        itemName: formData.itemName.trim(),
        description: formData.description.trim(),
        location: formData.location.trim(),
        contact: formData.contact.trim(),
        imageUrl: formData.imageUrl.trim(),
        status: "Open",
        createdAt: Date.now(),
      });

      setFormData(initialForm);
      setMessage("Item posted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to post item. Please check your Firebase setup.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="lf-app">
      <div className="lf-section-heading">
        <div>
          <h2>Add Lost or Found Item</h2>
          <p>Create a new post for the public board.</p>
        </div>
      </div>

      <form className="lf-form" onSubmit={handleSubmit}>
        <div className="lf-form-grid">
          <label>
            Item Type
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>
          </label>

          <label>
            Item Name
            <input
              type="text"
              name="itemName"
              placeholder="Example: Black Wallet"
              value={formData.itemName}
              onChange={handleChange}
            />
          </label>

          <label>
            Location
            <input
              type="text"
              name="location"
              placeholder="Example: Cafeteria"
              value={formData.location}
              onChange={handleChange}
            />
          </label>

          <label>
            Contact Information
            <input
              type="text"
              name="contact"
              placeholder="Example: 09123456789"
              value={formData.contact}
              onChange={handleChange}
            />
          </label>

          <label className="lf-full">
            Image URL
            <input
              type="url"
              name="imageUrl"
              placeholder="Paste image link here"
              value={formData.imageUrl}
              onChange={handleChange}
            />
          </label>

          <label className="lf-full">
            Description
            <textarea
              name="description"
              placeholder="Describe the item..."
              value={formData.description}
              onChange={handleChange}
              rows="5"
            />
          </label>
        </div>

        {message && <p className="lf-form-message">{message}</p>}

        <button className="lf-submit-btn" type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Post Item"}
        </button>
      </form>
    </div>
  );
}

export default AddLostFoundItem;