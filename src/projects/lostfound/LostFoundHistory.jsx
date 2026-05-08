import { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";
import { db } from "../../firebase";
import "./styles/lostFound.css";

function LostFoundHistory() {
  const [items, setItems] = useState([]);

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

  return (
    <div className="lf-app">
      <div className="lf-section-heading">
        <div>
          <h2>Item History</h2>
          <p>A simple table view of all posted lost and found records.</p>
        </div>
      </div>

      <div className="lf-table-wrap">
        <table className="lf-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Item</th>
              <th>Location</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Posted</th>
            </tr>
          </thead>

          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="6">No records yet.</td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id}>
                  <td>{item.type}</td>
                  <td>{item.itemName}</td>
                  <td>{item.location}</td>
                  <td>{item.contact}</td>
                  <td>{item.status}</td>
                  <td>{new Date(item.createdAt).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LostFoundHistory;