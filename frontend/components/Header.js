// components/Header.js
"use client";
import ThemeToggle from "./ThemeToggle";
import { useRouter, useSearchParams } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const search = useSearchParams();
  const q = search?.get("q") || "";
  const handleSearch = (e) => {
    const v = e.target.value;
    const params = new URLSearchParams(Array.from(search.entries()));
    if (v) params.set("q", v); else params.delete("q");
    router.push("/?" + params.toString());
  };

  return (
    <div className="header">
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <h2 style={{ margin: 0 }}>Tasks Dashboard</h2>
        <div style={{ marginLeft: 12, color: "var(--muted)" }}>Overview of tasks</div>
      </div>

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <input
          type="text"
          placeholder="Search tasks by name..."
          defaultValue={q}
          onChange={handleSearch}
          style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid rgba(0,0,0,0.06)" }}
        />
        <button className="btn btn-primary" onClick={() => (location.href = "/add")}>+ Add</button>
        <ThemeToggle />
      </div>
    </div>
  );
}
