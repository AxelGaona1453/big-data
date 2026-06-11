"use client";

import { MoonIcon, SunIcon } from "@/shared/ui/icons";

// El tema vive en el atributo data-theme de <html> y en localStorage,
// igual que en el sitio original; el CSS decide qué ícono mostrar.
export function ThemeToggle() {
  const alternarTema = () => {
    const actual = document.documentElement.getAttribute("data-theme");
    const nuevo = actual === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nuevo);
    localStorage.setItem("theme", nuevo);
  };

  return (
    <button
      type="button"
      className="theme-toggle-btn"
      aria-label="Cambiar tema"
      onClick={alternarTema}
    >
      <SunIcon className="theme-icon theme-icon-sun" />
      <MoonIcon className="theme-icon theme-icon-moon" />
    </button>
  );
}
