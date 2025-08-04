import { useState } from "react";
import NavBar from "./NavBar";

const MIN_DAILY = 321.07;

export default function UnemployedWizard({ onBack }) {
  const [days, setDays] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const total = (Number(days) || 0) * MIN_DAILY;
    setResult(total);
  };

  return (
    <>
      <NavBar onReset={onBack} />
      <div style={{ maxWidth: 420, margin: "0 auto", padding: 20 }}>
        <p style={{ marginBottom: 16 }}>
          לפי החוק, סטודנט/מובטל זכאי לתגמול מינימום של{" "}
          <strong>{MIN_DAILY.toLocaleString()} ₪</strong> ליום מילואים.
        </p>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label>מספר ימי מילואים:</label>
            <input
              type="number"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
              required
              min={1}
            />
          </div>
          <button
            type="submit"
            style={{
              width: "100%",
              background: "#22a516",
              color: "#fff",
              padding: 12,
              borderRadius: 5,
              border: 0,
              fontWeight: "bold",
            }}
          >
            חשב תגמול
          </button>
        </form>
        {result !== null && (
          <div
            style={{
              marginTop: 24,
              background: "#f7f7f7",
              padding: 16,
              borderRadius: 6,
            }}
          >
            <p>
              <strong>תגמול כולל:</strong> {result.toLocaleString()} ₪
            </p>
            <button style={{ marginTop: 16 }} onClick={onBack}>
              חשב מחדש
            </button>
          </div>
        )}
      </div>
    </>
  );
}
