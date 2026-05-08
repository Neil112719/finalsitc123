import { useEffect, useState } from "react";
import {
  ref,
  get,
  set,
  push,
  update,
  remove,
  onValue,
} from "firebase/database";
import { db } from "../../firebase";
import AddProductModal from "./AddProductModal";
import "./styles/cashier.css";

const EMPTY_FORM = {
  name: "",
  price: "",
  image: "",
  categories: "",
};

function CashierPage() {
  const [referenceInput, setReferenceInput] = useState("");
  const [order, setOrder] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState("");

  const [message, setMessage] = useState("");
  const [loadingOrder, setLoadingOrder] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);
  const [productForm, setProductForm] = useState(EMPTY_FORM);

  const defaultCategories = [
    "Meals",
    "Drinks",
    "Pasta",
    "Dessert",
    "Snacks",
    "Add-ons",
    "Rice Meals",
    "Chicken",
    "Burger",
    "Salad",
  ];

  useEffect(() => {
    const menuRef = ref(db, "menu");

    const unsubscribe = onValue(menuRef, (snapshot) => {
      if (!snapshot.exists()) {
        setMenuItems([]);
        return;
      }

      const data = snapshot.val();

      const formattedMenu = Object.keys(data).map((key) => {
        const item = data[key];

        return {
          id: key,
          name: item.name || "",
          price: Number(item.price) || 0,
          image: item.image || "",
          categories: normalizeCategories(item),
        };
      });

      setMenuItems(formattedMenu);
    });

    return () => unsubscribe();
  }, []);

  const normalizeCategories = (item) => {
    if (Array.isArray(item.categories)) {
      return item.categories;
    }

    if (item.category) {
      return [item.category];
    }

    return ["Uncategorized"];
  };

  const parseCategories = (value) => {
    return value
      .split(",")
      .map((category) => category.trim())
      .filter((category) => category !== "");
  };

  const categoriesToText = (categories) => {
    if (!categories || categories.length === 0) {
      return "Uncategorized";
    }

    return categories.join(", ");
  };

  const calculateTotal = (items) => {
    return items.reduce((sum, item) => {
      return sum + Number(item.price) * Number(item.quantity);
    }, 0);
  };

  const searchOrder = async () => {
    const code = referenceInput.trim();

    setMessage("");
    setOrder(null);

    if (code.length !== 6) {
      setMessage("Please enter a valid 6-digit reference number.");
      return;
    }

    try {
      setLoadingOrder(true);

      const snapshot = await get(ref(db, `orders/${code}`));

      if (!snapshot.exists()) {
        setMessage("Order not found.");
        return;
      }

      setOrder(snapshot.val());
      setMessage("Order loaded.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to search order.");
    } finally {
      setLoadingOrder(false);
    }
  };

  const updateOrderItems = async (updatedItems) => {
    if (!order) return;

    const updatedTotal = calculateTotal(updatedItems);

    await update(ref(db, `orders/${order.referenceCode}`), {
      items: updatedItems,
      total: updatedTotal,
    });

    setOrder({
      ...order,
      items: updatedItems,
      total: updatedTotal,
    });
  };

  const addProductToOrder = async () => {
    if (!order) {
      setMessage("Please search an order first.");
      return;
    }

    if (order.status === "completed") {
      setMessage("This order is already completed.");
      return;
    }

    if (!selectedProductId) {
      setMessage("Please select a product to add.");
      return;
    }

    const selectedProduct = menuItems.find((item) => item.id === selectedProductId);

    if (!selectedProduct) {
      setMessage("Selected product not found.");
      return;
    }

    const currentItems = order.items || [];

    const existingItem = currentItems.find((item) => item.id === selectedProduct.id);

    let updatedItems;

    if (existingItem) {
      updatedItems = currentItems.map((item) =>
        item.id === selectedProduct.id
          ? {
              ...item,
              quantity: Number(item.quantity) + 1,
            }
          : item
      );
    } else {
      updatedItems = [
        ...currentItems,
        {
          id: selectedProduct.id,
          name: selectedProduct.name,
          price: selectedProduct.price,
          image: selectedProduct.image,
          categories: selectedProduct.categories,
          quantity: 1,
        },
      ];
    }

    try {
      await updateOrderItems(updatedItems);
      setSelectedProductId("");
      setMessage("Product added to order.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to add product to order.");
    }
  };

  const increaseOrderItem = async (id) => {
    if (!order || order.status === "completed") return;

    const updatedItems = (order.items || []).map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: Number(item.quantity) + 1,
          }
        : item
    );

    try {
      await updateOrderItems(updatedItems);
    } catch (error) {
      console.error(error);
      setMessage("Failed to update quantity.");
    }
  };

  const decreaseOrderItem = async (id) => {
    if (!order || order.status === "completed") return;

    const updatedItems = (order.items || [])
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Number(item.quantity) - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0);

    try {
      await updateOrderItems(updatedItems);
    } catch (error) {
      console.error(error);
      setMessage("Failed to update quantity.");
    }
  };

  const removeOrderItem = async (id) => {
    if (!order || order.status === "completed") return;

    const updatedItems = (order.items || []).filter((item) => item.id !== id);

    try {
      await updateOrderItems(updatedItems);
      setMessage("Item removed from order.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to remove item.");
    }
  };

  const completeOrder = async () => {
    if (!order) return;

    if (order.status === "completed") {
      setMessage("This order is already completed.");
      return;
    }

    try {
      await update(ref(db, `orders/${order.referenceCode}`), {
        status: "completed",
        completedAt: new Date().toISOString(),
      });

      setOrder({
        ...order,
        status: "completed",
        completedAt: new Date().toISOString(),
      });

      setMessage("Order marked as completed.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to complete order.");
    }
  };

  const openAddProductModal = () => {
    setEditingItemId(null);
    setProductForm(EMPTY_FORM);
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (item) => {
    setEditingItemId(item.id);
    setProductForm({
      name: item.name,
      price: item.price,
      image: item.image,
      categories: categoriesToText(item.categories),
    });
    setIsProductModalOpen(true);
  };

  const closeProductModal = () => {
    setIsProductModalOpen(false);
    setEditingItemId(null);
    setProductForm(EMPTY_FORM);
  };

  const handleProductFormChange = (field, value) => {
    setProductForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const saveProduct = async () => {
    const name = productForm.name.trim();
    const price = Number(productForm.price);
    const image = productForm.image.trim();
    const categories = parseCategories(productForm.categories);

    setMessage("");

    if (!name) {
      setMessage("Please enter the item name.");
      return;
    }

    if (!price || price <= 0) {
      setMessage("Please enter a valid price.");
      return;
    }

    if (!image) {
      setMessage("Please enter an image link.");
      return;
    }

    if (categories.length === 0) {
      setMessage("Please enter at least one category.");
      return;
    }

    try {
      setSavingProduct(true);

      if (editingItemId) {
        await update(ref(db, `menu/${editingItemId}`), {
          name,
          price,
          image,
          categories,
          updatedAt: new Date().toISOString(),
        });

        setMessage("Product updated.");
      } else {
        const newItemRef = push(ref(db, "menu"));

        await set(newItemRef, {
          name,
          price,
          image,
          categories,
          createdAt: new Date().toISOString(),
        });

        setMessage("Product added.");
      }

      closeProductModal();
    } catch (error) {
      console.error(error);
      setMessage("Failed to save product.");
    } finally {
      setSavingProduct(false);
    }
  };

  const deleteMenuItem = async (itemId) => {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    try {
      await remove(ref(db, `menu/${itemId}`));
      setMessage("Product deleted.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to delete product.");
    }
  };

  const renderCategoryBadges = (categories) => {
    if (!categories || categories.length === 0) return null;

    return (
      <div className="category-list">
        {categories.map((category, index) => (
          <span className="category-badge" key={`${category}-${index}`}>
            {category}
          </span>
        ))}
      </div>
    );
  };

  return (
    <main className="page cashier-page-shell">
      <section className="hero">
        <h1>Cashier Page</h1>
        <p>Search orders, update orders, and manage the menu.</p>
      </section>

      <section className="cashier-card">
        <div className="cashier-section-header">
          <h2>Search Order</h2>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter 6-digit reference number"
            maxLength="6"
            value={referenceInput}
            onChange={(e) => setReferenceInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") searchOrder();
            }}
          />

          <button onClick={searchOrder} disabled={loadingOrder}>
            {loadingOrder ? "Searching..." : "Search"}
          </button>
        </div>

        {message && <p className="message">{message}</p>}
      </section>

      {order && (
        <section className="cashier-card">
          <div className="cashier-section-header">
            <h2>Order Details</h2>
            <span className="order-status-pill">{order.status}</span>
          </div>

          <div className="order-meta">
            <p>
              Reference Number: <strong>{order.referenceCode}</strong>
            </p>
            <p>
              Total: <strong>₱{order.total || 0}</strong>
            </p>
          </div>

          <div className="cashier-items">
            {order.items && order.items.length > 0 ? (
              order.items.map((item) => (
                <div className="cashier-item" key={item.id}>
                  <div className="cashier-item-left">
                    {item.image && <img src={item.image} alt={item.name} />}

                    <div>
                      <strong>{item.name}</strong>
                      <p>
                        ₱{item.price} x {item.quantity}
                      </p>
                      {renderCategoryBadges(item.categories)}

                      {order.status !== "completed" && (
                        <div className="order-item-actions">
                          <button onClick={() => decreaseOrderItem(item.id)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => increaseOrderItem(item.id)}>+</button>
                          <button
                            className="remove-btn"
                            onClick={() => removeOrderItem(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <strong>₱{Number(item.price) * Number(item.quantity)}</strong>
                </div>
              ))
            ) : (
              <p>No items in this order.</p>
            )}
          </div>

          {order.status !== "completed" && (
            <div className="cashier-extra-box">
              <h3>Add Product to Order</h3>

              <div className="search-box">
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                >
                  <option value="">Select product</option>
                  {menuItems.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} - ₱{item.price}
                    </option>
                  ))}
                </select>

                <button onClick={addProductToOrder}>Add to Order</button>
              </div>
            </div>
          )}

          <button
            className="submit-btn"
            onClick={completeOrder}
            disabled={order.status === "completed"}
          >
            {order.status === "completed"
              ? "Already Completed"
              : "Mark as Completed"}
          </button>
        </section>
      )}

      <section className="cashier-card">
        <div className="cashier-section-header">
          <h2>Current Menu</h2>
          <button onClick={openAddProductModal}>+ Add Product</button>
        </div>

        {menuItems.length === 0 ? (
          <div className="empty-menu-state">No menu items yet.</div>
        ) : (
          <div className="menu-grid">
            {menuItems.map((item) => (
              <div className="menu-card" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="menu-card-body">
                  <h3>{item.name}</h3>
                  <p className="menu-price">₱{item.price}</p>
                  {renderCategoryBadges(item.categories)}
                </div>

                <div className="menu-card-actions">
                  <button onClick={() => openEditProductModal(item)}>Edit</button>
                  <button
                    className="remove-btn"
                    onClick={() => deleteMenuItem(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <AddProductModal
        isOpen={isProductModalOpen}
        onClose={closeProductModal}
        onSave={saveProduct}
        form={productForm}
        onChange={handleProductFormChange}
        saving={savingProduct}
        isEditing={Boolean(editingItemId)}
        defaultCategories={defaultCategories}
      />
    </main>
  );
}

export default CashierPage;