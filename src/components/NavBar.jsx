// src/components/NavBar.jsx
export default function NavBar({ onReset }) {
  return (
    <nav
      style={{
        width: "100%",
        background: "#0070f3",
        color: "#fff",
        padding: "14px 0",
        marginBottom: 24,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderRadius: 8,
        boxShadow: "0 2px 8px #0001",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: 20, marginInlineStart: 24 }}>
        מחשבון תגמולי מילואים
      </div>
      {onReset && (
        <button
          onClick={onReset}
          style={{
            marginInlineEnd: 24,
            background: "#fff",
            color: "#0070f3",
            border: "none",
            borderRadius: 6,
            padding: "8px 18px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: 15,
          }}
        >
          חזרה להתחלה
        </button>
      )}
    </nav>
  );
}
