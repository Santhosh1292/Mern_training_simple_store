import { BrowserRouter as Router, Route, Routes, NavLink, Navigate } from "react-router-dom";
import Products from "./pages/Products";
import Users from "./pages/Users";
import Orders from "./pages/Orders";

function App() {
  return (
    <Router>
      <div className="app-shell">
        <header className="topbar">
          <div className="topbar-brand">
            <span className="brand-mark">S</span>
            <div>
              <div className="brand-name">Simple Store</div>
              <div className="brand-subtitle">Ecommerce admin panel</div>
            </div>
          </div>
          <nav className="topbar-nav">
            <NavLink to="/products" className={({ isActive }) => (isActive ? 'topbar-link active' : 'topbar-link')}>Products</NavLink>
            <NavLink to="/orders" className={({ isActive }) => (isActive ? 'topbar-link active' : 'topbar-link')}>Orders</NavLink>
            <NavLink to="/users" className={({ isActive }) => (isActive ? 'topbar-link active' : 'topbar-link')}>Customers</NavLink>
          </nav>
        </header>

        <main className="page-container">
          <Routes>
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/users" element={<Users />} />
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="*" element={<Navigate to="/products" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;