import { ThemeToggle } from "@/features/tema/components/ThemeToggle";

export function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <a href="#" className="logo">
          <span className="logo-icon">🥪</span>
          <span className="logo-text">
            Sánguches <span className="highlight">de Amin</span>
          </span>
        </a>
        <div className="header-actions">
          <ThemeToggle />
          <div className="status-indicator">
            <span className="status-dot animate-pulse-slow"></span>
            <span className="status-text">Tomando pedidos</span>
          </div>
        </div>
      </div>
    </header>
  );
}
