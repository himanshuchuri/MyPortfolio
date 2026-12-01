// src/useTheme.js
import { useSyncExternalStore } from "react";

// Follows the data-theme attribute that ThemeToggle sets on <html>
function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

const getTheme = () => document.documentElement.dataset.theme || "dark";

export default function useTheme() {
  return useSyncExternalStore(subscribe, getTheme);
}
