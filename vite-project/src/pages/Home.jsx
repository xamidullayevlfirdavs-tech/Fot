import { useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    tag: "AUTHENTIC FOOTBALL GEAR",
    title: "Wear the game.",
    desc: "Dunyoning yetakchi klub formalari, professional butsilar va FIFA koptoklari.",
    productName: "Real Madrid Home 24/25",
    price: "380 000 so'm",
    image: "https://images.unsplash.com/photo-1577212017184-80cc0da11082?auto=format&fit=crop&w=1000&q=80"
  },
  {
    tag: "SPEED SERIES 2026",
    title: "Play faster.",
    desc: "Air Zoom va karbon taglikli professional futbol butsilari bilan maydonda ustunlik qiling.",
    productName: "Nike Mercurial Vapor 15",
    price: "1 250 000 so'm",
    image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=1000&q=80"
  },
  {
    tag: "FIFA QUALITY PRO",
    title: "Precision touch.",
    desc: "Har qanday ob-havoda barqaror parvozni ta'minlovchi rasmiy o'yin koptoklari.",
    productName: "Adidas Al Rihla Pro",
    price: "450 000 so'm",
    image: "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?auto=format&fit=crop&w=1000&q=80"
  }
];

function Home({ products, wishlist, onToggleWishlist, onAddToCart, onQuickView }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const current = slides[slideIdx];
  const latest = products.slice(0, 4);

  return (
    <div className="home-page">
      <section className="hero-editorial">
        <div className="container hero-grid">
          <div className="hero-left">
            <span className="hero-kicker">{current.tag}</span>
            <h1>{current.title}</h1>
            <p>{current.desc}</p>
            <div className="hero-actions">
              <Link to="/shop" className="btn-primary">Katalogni ko'rish →</Link>
              <Link to="/about" className="btn-secondary">Biz haqimizda</Link>
            </div>
            <div className="slide-indicators">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={slideIdx === i ? "slide-num active" : "slide-num"}
                  onClick={() => setSlideIdx(i)}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="hero-right">
            <img src={current.image} alt={current.productName} />
            <div className="hero-caption">
              <span>{current.productName}</span>
              <strong>{current.price}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-header">
          <div>
            <span className="section-kicker">LATEST DROP</span>
            <h2>Ommabop jihozlar</h2>
          </div>
          <Link to="/shop" className="text-link">Barchasi →</Link>
        </div>

        <div className="products-grid">
          {latest.map((product) => {
            const isLiked = wishlist.includes(product.id);
            return (
              <div className="product-card" key={product.id}>
                <div className="product-img-wrap">
                  <Link to={`/product/${product.id}`}>
                    <img src={product.image} alt={product.name} />
                  </Link>
                  <div className="card-badges">
                    {product.isNew && <span className="badge-pill">New</span>}
                    {product.oldPrice > product.price && <span className="badge-pill accent">Sale</span>}
                  </div>
                  <div className="card-float-actions">
                    <button
                      className={isLiked ? "wish-btn active" : "wish-btn"}
                      onClick={() => onToggleWishlist(product.id)}
                      title="Sevimlilar"
                    >
                      ♥
                    </button>
                    <button className="wish-btn" onClick={() => onQuickView(product)} title="Yaqindan ko'rish">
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
                  <div className="card-sizes">
                    {(product.sizes || ["Standart"]).slice(0, 5).map((s) => (
                      <span key={s} className="mini-size">{s}</span>
                    ))}
                  </div>
                  <div className="product-footer">
                    <span className="price">{Number(product.price).toLocaleString()} so'm</span>
                    <button
                      className="arrow-add-btn"
                      disabled={product.stock === 0}
                      onClick={() => onAddToCart(product, product.sizes?.[0] || "Standart")}
                      title="Savatchaga qo'shish"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Home;