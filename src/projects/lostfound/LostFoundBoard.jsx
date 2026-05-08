import { useEffect, useMemo, useState } from "react";
import { onValue, ref, remove, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/lostFound.css";

function LostFoundBoard() {
  const [items, setItems] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const itemsRef = ref(db, "lostFoundItems");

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

      itemList.sort((a, b) => b.createdAt - a.createdAt);

      setItems(itemList);
    });

    return () => unsubscribe();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        item.itemName?.toLowerCase().includes(searchValue) ||
        item.location?.toLowerCase().includes(searchValue) ||
        item.description?.toLowerCase().includes(searchValue);

      const matchesType = typeFilter === "All" || item.type === typeFilter;
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [items, searchText, typeFilter, statusFilter]);

  const handleMarkAsClaimed = async (itemId) => {
    const itemRef = ref(db, `lostFoundItems/${itemId}`);

    await update(itemRef, {
      status: "Claimed",
      claimedAt: Date.now(),
    });
  };

  const handleReopen = async (itemId) => {
    const itemRef = ref(db, `lostFoundItems/${itemId}`);

    await update(itemRef, {
      status: "Open",
      claimedAt: null,
    });
  };

  const handleDelete = async (itemId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this item?"
    );

    if (!confirmDelete) return;

    const itemRef = ref(db, `lostFoundItems/${itemId}`);
    await remove(itemRef);
  };

  return (
    <div className="lf-app">
      <div className="lf-section-heading">
        <div>
          <h2>Lost and Found Board</h2>
          <p>View, search, filter, and manage all posted items.</p>
        </div>

        <div className="lf-count-card">
          <span>{filteredItems.length}</span>
          <small>Items shown</small>
        </div>
      </div>

      <section className="lf-controls">
        <input
          type="text"
          placeholder="Search by item, location, or description..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
        >
          <option value="All">All Types</option>
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Open">Open</option>
          <option value="Claimed">Claimed</option>
        </select>
      </section>

      {filteredItems.length === 0 ? (
        <div className="lf-empty-state">
          <h3>No items found</h3>
          <p>Try changing your search or filter.</p>
        </div>
      ) : (
        <section className="lf-card-grid">
          {filteredItems.map((item) => (
            <article key={item.id} className="lf-card">
              <div className="lf-card-image-wrap">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.itemName} />
                ) : (
                  <div className="lf-placeholder-image">No Image</div>
                )}

                <span
                  className={
                    item.type === "Lost"
                      ? "lf-badge lf-badge-lost"
                      : "lf-badge lf-badge-found"
                  }
                >
                  {item.type}
                </span>
              </div>

              <div className="lf-card-body">
                <div className="lf-card-title-row">
                  <h3>{item.itemName}</h3>
                  <span
                    className={
                      item.status === "Open"
                        ? "lf-status lf-status-open"
                        : "lf-status lf-status-claimed"
                    }
                  >
                    {item.status}
                  </span>
                </div>

                <p className="lf-description">{item.description}</p>

                <div className="lf-info-list">
                  <p>
                    <strong>Location:</strong> {item.location}
                  </p>
                  <p>
                    <strong>Contact:</strong> {item.contact}
                  </p>
                  <p>
                    <strong>Posted:</strong>{" "}
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="lf-card-actions">
                  {item.status === "Open" ? (
                    <button
                      className="lf-btn lf-btn-success"
                      onClick={() => handleMarkAsClaimed(item.id)}
                    >
                      Mark as Claimed
                    </button>
                  ) : (
                    <button
                      className="lf-btn lf-btn-secondary"
                      onClick={() => handleReopen(item.id)}
                    >
                      Reopen
                    </button>
                  )}

                  <button
                    className="lf-btn lf-btn-danger"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

export default LostFoundBoard;