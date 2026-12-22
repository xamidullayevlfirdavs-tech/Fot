import { useState } from "react";
import { Link } from "react-router-dom";

function QuickViewModal({ product, onClose, onAddToCart, onOpenSizeGuide }) {
  const sizes = product?.sizes?.length ? product.sizes : ["Standart"];
  const [selectedSize, setSelectedSize] = useState(sizes[0]);

  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="qv-grid">
          <div className="qv-img">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="qv-info">
            <span className="section-kicker">{product.brand} • {product.category}</span>
            <h2>{product.name}</h2>
            <p className="price-accent qv-price">{Number(product.price).toLocaleString()} so'm</p>
            <p className="muted">{product.description}</p>

            <div className="size-header">
              <span>O'lcham:</span>
              <button type="button" className="text-link-btn" onClick={onOpenSizeGuide}>
                O'lcham jadvali
              </button>
            </div>

            <div className="size-grid">
              {sizes.map((s) => (
                <button
                  key={s}
                  className={selectedSize === s ? "size-btn active" : "size-btn"}
                  onClick={() => setSelectedSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="qv-actions">
              <button
                className="btn-primary full-width"
                disabled={product.stock === 0}
                onClick={() => {
                  onAddToCart(product, selectedSize);
                  onClose();
                }}
              >
                {product.stock > 0 ? "Savatchaga qo'shish" : "Omborda tugagan"}
              </button>
              <Link to={`/product/${product.id}`} className="btn-secondary full-width center-text" onClick={onClose}>
                To'liq sahifaga o'tish →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickViewModal;