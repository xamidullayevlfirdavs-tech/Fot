import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSent(true);
    setName("");
    setPhone("");
    setMessage("");
  };

  return (
    <div className="container section">
      <span className="section-kicker">ALOQA</span>
      <h1 className="page-title">Biz bilan bog'laning</h1>

      <div className="contact-grid">
        <div className="crud-form">
          <h3>Manzil va kontaktlar</h3>
          <p className="muted">📍 Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi 15</p>
          <p className="muted">📞 +998 90 123 45 67</p>
          <p className="muted">🕒 Har kuni: 09:00 — 21:00</p>
          <a href="https://t.me/fotmob_support" target="_blank" rel="noreferrer" className="btn-secondary center-text">
            ✈ Telegram orqali yozish
          </a>
        </div>

        <form className="crud-form" onSubmit={handleSubmit}>
          <h3>Xabar yuborish</h3>
          {sent && <div className="success-banner">Xabaringiz yuborildi! Tez orada bog'lanamiz.</div>}
          <label>
            Ismingiz
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>
            Telefon raqamingiz
            <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <label>
            Savolingiz
            <textarea rows="3" value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <button type="submit" className="btn-primary">Yuborish</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;