import { useState } from "react";

const emptyForm = {
  name: "",
  brand: "Nike",
  category: "Butsilar",
  price: "",
  oldPrice: "",
  stock: "",
  image: "",
  description: ""
};

function AdminCrud({ products, orders, onCreate, onUpdate, onDelete, onAdjustStock }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const totalStock = products.reduce((sum, p) => sum + Number(p.stock || 0), 0);
  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) return;

    const payload = {
      name: form.name.trim(),
      brand: form.brand.trim() || "FOTMOB",
      category: form.category,
      price: Number(form.price),
      oldPrice: Number(form.oldPrice) || 0,
      stock: Number(form.stock) || 1,
      sizes:
        form.category === "Butsilar"
          ? ["39", "40", "41", "42", "43", "44"]
          : form.category === "Formalar"
          ? ["S", "M", "L", "XL"]
          : ["Standart"],
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80",
      description: form.description.trim() || "Sifatli futbol jihozi."
    };

    if (editingId !== null) {
      onUpdate(editingId, payload);
      setEditingId(null);
    } else {
      onCreate(payload);
    }
    setForm(emptyForm);
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      brand: product.brand || "FOTMOB",
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice || "",
      stock: product.stock,
      image: product.image,
      description: product.description
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container section">
      <span className="section-kicker">ADMIN DASHBOARD</span>
      <h1>Boshqaruv va Ombor nazorati</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <strong>{products.length}</strong>
          <span className="muted">Jami mahsulotlar</span>
        </div>
        <div className="stat-card">
          <strong>{totalStock} dona</strong>
          <span className="muted">Ombordagi qoldiq</span>
        </div>
        <div className="stat-card">
          <strong>{totalRevenue.toLocaleString()} so'm</strong>
          <span className="muted">Buyurtmalar summasi</span>
        </div>
      </div>

      <div className="crud-layout">
        <form className="crud-form" onSubmit={handleSubmit}>
          <h3>{editingId ? "Mahsulotni tahrirlash" : "Yangi mahsulot qo'shish"}</h3>
          <label>
            Nomi
            <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <div className="form-row">
            <label>
              Brend
              <input type="text" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
            </label>
            <label>
              Kategoriya
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="Formalar">Formalar</option>
                <option value="Butsilar">Butsilar</option>
                <option value="Koptoklar">Koptoklar</option>
                <option value="Aksessuarlar">Aksessuarlar</option>
              </select>
            </label>
          </div>
          <div className="form-row">
            <label>
              Narxi (so'm)
              <input type="number" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </label>
            <label>
              Omborda (dona)
              <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </label>
          </div>
          <label>
            Rasm URL
            <input type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          </label>
          <label>
            Tavsif
            <textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </label>
          <div className="form-actions">
            <button type="submit" className="btn-primary">{editingId ? "Saqlash" : "Qo'shish"}</button>
            {editingId && (
              <button type="button" className="btn-secondary" onClick={() => { setEditingId(null); setForm(emptyForm); }}>
                Bekor qilish
              </button>
            )}
          </div>
        </form>

        <div className="crud-list">
          <h3>Ombor ro'yxati ({products.length})</h3>
          <div className="crud-table-wrap">
            {products.map((item) => (
              <div className="crud-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="crud-item-info">
                  <h4>{item.name}</h4>
                  <span className="muted">
                    {item.brand} • {Number(item.price).toLocaleString()} so'm
                  </span>
                </div>
                <div className="stock-controls">
                  <button onClick={() => onAdjustStock(item.id, -1)}>-</button>
                  <span>{item.stock}</span>
                  <button onClick={() => onAdjustStock(item.id, 1)}>+</button>
                </div>
                <div className="crud-item-actions">
                  <button className="btn-edit" onClick={() => startEdit(item)}>Tahrir</button>
                  <button className="btn-delete" onClick={() => onDelete(item.id)}>O'chirish</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminCrud;