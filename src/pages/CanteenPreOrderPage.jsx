import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import CanteenMenuManager from "../projects/canteenpreorder/CanteenMenuManager";
import CanteenCustomerOrder from "../projects/canteenpreorder/CanteenCustomerOrder";
import CanteenStaffOrders from "../projects/canteenpreorder/CanteenStaffOrders";
import CanteenInstructions from "../projects/canteenpreorder/CanteenInstructions";
import "./styles/canteenPreOrderPage.css";

function CanteenPreOrderPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/canteen-pre-order-app/instructions",
    },
    {
      label: "Menu Manager",
      path: "/projects/canteen-pre-order-app/menu",
    },
    {
      label: "Customer Order",
      path: "/projects/canteen-pre-order-app/order",
    },
    {
      label: "Staff Orders",
      path: "/projects/canteen-pre-order-app/staff",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="cpp-page">
      <header className="cpp-page-header">
        <div>
          <p className="cpp-page-eyebrow">Firebase RTDB Sample App</p>
          <h1>Canteen Pre-Order App</h1>
          <p>
            A simple canteen ordering system where staff manage menu items,
            customers submit pre-orders, and staff update order progress in real
            time.
          </p>
        </div>

        <Link className="cpp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="cpp-page-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              isActive(link.path) ? "cpp-page-tab active" : "cpp-page-tab"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="cpp-page-content">
        <Routes>
          <Route
            index
            element={<Navigate to="/projects/canteen-pre-order-app/instructions" />}
          />
          <Route path="instructions" element={<CanteenInstructions />} />
          <Route path="menu" element={<CanteenMenuManager />} />
          <Route path="order" element={<CanteenCustomerOrder />} />
          <Route path="staff" element={<CanteenStaffOrders />} />
        </Routes>
      </section>
    </main>
  );
}

export default CanteenPreOrderPage;