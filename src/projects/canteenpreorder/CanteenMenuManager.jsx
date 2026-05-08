import { useEffect, useMemo, useState } from "react";
import { onValue, push, ref, remove, set, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/canteenPreOrder.css";

const initialForm = {
  itemName: "",
  category: "Rice Meal",
  price: "",
  stock: "",
  imageUrl: "",
  description: "",
};

function CanteenMenuManager() {
  const [menuItems, setMenuItems] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const menuRef = ref(db, "canteenPreOrderApp/menuItems");

    const unsubscribe = onValue(menuRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setMenuItems([]);
        return;
      }

      const itemList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      itemList.sort((a, b) => a.itemName.localeCompare(b.itemName));
      setMenuItems(itemList);
    });

    return () => unsubscribe();
  }, []);

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const searchValue = searchText.toLowerCase();

      return (
        item.itemName?.toLowerCase().includes(searchValue) ||
        item.category?.toLowerCase().includes(searchValue) ||
        item.status?.toLowerCase().includes(searchValue)
      );
    });
  }, [menuItems, searchText]);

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
      !formData.price ||
      Number(formData.price) <= 0 ||
      !formData.stock ||
      Number(formData.stock) < 0
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    try {
      const menuRef = ref(db, "canteenPreOrderApp/menuItems");
      const newItemRef = push(menuRef);

      await set(newItemRef, {
        itemName: formData.itemName.trim(),
        category: formData.category,
        price: Number(formData.price),
        stock: Number(formData.stock),
        imageUrl: formData.imageUrl.trim(),
        description: formData.description.trim(),
        status: Number(formData.stock) > 0 ? "Available" : "Unavailable",
        createdAt: new Date().toISOString(),
        updatedAt: "",
      });

      setFormData(initialForm);
      setMessage("Menu item added successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to add menu item.");
    }
  };

  const handleStatusUpdate = async (item, newStatus) => {
    const itemRef = ref(db, `canteenPreOrderApp/menuItems/${item.id}`);

    await update(itemRef, {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    });

    setMessage(`${item.itemName} updated to ${newStatus}.`);
  };

  const handleStockUpdate = async (item) => {
    const newStock = window.prompt("Enter new stock:", item.stock);

    if (newStock === null) return;

    const parsedStock = Number(newStock);

    if (Number.isNaN(parsedStock) || parsedStock < 0) {
      setMessage("Invalid stock value.");
      return;
    }

    const itemRef = ref(db, `canteenPreOrderApp/menuItems/${item.id}`);

    await update(itemRef, {
      stock: parsedStock,
      status: parsedStock > 0 ? "Available" : "Unavailable",
      updatedAt: new Date().toISOString(),
    });

    setMessage(`${item.itemName} stock updated.`);
  };

  const handleDelete = async (itemId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this menu item?"
    );

    if (!confirmDelete) return;

    const itemRef = ref(db, `canteenPreOrderApp/menuItems/${itemId}`);
    await remove(itemRef);
  };

  return (
    <div className="cp-app">
      <div className="cp-section-heading">
        <div>
          <h2>Menu Manager</h2>
          <p>Add food items and manage availability.</p>
        </div>

        <div className="cp-count-card">
          <span>{menuItems.length}</span>
          <small>Menu Items</small>
        </div>
      </div>

      <form className="cp-form" onSubmit={handleSubmit}>
        <div className="cp-form-grid">
          <label>
            Item Name *
            <input
              type="text"
              name="itemName"
              placeholder="Example: Chicken Rice Meal"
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
              <option value="Rice Meal">Rice Meal</option>
              <option value="Snack">Snack</option>
              <option value="Drink">Drink</option>
              <option value="Dessert">Dessert</option>
              <option value="Combo Meal">Combo Meal</option>
            </select>
          </label>

          <label>
            Price *
            <input
              type="number"
              name="price"
              min="1"
              placeholder="Example: 75"
              value={formData.price}
              onChange={handleChange}
            />
          </label>

          <label>
            Stock *
            <input
              type="number"
              name="stock"
              min="0"
              placeholder="Example: 20"
              value={formData.stock}
              onChange={handleChange}
            />
          </label>

          <label className="cp-full">
            Image URL
            <input
              type="text"
              name="imageUrl"
              placeholder="Optional image link"
              value={formData.imageUrl}
              onChange={handleChange}
            />
          </label>

          <label className="cp-full">
            Description
            <textarea
              name="description"
              rows="3"
              placeholder="Short description of the food item..."
              value={formData.description}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="cp-form-message">{message}</p>}

        <button className="cp-submit-btn" type="submit">
          Add Menu Item
        </button>
      </form>

      <section className="cp-controls">
        <input
          type="text"
          placeholder="Search item name, category, or status..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </section>

      <section className="cp-menu-grid">
        {filteredItems.length === 0 ? (
          <div className="cp-empty-state">
            <h3>No menu items found</h3>
            <p>Add menu items first or change your search keyword.</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <article key={item.id} className="cp-menu-card">
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.itemName} />
              ) : (
                <div className="cp-image-placeholder">No Image</div>
              )}

              <div className="cp-menu-body">
                <span
                  className={`cp-status ${String(item.status).toLowerCase()}`}
                >
                  {item.status}
                </span>

                <h3>{item.itemName}</h3>
                <p>{item.description || "No description provided."}</p>

                <div className="cp-info-grid">
                  <p>
                    <strong>Category:</strong> {item.category}
                  </p>
                  <p>
                    <strong>Price:</strong> ₱{Number(item.price).toFixed(2)}
                  </p>
                  <p>
                    <strong>Stock:</strong> {item.stock}
                  </p>
                </div>

                <div className="cp-action-row">
                  <button
                    className="cp-btn cp-btn-success"
                    type="button"
                    onClick={() => handleStatusUpdate(item, "Available")}
                  >
                    Available
                  </button>

                  <button
                    className="cp-btn cp-btn-warning"
                    type="button"
                    onClick={() => handleStatusUpdate(item, "Unavailable")}
                  >
                    Unavailable
                  </button>

                  <button
                    className="cp-btn cp-btn-secondary"
                    type="button"
                    onClick={() => handleStockUpdate(item)}
                  >
                    Stock
                  </button>

                  <button
                    className="cp-btn cp-btn-danger"
                    type="button"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default CanteenMenuManager;