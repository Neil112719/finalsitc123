import { useEffect, useMemo, useState } from "react";
import { onValue, ref } from "firebase/database";
import { db } from "../../firebase";
import "./styles/pantryInventory.css";

function PantryBoard() {
  const [items, setItems] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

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

      itemList.sort((a, b) => a.itemName.localeCompare(b.itemName));
      setItems(itemList);
    });

    return () => unsubscribe();
  }, []);

  const categories = useMemo(() => {
    const categorySet = new Set(items.map((item) => item.category));
    return ["All", ...Array.from(categorySet)];
  }, [items]);

  const availableItems = useMemo(() => {
    return items.filter((item) => item.status === "Available");
  }, [items]);

  const filteredItems = useMemo(() => {
    return availableItems.filter((item) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        item.itemCode?.toLowerCase().includes(searchValue) ||
        item.itemName?.toLowerCase().includes(searchValue) ||
        item.category?.toLowerCase().includes(searchValue);

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [availableItems, searchText, categoryFilter]);

  return (
    <div className="pi-app">
      <div className="pi-section-heading">
        <div>
          <h2>Pantry Board</h2>
          <p>View currently available community pantry items.</p>
        </div>

        <div className="pi-count-card">
          <span>{filteredItems.length}</span>
          <small>Available Items</small>
        </div>
      </div>

      <section className="pi-controls pi-board-controls">
        <input
          type="text"
          placeholder="Search item code, item name, or category..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>
      </section>

      <section className="pi-board-grid">
        {filteredItems.length === 0 ? (
          <div className="pi-empty-state">
            <h3>No available pantry items</h3>
            <p>Please check again later.</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <article key={item.id} className="pi-board-card">
              <span className="pi-item-code">{item.itemCode}</span>
              <h3>{item.itemName}</h3>
              <p className="pi-board-category">{item.category}</p>

              <div className="pi-board-quantity">
                <strong>
                  {item.quantity} {item.unit}
                </strong>
                <span>Available</span>
              </div>

              <p>
                <strong>Expiration:</strong> {item.expirationDate || "No date"}
              </p>

              <p>
                <strong>Notes:</strong> {item.notes || "-"}
              </p>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default PantryBoard;