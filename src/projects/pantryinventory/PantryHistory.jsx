import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../../firebase";
import "./styles/pantryInventory.css";

function PantryHistory() {
  const [items, setItems] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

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
      return statusFilter === "All" || item.status === statusFilter;
    });
  }, [items, statusFilter]);

  const handleDelete = async (itemId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this pantry inventory record?"
    );

    if (!confirmDelete) return;

    const itemRef = ref(db, `communityPantryInventory/items/${itemId}`);
    await remove(itemRef);
  };

  return (
    <div className="pi-app">
      <div className="pi-section-heading">
        <div>
          <h2>Pantry Inventory History</h2>
          <p>View all pantry inventory records.</p>
        </div>
      </div>

      <section className="pi-controls pi-history-controls">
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

      <div className="pi-table-wrap">
        <table className="pi-table">
          <thead>
            <tr>
              <th>Item Code</th>
              <th>Item</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Donor</th>
              <th>Expiration</th>
              <th>Status</th>
              <th>Notes</th>
              <th>Created</th>
              <th>Updated</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan="11">No pantry inventory records found.</td>
              </tr>
            ) : (
              filteredItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.itemCode}</td>
                  <td>{item.itemName}</td>
                  <td>{item.category}</td>
                  <td>
                    {item.quantity} {item.unit}
                  </td>
                  <td>{item.donorName || "Anonymous"}</td>
                  <td>{item.expirationDate || "-"}</td>
                  <td>
                    <span
                      className={`pi-status ${String(item.status)
                        .replaceAll(" ", "-")
                        .toLowerCase()}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>{item.notes || "-"}</td>
                  <td>{new Date(item.createdAt).toLocaleString()}</td>
                  <td>
                    {item.updatedAt
                      ? new Date(item.updatedAt).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    <button
                      className="pi-btn pi-btn-danger"
                      type="button"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PantryHistory;