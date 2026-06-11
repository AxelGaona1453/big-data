import { PREGUNTAS_FRECUENTES } from "../data/faq";

export function SeccionFaq() {
  return (
    <section className="faq-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">Preguntas</span>
          <h2 className="section-title">Despejá tus dudas</h2>
        </div>

        <div className="faq-list">
          {PREGUNTAS_FRECUENTES.map((item) => (
            <details
              key={item.pregunta}
              className="faq-item"
              open={item.abiertaPorDefecto}
            >
              <summary className="faq-question">{item.pregunta}</summary>
              <div className="faq-answer">
                <p>{item.respuesta}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
