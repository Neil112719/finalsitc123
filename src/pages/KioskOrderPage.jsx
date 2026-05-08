import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import CustomerPage from "../projects/orderkiosk/CustomerPage";
import CashierPage from "../projects/orderkiosk/CashierPage";
import CompletedOrders from "../projects/orderkiosk/CompletedOrders";
import OrderKioskInstructions from "../projects/orderkiosk/OrderKioskInstructions";
import "./styles/orderKioskPage.css";

function KioskOrderPage() {
  const location = useLocation();

  const links = [
    {
      label: "Instructions",
      path: "/projects/order-kiosk/instructions",
    },
    {
      label: "Customer",
      path: "/projects/order-kiosk/customer",
    },
    {
      label: "Cashier",
      path: "/projects/order-kiosk/cashier",
    },
    {
      label: "Completed Orders",
      path: "/projects/order-kiosk/completed-orders",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <main className="okp-page">
      <header className="okp-header">
        <div>
          <h1>Firebase Order Kiosk</h1>
          <p>HTML, CSS, JavaScript, and Firebase Realtime Database Project</p>
        </div>

        <Link className="okp-back-link" to="/">
          Back to Projects
        </Link>
      </header>

      <nav className="okp-tabs">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={isActive(link.path) ? "okp-tab active" : "okp-tab"}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <section className="okp-content">
        <Routes>
          <Route path="/" element={<Navigate to="instructions" replace />} />
          <Route path="instructions" element={<OrderKioskInstructions />} />
          <Route path="customer" element={<CustomerPage />} />
          <Route path="cashier" element={<CashierPage />} />
          <Route path="completed-orders" element={<CompletedOrders />} />
        </Routes>
      </section>
    </main>
  );
}

export default KioskOrderPage;