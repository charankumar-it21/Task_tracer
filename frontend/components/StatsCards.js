// components/StatsCards.js
export default function StatsCards({ counts }) {
  return (
    <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
      <div className="card" style={{ padding: 12, flex: 1 }}>
        <div style={{ color: "var(--muted)", fontSize: 13 }}>Total</div>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{counts.total}</div>
      </div>
      <div className="card" style={{ padding: 12, flex: 1 }}>
        <div style={{ color: "var(--muted)", fontSize: 13 }}>Pending</div>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{counts.pending}</div>
      </div>
      <div className="card" style={{ padding: 12, flex: 1 }}>
        <div style={{ color: "var(--muted)", fontSize: 13 }}>Completed</div>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{counts.completed}</div>
      </div>
    </div>
  );
}
