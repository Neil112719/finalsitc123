import { useEffect, useMemo, useState } from "react";
import { get, onValue, push, ref, set, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/canteenPreOrder.css";

const initialCustomer = {
  customerName: "",
  contactNumber: "",
  pickupTime: "",
  notes: "",
};

function generateOrderCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `ORD-${randomNumber}`;
}

function CanteenCustomerOrder() {
  const [menuItems, setMenuItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState({});
  const [customerData, setCustomerData] = useState(initialCustomer);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [message, setMessage] = useState("");
  const [orderCode, setOrderCode] = useState("");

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

  const availableItems = useMemo(() => {
    return menuItems.filter((item) => {
      const isAvailable = item.status === "Available" && Number(item.stock) > 0;
      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      return isAvailable && matchesCategory;
    });
  }, [menuItems, categoryFilter]);

  const categories = useMemo(() => {
    const categorySet = new Set(menuItems.map((item) => item.category));
    return ["All", ...Array.from(categorySet)];
  }, [menuItems]);

  const cartItems = useMemo(() => {
    return Object.entries(selectedItems)
      .map(([itemId, quantity]) => {
        const item = menuItems.find((menuItem) => menuItem.id === itemId);

        if (!item || quantity <= 0) return null;

        return {
          itemId,
          itemName: item.itemName,
          price: Number(item.price),
          quantity,
          subtotal: Number(item.price) * quantity,
        };
      })
      .filter(Boolean);
  }, [selectedItems, menuItems]);

  const totalAmount = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

  const handleCustomerChange = (event) => {
    const { name, value } = event.target;

    setCustomerData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleQuantityChange = (itemId, quantity) => {
    const parsedQuantity = Number(quantity);

    setSelectedItems((previous) => ({
      ...previous,
      [itemId]: parsedQuantity < 0 ? 0 : parsedQuantity,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !customerData.customerName.trim() ||
      !customerData.contactNumber.trim() ||
      !customerData.pickupTime
    ) {
      setMessage("Please complete customer name, contact number, and pickup time.");
      return;
    }

    if (cartItems.length === 0) {
      setMessage("Please select at least one menu item.");
      return;
    }

    try {
      for (const cartItem of cartItems) {
        const itemRef = ref(db, `canteenPreOrderApp/menuItems/${cartItem.itemId}`);
        const snapshot = await get(itemRef);
        const itemData = snapshot.val();

        if (!itemData || Number(itemData.stock) < cartItem.quantity) {
          setMessage(`${cartItem.itemName} does not have enough stock.`);
          return;
        }
      }

      const newOrderCode = generateOrderCode();
      const ordersRef = ref(db, "canteenPreOrderApp/orders");
      const newOrderRef = push(ordersRef);

      await set(newOrderRef, {
        orderCode: newOrderCode,
        customerName: customerData.customerName.trim(),
        contactNumber: customerData.contactNumber.trim(),
        pickupTime: customerData.pickupTime,
        notes: customerData.notes.trim(),
        items: cartItems,
        totalAmount,
        status: "Pending",
        paidStatus: "Unpaid",
        createdAt: new Date().toISOString(),
        updatedAt: "",
        claimedAt: "",
      });

      for (const cartItem of cartItems) {
        const itemRef = ref(db, `canteenPreOrderApp/menuItems/${cartItem.itemId}`);
        const snapshot = await get(itemRef);
        const itemData = snapshot.val();

        const newStock = Number(itemData.stock) - cartItem.quantity;

        await update(itemRef, {
          stock: newStock,
          status: newStock > 0 ? itemData.status : "Unavailable",
          updatedAt: new Date().toISOString(),
        });
      }

      setSelectedItems({});
      setCustomerData(initialCustomer);
      setOrderCode(newOrderCode);
      setMessage("Order submitted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit order.");
    }
  };

  return (
    <div className="cp-app">
      <div className="cp-section-heading">
        <div>
          <h2>Customer Pre-Order</h2>
          <p>Select menu items and submit your canteen order.</p>
        </div>
      </div>

      <form className="cp-form" onSubmit={handleSubmit}>
        <div className="cp-form-grid">
          <label>
            Customer Name *
            <input
              type="text"
              name="customerName"
              placeholder="Example: Juan Dela Cruz"
              value={customerData.customerName}
              onChange={handleCustomerChange}
            />
          </label>

          <label>
            Contact Number *
            <input
              type="text"
              name="contactNumber"
              placeholder="Example: 09123456789"
              value={customerData.contactNumber}
              onChange={handleCustomerChange}
            />
          </label>

          <label>
            Pickup Time *
            <input
              type="time"
              name="pickupTime"
              value={customerData.pickupTime}
              onChange={handleCustomerChange}
            />
          </label>

          <label>
            Category Filter
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="cp-full">
            Notes
            <textarea
              name="notes"
              rows="3"
              placeholder="Example: No spicy sauce."
              value={customerData.notes}
              onChange={handleCustomerChange}
            />
          </label>
        </div>

        <section className="cp-order-menu">
          {availableItems.length === 0 ? (
            <div className="cp-empty-state">
              <h3>No available menu items</h3>
              <p>Add menu items first or change the category filter.</p>
            </div>
          ) : (
            availableItems.map((item) => (
              <article key={item.id} className="cp-order-item">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.itemName} />
                ) : (
                  <div className="cp-order-image-placeholder">Food</div>
                )}

                <div>
                  <h3>{item.itemName}</h3>
                  <p>{item.category}</p>
                  <strong>₱{Number(item.price).toFixed(2)}</strong>
                  <small>Stock: {item.stock}</small>
                </div>

                <input
                  type="number"
                  min="0"
                  max={item.stock}
                  value={selectedItems[item.id] || ""}
                  placeholder="Qty"
                  onChange={(event) =>
                    handleQuantityChange(item.id, event.target.value)
                  }
                />
              </article>
            ))
          )}
        </section>

        <div className="cp-total-box">
          Total Amount: <strong>₱{totalAmount.toFixed(2)}</strong>
        </div>

        {message && <p className="cp-form-message">{message}</p>}

        {orderCode && (
          <div className="cp-receipt">
            <span>Your Order Code</span>
            <strong>{orderCode}</strong>
          </div>
        )}

        <button className="cp-submit-btn" type="submit">
          Submit Pre-Order
        </button>
      </form>
    </div>
  );
}

export default CanteenCustomerOrder;