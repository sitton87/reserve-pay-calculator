import { useState } from "react";
import { calculateReservePay } from "../utils/calculateReservePay";
import NavBar from "./NavBar";

const ranks = [
  "טוראי",
  'רב"ט',
  "סמל",
  'סמ"ר',
  "סגן",
  "סרן",
  'רס"ן',
  'סא"ל',
  'אל"ם',
  'תא"ל ומעלה',
];
const roles = ["חייל", "לוחם", "מפקד"];

export default function EmployeeWizard({ onBack }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    monthly1: "",
    monthly2: "",
    monthly3: "",
    miluimDays: "",
    rank: "",
    role: "",
    includeShamapBonus: false,
  });
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleCalculate = (e) => {
    e.preventDefault();
    // חישוב ממוצע שכר ל-3 חודשים
    const monthlySum =
      Number(formData.monthly1) +
      Number(formData.monthly2) +
      Number(formData.monthly3);
    const avgSalary = monthlySum / 3;
    const finalFormData = {
      ...formData,
      employmentType: "shahir",
      monthlySalary: avgSalary,
    };
    const calcResult = calculateReservePay(finalFormData);
    setResult(calcResult);
    setStep(7);
  };

  return (
    <>
      <NavBar onReset={onBack} />
      <div style={{ maxWidth: 420, margin: "0 auto", padding: 20 }}>
        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleNext();
            }}
          >
            <div style={{ marginBottom: 16 }}>
              <label>משכורת חודש אחרון:</label>
              <input
                type="number"
                name="monthly1"
                value={formData.monthly1}
                onChange={handleChange}
                style={{ width: "100%", padding: 8, marginTop: 4 }}
                required
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label>משכורת לפני חודשיים:</label>
              <input
                type="number"
                name="monthly2"
                value={formData.monthly2}
                onChange={handleChange}
                style={{ width: "100%", padding: 8, marginTop: 4 }}
                required
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label>משכורת לפני שלושה חודשים:</label>
              <input
                type="number"
                name="monthly3"
                value={formData.monthly3}
                onChange={handleChange}
                style={{ width: "100%", padding: 8, marginTop: 4 }}
                required
              />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={onBack}
                style={{ flex: 1, background: "#eee" }}
              >
                חזור
              </button>
              <button
                type="submit"
                style={{ flex: 1, background: "#0070f3", color: "#fff" }}
              >
                הבא
              </button>
            </div>
          </form>
        )}
        {step === 2 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleNext();
            }}
          >
            <div style={{ marginBottom: 16 }}>
              <label>מספר ימי מילואים:</label>
              <input
                type="number"
                name="miluimDays"
                value={formData.miluimDays}
                onChange={handleChange}
                style={{ width: "100%", padding: 8, marginTop: 4 }}
                required
              />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={handleBack}
                style={{ flex: 1, background: "#eee" }}
              >
                חזור
              </button>
              <button
                type="submit"
                style={{ flex: 1, background: "#0070f3", color: "#fff" }}
              >
                הבא
              </button>
            </div>
          </form>
        )}
        {step === 3 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleNext();
            }}
          >
            <div style={{ marginBottom: 16 }}>
              <label>דרגה צבאית:</label>
              <select
                name="rank"
                value={formData.rank}
                onChange={handleChange}
                style={{ width: "100%", padding: 8, marginTop: 4 }}
              >
                <option value="">בחר...</option>
                {ranks.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={handleBack}
                style={{ flex: 1, background: "#eee" }}
              >
                חזור
              </button>
              <button
                type="submit"
                style={{ flex: 1, background: "#0070f3", color: "#fff" }}
              >
                הבא
              </button>
            </div>
          </form>
        )}
        {step === 4 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleNext();
            }}
          >
            <div style={{ marginBottom: 16 }}>
              <label>תפקיד במילואים:</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                style={{ width: "100%", padding: 8, marginTop: 4 }}
              >
                <option value="">בחר...</option>
                {roles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={handleBack}
                style={{ flex: 1, background: "#eee" }}
              >
                חזור
              </button>
              <button
                type="submit"
                style={{ flex: 1, background: "#0070f3", color: "#fff" }}
              >
                הבא
              </button>
            </div>
          </form>
        )}
        {step === 5 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleNext();
            }}
          >
            <div style={{ marginBottom: 16 }}>
              <label>
                <input
                  type="checkbox"
                  name="includeShamapBonus"
                  checked={formData.includeShamapBonus}
                  onChange={handleChange}
                  style={{ marginInlineEnd: 6 }}
                />
                זכאות לתוספת שמ"פ (32+ ימים בשנה)
              </label>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={handleBack}
                style={{ flex: 1, background: "#eee" }}
              >
                חזור
              </button>
              <button
                type="submit"
                style={{ flex: 1, background: "#0070f3", color: "#fff" }}
              >
                הבא
              </button>
            </div>
          </form>
        )}
        {step === 6 && (
          <form onSubmit={handleCalculate}>
            <div style={{ marginBottom: 16 }}>
              <p>סיים! לחץ "חשב" להצגת תגמולים.</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={handleBack}
                style={{ flex: 1, background: "#eee" }}
              >
                חזור
              </button>
              <button
                type="submit"
                style={{ flex: 1, background: "#22a516", color: "#fff" }}
              >
                חשב
              </button>
            </div>
          </form>
        )}
        {step === 7 && result && (
          <div
            style={{
              marginTop: 24,
              background: "#f7f7f7",
              padding: 16,
              borderRadius: 6,
            }}
          >
            <p>
              <strong>תגמול בסיסי:</strong> {result.basePay.toLocaleString()} ₪
            </p>
            <p>
              <strong>תוספת שבועות:</strong> {result.weekBonus.toLocaleString()}{" "}
              ₪
            </p>
            {result.shamapBonus > 0 && (
              <p>
                <strong>תוספת שמ"פ:</strong>{" "}
                {result.shamapBonus.toLocaleString()} ₪
              </p>
            )}
            <hr style={{ margin: "12px 0" }} />
            <p>
              <strong>תגמול כולל:</strong> {result.totalPay.toLocaleString()} ₪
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
