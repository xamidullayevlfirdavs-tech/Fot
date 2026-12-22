import { useState } from "react";

const shoeChart = [
  { eu: "39", cm: 24.5 },
  { eu: "40", cm: 25.0 },
  { eu: "41", cm: 26.0 },
  { eu: "42", cm: 26.5 },
  { eu: "43", cm: 27.5 },
  { eu: "44", cm: 28.0 },
  { eu: "45", cm: 29.0 }
];

function SizeGuideModal({ isOpen, onClose }) {
  const [footCm, setFootCm] = useState("");

  if (!isOpen) return null;

  const getRecommended = () => {
    const val = parseFloat(footCm);
    if (!val || val < 22 || val > 31) return null;
    const found = shoeChart.find((item) => val <= item.cm);
    return found ? found.eu : "45";
  };

  const recommended = getRecommended();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box small-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h3>O'lcham kalkulyatori (Size Guide)</h3>
        <p className="muted">Oyoq uzunligini santimetrda (sm) kiriting:</p>

        <div className="calc-row">
          <input
            type="number"
            step="0.5"
            placeholder="Masalan: 26.5"
            value={footCm}
            onChange={(e) => setFootCm(e.target.value)}
          />
          {recommended && (
            <div className="calc-result">
              Tavsiya etilgan o'lcham: <strong>EU {recommended}</strong>
            </div>
          )}
        </div>

        <table className="size-table">
          <thead>
            <tr>
              <th>EU O'lcham</th>
              <th>Oyoq uzunligi (sm)</th>
            </tr>
          </thead>
          <tbody>
            {shoeChart.map((row) => (
              <tr key={row.eu} className={recommended === row.eu ? "highlight-row" : ""}>
                <td>{row.eu}</td>
                <td>{row.cm} sm</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SizeGuideModal;