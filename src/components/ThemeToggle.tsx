"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.classList.contains("light")), []);

  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    try { localStorage.theme = next ? "light" : "dark"; } catch {}
  };

  return (
    <button onClick={toggle} className="btn-ghost p-2" aria-label={light ? "Switch to dark mode" : "Switch to light mode"}>
      {light ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
