// src/components/ThemeToggle.jsx
import { useEffect, useState } from "react";

// index.html sets data-theme before the page paints; this keeps it updated
export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const isDark = theme === "dark";

  const handleClick = () => {
    const next = isDark ? "light" : "dark";
    setTheme(next);
    // only an explicit choice is saved; otherwise the site defaults to dark
    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage can be blocked; the toggle still works for this visit
    }
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleClick}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {/* both icons are stacked; CSS cross-fades to the one for the other mode */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          className="theme-icon theme-icon-moon"
          d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
        />
        <g className="theme-icon theme-icon-sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
        </g>
      </svg>
    </button>
  );
}
