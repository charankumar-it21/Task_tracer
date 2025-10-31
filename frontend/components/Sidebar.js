"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export default function Sidebar() {
  const path = usePathname();
  const searchParams = useSearchParams();
  const filter = searchParams.get("filter");

  return (
    <aside className="sidebar">
      <div className="logo">TaskTracker</div>

      <nav className="menu">
        <Link href="/" className={path === "/" && !filter ? "active" : ""}>
          Dashboard
        </Link>

        <Link href="/add" className={path === "/add" ? "active" : ""}>
          Add Task
        </Link>

        <Link
          href="/?filter=pending"
          className={filter === "pending" ? "active" : ""}
        >
          Pending
        </Link>

        <Link
          href="/?filter=completed"
          className={filter === "completed" ? "active" : ""}
        >
          Completed
        </Link>
      </nav>

      <div style={{ marginTop: 20 }}>
        <small style={{ color: "var(--muted)" }}>Built with Next.js</small>
      </div>
    </aside>
  );
}
