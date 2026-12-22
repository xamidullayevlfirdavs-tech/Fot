import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

const categories = ["Barchasi", "Formalar", "Butsilar", "Koptoklar", "Aksessuarlar"];

function Shop({ products, wishlist, onToggleWishlist, onAddToCart, onQuickView }) {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [selectedBrand, setSelectedBrand] = useState("Barchasi");
  const [sortBy, setSortBy] = useState("default");
  const [search, setSearch] = useState("");
  const [budget, setBudget] = useState("");
  const [onlyWishlist, setOnlyWishlist] = useState(false);

  useEffect(() => {
    setOnlyWishlist(searchParams.get("wishlist") === "true");
  }, [searchParams]);

  const brands = ["Barchasi", ...Array.from(new Set(products.map((p) => p.brand || "FOTMOB")))];

  const filteredProducts = products
    .filter((item) => {
      const matchesCategory = selectedCategory === "Barchasi" || item.category === selectedCategory;
      const matchesBrand = selectedBrand === "Barchasi" || (item.brand || "FOTMOB") === selectedBrand;
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchesWish = !onlyWishlist || wishlist.includes(item.id);
      const matchesBudget = !budget || Number(item.price) <= Number(budget);
      return matchesCategory && matchesBrand && matchesSearch && matchesWish && matchesBudget;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return Number(a.price) - Number(b.price);
      if (sortBy === "price-desc") return Number(b.price) - Number(a.price);
      return 0;
    });

  return (
    <div className="container section">
      <div className="shop-header">
        <div>
          <span className="section-kicker">KATALOG</span>
          <h1>{onlyWishlist ? "Sevimlilar" : "FOTMOB Do'koni"}</h1>
          <p className="muted">Topildi: {filteredProducts.length} ta mahsulot</p>
        </div>

        <div className="shop-controls">
          <input
            type="text"
            className="search-input"
            placeholder="Mahsulot qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <input
            type="number"
            className="search-input budget-input"
            placeholder="Budjetingiz (so'm)..."
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />

          <select className="filter-select" value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
            {brands.map((b) => (
              <option key={b} value={b}>Brend: {b}</option>
            ))}
          </select>

          <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="default">Saralash: Standart</option>
            <option value="price-asc">Arzondan qimmatga</option>
            <option value="price-desc">Qimmatdan arzonga</option>
          </select>
        </div>
      </div>

      <div className="category-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? "tab-btn active" : "tab-btn"}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
        <button
          className={onlyWishlist ? "tab-btn active" : "tab-btn"}
          onClick={() => setOnlyWishlist((prev) => !prev)}
        >
          ♥ Sevimlilar
        </button>
        {budget && (
          <button className="tab-btn" onClick={() => setBudget("")}>
            Budjet: ≤ {Number(budget).toLocaleString()} ✕
          </button>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">Budjetingiz yoki qidiruvingiz bo'yicha mahsulot topilmadi.</div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => {
            const isLiked = wishlist.includes(product.id);
            return (
              <div className="product-card" key={product.id}>
                <div className="product-img-wrap">
                  <Link to={`/product/${product.id}`}>
                    <img src={product.image} alt={product.name} />
                  </Link>
                  <div className="card-badges">
                    <span className="badge-pill">{product.category}</span>
                  </div>
                  <div className="card-float-actions">
                    <button
                      className={isLiked ? "wish-btn active" : "wish-btn"}
                      onClick={() => onToggleWishlist(product.id)}
                    >
                      ♥
                    </button>
                    <button className="wish-btn" onClick={() => onQuickView(product)}>
                      👁
                    </button>
                  </div>
                </div>
                <div className="product-body">
                  <div className="product-meta">
                    <span>{product.brand}</span>
                    <span>★ {product.rating}</span>
                  </div>
                  <Link to={`/product/${product.id}`}>
                    <h3>{product.name}</h3>
                  </Link>
                  <div className="stock-row">
                    <span className={product.stock > 0 ? "in-stock" : "out-stock"}>
                      {product.stock > 0 ? `Omborda: ${product.stock} dona` : "Tugagan"}
                    </span>
                  </div>
                  <div className="product-footer">
                    <span className="price">{Number(product.price).toLocaleString()} so'm</span>
                    <button
                      className="btn-primary small"
                      disabled={product.stock === 0}
                      onClick={() => onAddToCart(product, product.sizes?.[0] || "Standart")}
                    >
                      + Savatcha
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Shop;