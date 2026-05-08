import { useEffect, useState } from "react";
import { ref, set, get, onValue } from "firebase/database";
import { db } from "../../firebase";
import ConfirmOrderModal from "./ConfirmOrderModal";
import "./styles/customer.css";

function CustomerPage() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [referenceCode, setReferenceCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [menuLoading, setMenuLoading] = useState(true);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  useEffect(() => {
    const menuRef = ref(db, "menu");

    const unsubscribe = onValue(menuRef, (snapshot) => {
      if (!snapshot.exists()) {
        setProducts([]);
        setMenuLoading(false);
        return;
      }

      const data = snapshot.val();

      const formattedProducts = Object.keys(data).map((key) => {
        const item = data[key];

        return {
          id: key,
          name: item.name,
          price: Number(item.price),
          image: item.image,
          categories: getItemCategories(item),
        };
      });

      setProducts(formattedProducts);
      setMenuLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const getItemCategories = (item) => {
    if (Array.isArray(item.categories)) {
      return item.categories;
    }

    if (item.category) {
      return [item.category];
    }

    return ["Uncategorized"];
  };

  const categories = [
    "All",
    ...new Set(products.flatMap((product) => product.categories)),
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) =>
          product.categories.includes(selectedCategory)
        );

  const total = cart.reduce((sum, item) => {
    return sum + Number(item.price) * Number(item.quantity);
  }, 0);

  const totalItems = cart.reduce((sum, item) => {
    return sum + Number(item.quantity);
  }, 0);

  const addToCart = (product) => {
    setReferenceCode("");

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...prevCart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          categories: product.categories,
          quantity: 1,
        },
      ];
    });
  };

  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const generateSixDigitCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const generateUniqueCode = async () => {
    let code;
    let exists = true;

    while (exists) {
      code = generateSixDigitCode();

      const orderRef = ref(db, `orders/${code}`);
      const snapshot = await get(orderRef);

      exists = snapshot.exists();
    }

    return code;
  };

  const submitOrder = async () => {
    if (cart.length === 0) {
      alert("Please select at least one item.");
      return;
    }

    try {
      setLoading(true);

      const code = await generateUniqueCode();

      const orderData = {
        referenceCode: code,
        items: cart,
        total,
        status: "pending",
        createdAt: new Date().toISOString(),
      };

      await set(ref(db, `orders/${code}`), orderData);

      setReferenceCode(code);
      setCart([]);
      setIsConfirmModalOpen(false);
    } catch (error) {
      console.error(error);
      alert("Failed to submit order.");
    } finally {
      setLoading(false);
    }
  };

  const renderCategoryText = (categories) => {
    if (!categories || categories.length === 0) {
      return "Uncategorized";
    }

    return categories.join(", ");
  };

  return (
    <main className="customer-kiosk-page">
      <aside className="customer-category-panel">
        <h2>Categories</h2>

        <div className="customer-category-list">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "customer-category-button active"
                  : "customer-category-button"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </aside>

      <section className="customer-product-panel">
        <div className="customer-product-header">
          <div>
            <h1>Product List</h1>
            <p>{selectedCategory} products</p>
          </div>

          {referenceCode && (
            <div className="customer-reference-box">
              <span>Reference No.</span>
              <strong>{referenceCode}</strong>
            </div>
          )}
        </div>

        {menuLoading ? (
          <div className="customer-empty-state">Loading menu...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="customer-empty-state">
            No products found in this category.
          </div>
        ) : (
          <div className="customer-product-grid">
            {filteredProducts.map((product) => (
              <div className="customer-product-card" key={product.id}>
                <img src={product.image} alt={product.name} />

                <div className="customer-product-info">
                  <span>{renderCategoryText(product.categories)}</span>
                  <h3>{product.name}</h3>
                  <p>₱{product.price}</p>
                </div>

                <button onClick={() => addToCart(product)}>Add</button>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="customer-bottom-bar">
        <button
          className="customer-cart-button"
          onClick={() => setIsConfirmModalOpen(true)}
        >
          🛒 Cart
          {totalItems > 0 && <span>{totalItems}</span>}
        </button>

        <div className="customer-total-box">
          <span>Total</span>
          <strong>₱{total}</strong>
        </div>
      </footer>

      {isConfirmModalOpen && (
        <ConfirmOrderModal
          cart={cart}
          total={total}
          loading={loading}
          onClose={() => setIsConfirmModalOpen(false)}
          onSubmit={submitOrder}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeItem}
          renderCategoryText={renderCategoryText}
        />
      )}
    </main>
  );
}

export default CustomerPage;