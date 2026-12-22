import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { initialProducts } from "./data/products";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import QuickViewModal from "./components/QuickViewModal";
import SizeGuideModal from "./components/SizeGuideModal";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminCrud from "./pages/AdminCrud";

const STORAGE_KEY = "fotmob_products_v2";
const THEME_KEY = "fotmob_theme_v1";
const WISHLIST_KEY = "fotmob_wishlist_v1";
const ORDERS_KEY = "fotmob_orders_v1";

function App() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || "dark");
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem(WISHLIST_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem(ORDERS_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState("cart");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  const handleToggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const handleCreate = (newProduct) => {
    setProducts((prev) => [{ ...newProduct, id: Date.now(), rating: 5.0, isNew: true, reviews: [] }, ...prev]);
  };

  const handleUpdate = (id, updatedFields) => {
    setProducts((prev) => prev.map((item) => (item.id === id ? { ...item, ...updatedFields } : item)));
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAdjustStock = (id, delta) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, stock: Math.max(0, Number(item.stock) + delta) } : item
      )
    );
  };

  const handleAddReview = (productId, review) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== productId) return item;
        const updated = [review, ...(item.reviews || [])];
        const avg = updated.reduce((s, r) => s + r.rating, 0) / updated.length;
        return { ...item, reviews: updated, rating: Number(avg.toFixed(1)) };
      })
    );
  };

  const handleAddToCart = (product, selectedSize = "Standart") => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id && i.selectedSize === selectedSize);
      if (exists) {
        return prev.map((i) =>
          i.id === product.id && i.selectedSize === selectedSize ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, selectedSize, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, selectedSize, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id && i.selectedSize === selectedSize ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const handleRemoveCartItem = (id, selectedSize) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.selectedSize === selectedSize)));
  };

  const handlePlaceOrder = ({ payment, phone, address, total }) => {
    const newOrder = {
      code: `FM-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toLocaleDateString("uz-UZ"),
      payment,
      phone,
      address,
      total,
      itemsCount: cart.reduce((s, i) => s + i.qty, 0),
      status: "Qabul qilindi"
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Navbar
          cartCount={cart.reduce((s, i) => s + i.qty, 0)}
          wishlistCount={wishlist.length}
          ordersCount={orders.length}
          onOpenCart={() => { setDrawerTab("cart"); setDrawerOpen(true); }}
          onOpenOrders={() => { setDrawerTab("orders"); setDrawerOpen(true); }}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  products={products}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onQuickView={setQuickViewProduct}
                />
              }
            />
            <Route
              path="/shop"
              element={
                <Shop
                  products={products}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onQuickView={setQuickViewProduct}
                />
              }
            />
            <Route
              path="/product/:id"
              element={
                <ProductDetail
                  products={products}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onAddReview={handleAddReview}
                  onOpenSizeGuide={() => setSizeGuideOpen(true)}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/admin"
              element={
                <AdminCrud
                  products={products}
                  orders={orders}
                  onCreate={handleCreate}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                  onAdjustStock={handleAdjustStock}
                />
              }
            />
          </Routes>
        </main>

        <footer className="footer">
          <div className="container footer-inner">
            <div className="logo">FOT<span>MOB</span></div>
            <p className="muted">© 2026 FOTMOB — Authentic Football Gear.</p>
          </div>
        </footer>

        <CartDrawer
          isOpen={drawerOpen}
          initialTab={drawerTab}
          onClose={() => setDrawerOpen(false)}
          cart={cart}
          orders={orders}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveCartItem}
          onPlaceOrder={handlePlaceOrder}
        />

        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
          onOpenSizeGuide={() => setSizeGuideOpen(true)}
        />

        <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
      </div>
    </BrowserRouter>
  );
}

export default App;