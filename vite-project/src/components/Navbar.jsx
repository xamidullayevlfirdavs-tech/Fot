import { NavLink } from "react-router-dom";

function Navbar({
  cartCount,
  wishlistCount,
  ordersCount,
  onOpenCart,
  onOpenOrders,
  theme,
  onToggleTheme
}) {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="logo">
          FOT<span>MOB</span>
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Bosh sahifa
          </NavLink>
          <NavLink to="/shop" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Do'kon
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Biz haqimizda
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Aloqa
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Admin
          </NavLink>
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" onClick={onOpenOrders} title="Buyurtmalarni kuzatish">
            📦 {ordersCount > 0 && <span className="mini-badge">{ordersCount}</span>}
          </button>

          <NavLink to="/shop?wishlist=true" className="icon-btn" title="Sevimlilar">
            ♥ {wishlistCount > 0 && <span className="mini-badge">{wishlistCount}</span>}
          </NavLink>

          <button className="icon-btn" onClick={onToggleTheme} title="Mavzu">
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          <button className="cart-btn" onClick={onOpenCart}>
            Savatcha
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;