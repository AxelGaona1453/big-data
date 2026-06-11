import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/shared/config";
import { InstagramIcon } from "@/shared/ui/icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <span className="logo-text">
            Sánguches <span className="highlight">de Amin</span>
          </span>
          <p className="footer-desc">
            El sabor casero que acompaña tus días de estudio. Sándwiches de
            milanesa y de miga frescos, higiénicos y económicos.
          </p>
        </div>

        <div className="footer-socials">
          <span className="socials-title">¡Seguinos en redes!</span>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener"
            className="social-link instagram"
          >
            <InstagramIcon className="social-icon" />
            {INSTAGRAM_HANDLE}
          </a>
        </div>

        <div className="footer-legal">
          <p>
            &copy; 2026 Sánguches de Amin. Emprendimiento Gastronómico
            Estudiantil. Todos los derechos reservados.
          </p>
          <p className="disclaimer">
            Esta es una landing page optimizada para dispositivos móviles con
            fines comerciales estudiantiles.
          </p>
        </div>
      </div>
    </footer>
  );
}
