import { useState, useEffect } from "react";

const paymentMethods = ["Payme", "Click", "Karta", "Naqd"];
const orderSteps = ["Qabul qilindi", "Tayyorlanmoqda", "Yo'lda", "Yetkazildi"];

function CartDrawer({
  isOpen,
  initialTab,
  onClose,
  cart,
  orders,
  onUpdateQty,
  onRemove,
  onPlaceOrder
}) {
  const [activeTab, setActiveTab] = useState(initialTab || "cart");
  const [payment, setPayment] = useState("Payme");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [trackCode, setTrackCode] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    setActiveTab(initialTab || "cart");
  }, [initialTab, isOpen]);

  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + Number(item.price) * item.qty, 0);

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!phone.trim() || !address.trim()) return;

    const newOrder = onPlaceOrder({
      payment,
      phone: phone.trim(),
      address: address.trim(),
      total
    });

    setPhone("");
    setAddress("");
    setSuccessMsg(`Buyurtma #${newOrder.code} muvaffaqiyatli tasdiqlandi!`);
    setActiveTab("orders");
  };

  const filteredOrders = trackCode.trim()
    ? orders.filter((o) => o.code.toLowerCase().includes(trackCode.trim().toLowerCase()))
    : orders;

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-tabs">
            <button
              className={activeTab === "cart" ? "drawer-tab active" : "drawer-tab"}
              onClick={() => setActiveTab("cart")}
            >
              Savatcha ({cart.reduce((s, i) => s + i.qty, 0)})
            </button>
            <button
              className={activeTab === "orders" ? "drawer-tab active" : "drawer-tab"}
              onClick={() => setActiveTab("orders")}
            >
              Kuzatuv ({orders.length})
            </button>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {activeTab === "cart" ? (
          <div className="drawer-body">
            {cart.length === 0 ? (
              <p className="empty-text">Savatchangiz hozircha bo'sh.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={`${item.id}-${item.selectedSize}`}>
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <span className="size-tag">O'lcham: {item.selectedSize}</span>
                      <p className="price-accent">{Number(item.price).toLocaleString()} so'm</p>
                      <div className="qty-controls">
                        <button onClick={() => onUpdateQty(item.id, item.selectedSize, -1)}>-</button>
                        <span>{item.qty}</span>
                        <button onClick={() => onUpdateQty(item.id, item.selectedSize, 1)}>+</button>
                        <button className="remove-link" onClick={() => onRemove(item.id, item.selectedSize)}>
                          O'chirish
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <form className="checkout-box" onSubmit={handleConfirm}>
                  <h4>To'lov va yetkazib berish</h4>
                  <div className="payment-grid">
                    {paymentMethods.map((method) => (
                      <button
                        type="button"
                        key={method}
                        className={payment === method ? "pay-btn active" : "pay-btn"}
                        onClick={() => setPayment(method)}
                      >
                        {method}
                      </button>
                    ))}
                  </div>

                  <input
                    type="tel"
                    required
                    placeholder="Telefon raqam (+998 90 123 45 67)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Yetkazib berish manzili"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />

                  <div className="cart-total">
                    <span>Jami:</span>
                    <strong className="price-accent">{total.toLocaleString()} so'm</strong>
                  </div>

                  <button type="submit" className="btn-primary full-width">
                    To'lovni tasdiqlash ({payment})
                  </button>
                </form>
              </>
            )}
          </div>
        ) : (
          <div className="drawer-body">
            {successMsg && <div className="success-banner">{successMsg}</div>}

            <input
              type="text"
              className="track-input"
              placeholder="Buyurtma kodi (masalan: FM-...)"
              value={trackCode}
              onChange={(e) => setTrackCode(e.target.value)}
            />

            {filteredOrders.length === 0 ? (
              <p className="empty-text">Hozircha buyurtmalar yo'q.</p>
            ) : (
              filteredOrders.map((order) => {
                const currentIdx = Math.max(0, orderSteps.indexOf(order.status));
                return (
                  <div className="order-card" key={order.code}>
                    <div className="order-top">
                      <strong>#{order.code}</strong>
                      <span className="status-pill">{order.status}</span>
                    </div>
                    <p className="muted">{order.date} • {order.payment}</p>
                    <p className="muted">{order.address} • {order.phone}</p>

                    <div className="track-steps">
                      {orderSteps.map((step, idx) => (
                        <span key={step} className={idx <= currentIdx ? "step-dot active" : "step-dot"}>
                          {step}
                        </span>
                      ))}
                    </div>

                    <div className="order-bottom">
                      <span>{order.itemsCount} ta mahsulot</span>
                      <strong className="price-accent">{Number(order.total).toLocaleString()} so'm</strong>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;