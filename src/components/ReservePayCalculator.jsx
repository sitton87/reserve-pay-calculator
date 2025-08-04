import { useState } from "react";
import EmployeeWizard from "./EmployeeWizard";
import SelfEmployedWizard from "./SelfEmployedWizard";
import UnemployedWizard from "./UnemployedWizard";

export default function ReservePayCalculator() {
  const [employmentType, setEmploymentType] = useState("");

  const handleSelect = (e) => setEmploymentType(e.target.value);

  return (
    <div
      style={{
        maxWidth: 450,
        margin: "50px auto",
        padding: 24,
        background: "#fff",
        borderRadius: 10,
        boxShadow: "0 2px 8px #0001",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 24 }}>
        מחשבון תגמולי מילואים
      </h2>
      {!employmentType && (
        <form onSubmit={(e) => e.preventDefault()}>
          <div style={{ marginBottom: 16 }}>
            <label>סוג תעסוקה:</label>
            <select
              value={employmentType}
              onChange={handleSelect}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
            >
              <option value="">בחר...</option>
              <option value="shahir">שכיר</option>
              <option value="atzmai">עצמאי</option>
              <option value="other">אחר / סטודנט / מובטל</option>
            </select>
          </div>
        </form>
      )}

      {employmentType === "shahir" && (
        <EmployeeWizard onBack={() => setEmploymentType("")} />
      )}
      {employmentType === "atzmai" && (
        <SelfEmployedWizard onBack={() => setEmploymentType("")} />
      )}
      {employmentType === "other" && (
        <UnemployedWizard onBack={() => setEmploymentType("")} />
      )}
    </div>
  );
}
