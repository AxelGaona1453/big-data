import { Header } from "./_components/Header";
import { Footer } from "./_components/Footer";
import { Hero } from "@/features/hero/components/Hero";
import { BannerUrgencia } from "@/features/stock/components/BannerUrgencia";
import { SeccionPedido } from "@/features/pedido/components/SeccionPedido";
import { SeccionTestimonios } from "@/features/testimonios/components/SeccionTestimonios";
import { SeccionFaq } from "@/features/faq/components/SeccionFaq";
import { PRODUCTOS } from "@/features/menu/data/productos";
import { SITE_NAME, SITE_URL } from "@/shared/config";

// Datos estructurados (JSON-LD) para que los buscadores entiendan el negocio
const datosEstructurados = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/sanguche_milanesa.png`,
  servesCuisine: "Sándwiches",
  priceRange: "$",
  description:
    "Emprendimiento estudiantil de sándwiches de milanesa y de miga artesanales con pedidos por WhatsApp.",
  makesOffer: Object.values(PRODUCTOS).map((producto) => ({
    "@type": "Offer",
    itemOffered: { "@type": "MenuItem", name: producto.nombre },
    price: producto.precio,
    priceCurrency: "ARS",
  })),
};

export default function PaginaPrincipal() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BannerUrgencia />
        <SeccionPedido />
        <SeccionTestimonios />
        <SeccionFaq />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }}
      />
    </>
  );
}
