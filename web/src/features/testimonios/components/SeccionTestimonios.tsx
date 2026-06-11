import { TESTIMONIOS } from "../data/testimonios";

export function SeccionTestimonios() {
  return (
    <section className="testimonials-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">Testimonios</span>
          <h2 className="section-title">Lo Que Dicen en el Instituto</h2>
          <p className="section-subtitle">
            Nuestros propios compañeros ya los probaron y nos recomiendan.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIOS.map((testimonio) => (
            <article
              key={testimonio.nombre}
              className={`testimonial-card${testimonio.destacado ? " rating-highlighted" : ""}`}
            >
              <div className="rating">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">{testimonio.texto}</p>
              <div className="testimonial-user">
                <div className={`user-avatar ${testimonio.colorClase}`}>
                  {testimonio.iniciales}
                </div>
                <div className="user-info">
                  <span className="user-name">{testimonio.nombre}</span>
                  <span className="user-tag">{testimonio.etiqueta}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
