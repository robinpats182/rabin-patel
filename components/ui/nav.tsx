import { profile } from "@/lib/profile";
import {  FileText, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted)
    return (
      <button aria-label="Toggle theme" className="icon-button">
        <Sun />
      </button>
    );
  return (
    <button
      aria-label="Toggle theme"
      className="icon-button"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? <Sun /> : <Moon />}
    </button>
  );
}

export function Nav() {
  return (
    <nav className="nav">
      <a className="brand" href="#top">
        <span className="brand-mark">rp</span>
        <span>{profile.name}</span>
      </a>
      <div className="nav-links">
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a className="nav-cv" href={profile.cv} target="_blank" rel="noopener noreferrer">
        <FileText />
        </a>
        <ThemeToggle />
      </div>
    </nav>
  );
}
