import { useEffect, useMemo, useState } from "react";
import { onValue, ref, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/pantryInventory.css";

function PantryStaffPanel() {
  const [items, setItems] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState("");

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

      const matchesSearch =
        item.itemCode?.toLowerCase().includes(searchValue) ||
        item.itemName?.toLowerCase().includes(searchValue) ||
        item.category?.toLowerCase().includes(searchValue) ||
        item.donorName?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [items, searchText, statusFilter]);

  const summary = useMemo(() => {
    return {
      available: items.filter((item) => item.status === "Available").length,
      lowStock: items.filter((item) => item.status === "Low Stock").length,
      outOfStock: items.filter((item) => item.status === "Out of Stock").length,
      expired: items.filter((item) => item.status === "Expired").length,
    };
  }, [items]);

  const handleUpdateItem = async (item) => {
    const quantityInput = window.prompt("Enter new quantity:", item.quantity);

    if (quantityInput === null) return;

    const statusInput = window.prompt(
      "Enter status: Available, Low Stock, Out of Stock, Expired, Distributed",
      item.status || "Available"
    );

    if (statusInput === null) return;

    const notesInput = window.prompt("Enter notes:", item.notes || "");

    if (notesInput === null) return;

    const now = new Date().toISOString();
    const newQuantity = Number(quantityInput || 0);
    const newStatus = statusInput.trim();

    const itemRef = ref(db, `communityPantryInventory/items/${item.id}`);

    await update(itemRef, {
      quantity: newQuantity,
      status: newStatus,
      notes: notesInput.trim(),
      updatedAt: now,
      distributedAt:
        newStatus === "Distributed" || newQuantity === 0
          ? now
          : item.distributedAt || "",
    });

    setMessage(`${item.itemCode} updated successfully.`);
  };

  return (
    <div className="pi-app">
      <div className="pi-section-heading">
        <div>
          <h2>Pantry Staff Panel</h2>
          <p>Update item quantity, availability, and inventory status.</p>
        </div>

        <div className="pi-count-card">
          <span>{filteredItems.length}</span>
          <small>Items Shown</small>
        </div>
      </div>

      <section className="pi-summary-grid">
        <div className="pi-summary-card">
          <span>{summary.available}</span>
          <small>Available</small>
        </div>

        <div className="pi-summary-card">
          <span>{summary.lowStock}</span>
          <small>Low Stock</small>
        </div>

        <div className="pi-summary-card">
          <span>{summary.outOfStock}</span>
          <small>Out of Stock</small>
        </div>

        <div className="pi-summary-card">
          <span>{summary.expired}</span>
          <small>Expired</small>
        </div>
      </section>

      <section className="pi-controls pi-staff-controls">
        <input
          type="text"
          placeholder="Search item code, item, category, or donor..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Available">Available</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
          <option value="Expired">Expired</option>
          <option value="Distributed">Distributed</option>
        </select>
      </section>

      {message && <p className="pi-form-message">{message}</p>}

      <section className="pi-item-list">
        {filteredItems.length === 0 ? (
          <div className="pi-empty-state">
            <h3>No pantry items found</h3>
            <p>Try changing your search keyword or filter.</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <article key={item.id} className="pi-item-card">
              <div className="pi-item-top">
                <div>
                  <span className="pi-item-code">{item.itemCode}</span>
                  <h3>{item.itemName}</h3>
                  <p>
                    {item.category} • Donor: {item.donorName || "Anonymous"}
                  </p>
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
                  <strong>Expiration:</strong> {item.expirationDate || "-"}
                </p>
                <p>
                  <strong>Notes:</strong> {item.notes || "-"}
                </p>
                <p>
                  <strong>Created:</strong>{" "}
                  {new Date(item.createdAt).toLocaleString()}
                </p>
                <p>
                  <strong>Updated:</strong>{" "}
                  {item.updatedAt
                    ? new Date(item.updatedAt).toLocaleString()
                    : "-"}
                </p>
              </div>

              <button
                className="pi-btn pi-btn-status"
                type="button"
                onClick={() => handleUpdateItem(item)}
              >
                Update Stock
              </button>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default PantryStaffPanel;