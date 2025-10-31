"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false); 

  useEffect(() => {
    setMounted(true); 
    const stored = localStorage.getItem("theme") || "light";
    setTheme(stored);
    document.documentElement.dataset.theme = stored;
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  return (
    <button
      className="btn btn-ghost"
      onClick={toggleTheme}
      suppressHydrationWarning={true} 
    >
      {mounted ? (theme === "light" ? "☀️ Light" : "🌙 Dark") : "⚪"} 
     
    </button>
  );
}
