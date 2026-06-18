"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { HERO_SLIDES } from "../data/slides";
import { LINK_WHATSAPP_DIRECTO } from "@/features/pedido/lib/whatsapp";
import { WhatsAppIcon } from "@/shared/ui/icons";
import { formatCurrency } from "@/shared/lib/format";

// Rotación automática cada 20s, igual que initHeroCarousel() original
const INTERVALO_ROTACION = 20000;

export function Hero() {
  const [slideActivo, setSlideActivo] = useState(0);
  // Cambiar este contador reinicia el timer cuando el usuario clickea un indicador
  const [reinicios, setReinicios] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideActivo((s) => (s + 1) % HERO_SLIDES.length);
    }, INTERVALO_ROTACION);
    return () => clearInterval(timer);
  }, [reinicios]);

  const irASlide = (indice: number) => {
    setSlideActivo(indice);
    setReinicios((r) => r + 1);
  };

  const activo = HERO_SLIDES[slideActivo];

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <span className="badge">🥪 Emprendimiento Estudiantil</span>

          {HERO_SLIDES.map((slide, i) => (
            <div
              key={slide.id}
              className={`hero-slide${i === slideActivo ? " hero-slide-active" : ""}`}
            >
              <h1 className="hero-title">
                {slide.tituloInicio}
                <span>{slide.tituloResaltado}</span>.
              </h1>
              <p className="hero-subtitle">{slide.subtitulo}</p>
              <div className="price-hero">
                <span className="price-label">Precio por unidad:</span>
                <span className="price-value">
                  ${formatCurrency(slide.precio)}{" "}
                  <span className="currency">ARS</span>
                </span>
              </div>
            </div>
          ))}

          {HERO_SLIDES.length > 1 && (
            <div className="hero-carousel-indicators">
              {HERO_SLIDES.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  className={`hero-indicator${i === slideActivo ? " active" : ""}`}
                  aria-label={slide.etiquetaIndicador}
                  onClick={() => irASlide(i)}
                ></button>
              ))}
            </div>
          )}

          <div className="hero-cta-group">
            <a href="#calculator" className="btn btn-primary btn-lg">
              <WhatsAppIcon className="btn-icon" />
              Calcular mi pedido
            </a>
            <a
              href={LINK_WHATSAPP_DIRECTO}
              target="_blank"
              rel="noopener"
              className="btn btn-secondary btn-lg btn-whatsapp"
            >
              Pedir directo por WhatsApp
            </a>
          </div>

          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">✨</span>
              <span className="feature-text">Hechos hoy</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🛵</span>
              <span className="feature-text">Entrega rápida en el Insti</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🤝</span>
              <span className="feature-text">El mejor precio estudiantil</span>
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-card">
            {HERO_SLIDES.map((slide, i) => (
              <Image
                key={slide.id}
                src={slide.imagen}
                alt={slide.imagenAlt}
                className={`hero-img hero-img-slide${i === slideActivo ? " hero-img-active" : ""}`}
                priority={i === 0}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            ))}

            <div className="image-overlay-badge">
              <span className="overlay-emoji">🔥</span>
              <div className="overlay-text-group">
                <span className="overlay-title">{activo.overlayTitulo}</span>
                <span className="overlay-desc">{activo.overlayDesc}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
