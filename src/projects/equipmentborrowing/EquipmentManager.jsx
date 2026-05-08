import { useEffect, useMemo, useState } from "react";
import { onValue, push, ref, remove, set, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/equipmentBorrowing.css";

const initialForm = {
  equipmentName: "",
  category: "Electronics",
  quantity: "",
  location: "",
  condition: "Good",
  description: "",
};

function EquipmentManager() {
  const [equipment, setEquipment] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const equipmentRef = ref(db, "equipmentBorrowingApp/equipment");

    const unsubscribe = onValue(equipmentRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setEquipment([]);
        return;
      }

      const equipmentList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      equipmentList.sort((a, b) =>
        a.equipmentName.localeCompare(b.equipmentName)
      );

      setEquipment(equipmentList);
    });

    return () => unsubscribe();
  }, []);

  const filteredEquipment = useMemo(() => {
    return equipment.filter((item) => {
      const searchValue = searchText.toLowerCase();

      return (
        item.equipmentName?.toLowerCase().includes(searchValue) ||
        item.category?.toLowerCase().includes(searchValue) ||
        item.location?.toLowerCase().includes(searchValue) ||
        item.status?.toLowerCase().includes(searchValue)
      );
    });
  }, [equipment, searchText]);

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
      !formData.equipmentName.trim() ||
      !formData.quantity ||
      Number(formData.quantity) <= 0 ||
      !formData.location.trim()
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    try {
      const equipmentRef = ref(db, "equipmentBorrowingApp/equipment");
      const newEquipmentRef = push(equipmentRef);

      await set(newEquipmentRef, {
        equipmentName: formData.equipmentName.trim(),
        category: formData.category,
        totalQuantity: Number(formData.quantity),
        availableQuantity: Number(formData.quantity),
        location: formData.location.trim(),
        condition: formData.condition,
        description: formData.description.trim(),
        status: "Available",
        createdAt: new Date().toISOString(),
        updatedAt: "",
      });

      setFormData(initialForm);
      setMessage("Equipment added successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to add equipment.");
    }
  };

  const handleStatusUpdate = async (item, newStatus) => {
    const itemRef = ref(db, `equipmentBorrowingApp/equipment/${item.id}`);

    await update(itemRef, {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    });

    setMessage(`${item.equipmentName} updated to ${newStatus}.`);
  };

  const handleQuantityUpdate = async (item) => {
    const newTotal = window.prompt(
      "Enter new total quantity:",
      item.totalQuantity
    );

    if (newTotal === null) return;

    const parsedTotal = Number(newTotal);

    if (Number.isNaN(parsedTotal) || parsedTotal < 0) {
      setMessage("Invalid quantity value.");
      return;
    }

    const currentlyBorrowed =
      Number(item.totalQuantity) - Number(item.availableQuantity);

    const newAvailable = Math.max(parsedTotal - currentlyBorrowed, 0);

    const itemRef = ref(db, `equipmentBorrowingApp/equipment/${item.id}`);

    await update(itemRef, {
      totalQuantity: parsedTotal,
      availableQuantity: newAvailable,
      status: newAvailable > 0 ? "Available" : "Unavailable",
      updatedAt: new Date().toISOString(),
    });

    setMessage(`${item.equipmentName} quantity updated.`);
  };

  const handleDelete = async (itemId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this equipment?"
    );

    if (!confirmDelete) return;

    const itemRef = ref(db, `equipmentBorrowingApp/equipment/${itemId}`);
    await remove(itemRef);
  };

  return (
    <div className="eb-app">
      <div className="eb-section-heading">
        <div>
          <h2>Equipment Manager</h2>
          <p>Add equipment and manage availability.</p>
        </div>

        <div className="eb-count-card">
          <span>{equipment.length}</span>
          <small>Equipment Items</small>
        </div>
      </div>

      <form className="eb-form" onSubmit={handleSubmit}>
        <div className="eb-form-grid">
          <label>
            Equipment Name *
            <input
              type="text"
              name="equipmentName"
              placeholder="Example: Projector"
              value={formData.equipmentName}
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
              <option value="Electronics">Electronics</option>
              <option value="Sports">Sports</option>
              <option value="Laboratory">Laboratory</option>
              <option value="Audio Visual">Audio Visual</option>
              <option value="Office">Office</option>
              <option value="Tools">Tools</option>
            </select>
          </label>

          <label>
            Quantity *
            <input
              type="number"
              name="quantity"
              min="1"
              placeholder="Example: 5"
              value={formData.quantity}
              onChange={handleChange}
            />
          </label>

          <label>
            Storage Location *
            <input
              type="text"
              name="location"
              placeholder="Example: IT Office"
              value={formData.location}
              onChange={handleChange}
            />
          </label>

          <label>
            Condition
            <select
              name="condition"
              value={formData.condition}
              onChange={handleChange}
            >
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Needs Repair">Needs Repair</option>
            </select>
          </label>

          <label className="eb-full">
            Description
            <textarea
              name="description"
              rows="3"
              placeholder="Example: HDMI projector with remote and cable"
              value={formData.description}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="eb-form-message">{message}</p>}

        <button className="eb-submit-btn" type="submit">
          Add Equipment
        </button>
      </form>

      <section className="eb-controls">
        <input
          type="text"
          placeholder="Search equipment, category, location, or status..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </section>

      <section className="eb-equipment-grid">
        {filteredEquipment.length === 0 ? (
          <div className="eb-empty-state">
            <h3>No equipment found</h3>
            <p>Add equipment first or change your search keyword.</p>
          </div>
        ) : (
          filteredEquipment.map((item) => (
            <article key={item.id} className="eb-equipment-card">
              <div className="eb-equipment-top">
                <div>
                  <span className="eb-category">{item.category}</span>
                  <h3>{item.equipmentName}</h3>
                  <p>{item.location}</p>
                </div>

                <span
                  className={`eb-status ${String(item.status)
                    .replace(" ", "-")
                    .toLowerCase()}`}
                >
                  {item.status}
                </span>
              </div>

              <div className="eb-info-grid">
                <p>
                  <strong>Total:</strong> {item.totalQuantity}
                </p>
                <p>
                  <strong>Available:</strong> {item.availableQuantity}
                </p>
                <p>
                  <strong>Condition:</strong> {item.condition}
                </p>
                <p>
                  <strong>Description:</strong> {item.description || "-"}
                </p>
              </div>

              <div className="eb-action-row">
                <button
                  className="eb-btn eb-btn-status"
                  type="button"
                  onClick={() => handleStatusUpdate(item, "Available")}
                >
                  Available
                </button>

                <button
                  className="eb-btn eb-btn-warning"
                  type="button"
                  onClick={() => handleStatusUpdate(item, "Unavailable")}
                >
                  Unavailable
                </button>

                <button
                  className="eb-btn eb-btn-secondary"
                  type="button"
                  onClick={() => handleStatusUpdate(item, "Maintenance")}
                >
                  Maintenance
                </button>

                <button
                  className="eb-btn eb-btn-status"
                  type="button"
                  onClick={() => handleQuantityUpdate(item)}
                >
                  Quantity
                </button>

                <button
                  className="eb-btn eb-btn-danger"
                  type="button"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default EquipmentManager;