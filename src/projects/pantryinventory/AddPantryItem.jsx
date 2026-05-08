import { useEffect, useMemo, useState } from "react";
import { onValue, push, ref, remove, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/pantryInventory.css";

const initialForm = {
  itemName: "",
  category: "Food",
  quantity: "",
  unit: "pcs",
  donorName: "",
  expirationDate: "",
  notes: "",
};

function generateItemCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `PNY-${randomNumber}`;
}

function AddPantryItem() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");
  const [itemCode, setItemCode] = useState("");

  useEffect(() => {
    const itemsRef = ref(db, "communityPantryInventory/items");

    const unsubscribe = onValue(itemsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setItems([]);
        return;
      }

      const itemList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      itemList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setItems(itemList);
    });

    return () => unsubscribe();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const searchValue = searchText.toLowerCase();

      return (
        item.itemCode?.toLowerCase().includes(searchValue) ||
        item.itemName?.toLowerCase().includes(searchValue) ||
        item.category?.toLowerCase().includes(searchValue) ||
        item.donorName?.toLowerCase().includes(searchValue) ||
        item.status?.toLowerCase().includes(searchValue)
      );
    });
  }, [items, searchText]);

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
      !formData.itemName.trim() ||
      !formData.quantity ||
      Number(formData.quantity) < 0 ||
      !formData.unit.trim()
    ) {
      setMessage("Please complete all required fields with valid values.");
      return;
    }

    try {
      const newItemCode = generateItemCode();
      const itemsRef = ref(db, "communityPantryInventory/items");
      const newItemRef = push(itemsRef);

      await set(newItemRef, {
        itemCode: newItemCode,
        itemName: formData.itemName.trim(),
        category: formData.category,
        quantity: Number(formData.quantity),
        unit: formData.unit.trim(),
        donorName: formData.donorName.trim(),
        expirationDate: formData.expirationDate,
        notes: formData.notes.trim(),
        status: Number(formData.quantity) === 0 ? "Out of Stock" : "Available",
        createdAt: new Date().toISOString(),
        updatedAt: "",
        distributedAt: "",
      });

      setFormData(initialForm);
      setItemCode(newItemCode);
      setMessage("Pantry item added successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to add pantry item.");
    }
  };

  const handleDelete = async (itemId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this pantry item?"
    );

    if (!confirmDelete) return;

    const itemRef = ref(db, `communityPantryInventory/items/${itemId}`);
    await remove(itemRef);
  };

  return (
    <div className="pi-app">
      <div className="pi-section-heading">
        <div>
          <h2>Add Pantry Item</h2>
          <p>Record donated items and supplies for the community pantry.</p>
        </div>

        <div className="pi-count-card">
          <span>{items.length}</span>
          <small>Total Items</small>
        </div>
      </div>

      <form className="pi-form" onSubmit={handleSubmit}>
        <div className="pi-form-grid">
          <label>
            Item Name *
            <input
              type="text"
              name="itemName"
              placeholder="Example: Canned Sardines"
              value={formData.itemName}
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
              <option value="Food">Food</option>
              <option value="Rice and Grains">Rice and Grains</option>
              <option value="Canned Goods">Canned Goods</option>
              <option value="Vegetables">Vegetables</option>
              <option value="Hygiene">Hygiene</option>
              <option value="Medicine">Medicine</option>
              <option value="Clothing">Clothing</option>
              <option value="Others">Others</option>
            </select>
          </label>

          <label>
            Quantity *
            <input
              type="number"
              name="quantity"
              min="0"
              placeholder="Example: 25"
              value={formData.quantity}
              onChange={handleChange}
            />
          </label>

          <label>
            Unit *
            <input
              type="text"
              name="unit"
              placeholder="pcs, packs, kg, bottles"
              value={formData.unit}
              onChange={handleChange}
            />
          </label>

          <label>
            Donor Name
            <input
              type="text"
              name="donorName"
              placeholder="Optional donor name"
              value={formData.donorName}
              onChange={handleChange}
            />
          </label>

          <label>
            Expiration Date
            <input
              type="date"
              name="expirationDate"
              value={formData.expirationDate}
              onChange={handleChange}
            />
          </label>

          <label className="pi-full">
            Notes
            <textarea
              name="notes"
              rows="4"
              placeholder="Example: For senior citizens first."
              value={formData.notes}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="pi-form-message">{message}</p>}

        {itemCode && (
          <div className="pi-receipt">
            <span>Pantry Item Code</span>
            <strong>{itemCode}</strong>
          </div>
        )}

        <button className="pi-submit-btn" type="submit">
          Add Item
        </button>
      </form>

      <section className="pi-controls">
        <input
          type="text"
          placeholder="Search item code, item name, category, donor, or status..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </section>

      <section className="pi-item-list">
        {filteredItems.length === 0 ? (
          <div className="pi-empty-state">
            <h3>No pantry items found</h3>
            <p>Add an item first or change your search keyword.</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <article key={item.id} className="pi-item-card">
              <div className="pi-item-top">
                <div>
                  <span className="pi-item-code">{item.itemCode}</span>
                  <h3>{item.itemName}</h3>
                  <p>{item.category}</p>
                </div>

                <span
                  className={`pi-status ${String(item.status)
                    .replaceAll(" ", "-")
                    .toLowerCase()}`}
                >
                  {item.status}
                </span>
              </div>

              <div className="pi-info-grid">
                <p>
                  <strong>Quantity:</strong> {item.quantity} {item.unit}
                </p>
                <p>
                  <strong>Donor:</strong> {item.donorName || "Anonymous"}
                </p>
                <p>
                  <strong>Expiration:</strong> {item.expirationDate || "-"}
                </p>
                <p>
                  <strong>Notes:</strong> {item.notes || "-"}
                </p>
              </div>

              <button
                className="pi-btn pi-btn-danger"
                type="button"
                onClick={() => handleDelete(item.id)}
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

export default AddPantryItem;