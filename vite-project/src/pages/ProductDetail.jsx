import { useState } from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetail({
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onAddReview,
  onOpenSizeGuide
}) {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === String(id));

  const sizes = product?.sizes?.length ? product.sizes : ["Standart"];
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [reviewUser, setReviewUser] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  if (!product) {
    return (
      <div className="container section empty-state">
        <h2>Mahsulot topilmadi</h2>
        <Link to="/shop" className="btn-primary" style={{ display: "inline-block", marginTop: 16 }}>
          Do'konga qaytish
        </Link>
      </div>
    );
  }

  const isLiked = wishlist.includes(product.id);
  const reviews = product.reviews || [];

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewUser.trim() || !reviewText.trim()) return;
    onAddReview(product.id, {
      id: Date.now(),
      user: reviewUser.trim(),
      rating: Number(reviewRating),
      text: reviewText.trim()
    });
    setReviewUser("");
    setReviewText("");
    setReviewRating(5);
  };

  return (
    <div className="container section">
      <Link to="/shop" className="back-link">← Katalogga qaytish</Link>

      <div className="detail-grid">
        <div className="detail-image-box">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-info">
          <div className="product-meta">
            <span>{product.brand} • {product.category}</span>
            <span>★ {product.rating} ({reviews.length} sharh)</span>
          </div>
          <h1>{product.name}</h1>

          <div className="detail-price-row">
            <span className="detail-price">{Number(product.price).toLocaleString()} so'm</span>
            {product.oldPrice > product.price && (
              <span className="old-price">{Number(product.oldPrice).toLocaleString()} so'm</span>
            )}
          </div>

          <p className="detail-desc">{product.description}</p>

          <div className="stock-row">
            <span className={product.stock > 0 ? "in-stock" : "out-stock"}>
              {product.stock > 0 ? `● Omborda mavjud (${product.stock} dona)` : "● Tugagan"}
            </span>
          </div>

          <div className="size-header">
            <span>O'lchamni tanlang:</span>
            <button type="button" className="text-link-btn" onClick={onOpenSizeGuide}>
              O'lcham jadvali (sm)
            </button>
          </div>

          <div className="size-grid">
            {sizes.map((size) => (
              <button
                key={size}
                className={selectedSize === size ? "size-btn active" : "size-btn"}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="detail-actions">
            <button
              className="btn-primary"
              disabled={product.stock === 0}
              onClick={() => onAddToCart(product, selectedSize)}
            >
              Savatchaga qo'shish
            </button>
            <button
              className={isLiked ? "btn-secondary active-wish" : "btn-secondary"}
              onClick={() => onToggleWishlist(product.id)}
            >
              {isLiked ? "♥ Sevimlilarda" : "♡ Sevimlilarga"}
            </button>
          </div>
        </div>
      </div>

      <div className="reviews-section">
        <h2>Mijozlar sharhlari ({reviews.length})</h2>
        <div className="reviews-layout">
          <form className="crud-form" onSubmit={handleReviewSubmit}>
            <h3>Sharh qoldirish</h3>
            <label>
              Ismingiz
              <input
                type="text"
                required
                value={reviewUser}
                onChange={(e) => setReviewUser(e.target.value)}
              />
            </label>
            <label>
              Baho
              <select value={reviewRating} onChange={(e) => setReviewRating(e.target.value)}>
                <option value="5">★★★★★ (5)</option>
                <option value="4">★★★★☆ (4)</option>
                <option value="3">★★★☆☆ (3)</option>
              </select>
            </label>
            <label>
              Fikringiz
              <textarea
                rows="3"
                required
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
              />
            </label>
            <button type="submit" className="btn-primary">Yuborish</button>
          </form>

          <div className="reviews-list">
            {reviews.length === 0 ? (
              <p className="muted">Hozircha sharhlar yo'q.</p>
            ) : (
              reviews.map((rev) => (
                <div className="review-card" key={rev.id}>
                  <div className="review-top">
                    <strong>{rev.user}</strong>
                    <span className="price-accent">{"★".repeat(rev.rating)}</span>
                  </div>
                  <p className="muted">{rev.text}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;