import { useState } from "react";
import { X } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import { useReveal } from "@/hooks/useReveal";

const imgs = [
  { src: g1, alt: "Barista pouring milk to create latte art", span: "md:row-span-2" },
  { src: g2, alt: "Cozy café corner with leather chairs and warm bulbs", span: "" },
  { src: g3, alt: "Fresh croissants and espresso on wooden board", span: "" },
  { src: g4, alt: "Espresso machine pulling a shot in moody light", span: "md:row-span-2" },
  { src: g5, alt: "Cappuccinos and croissant by sunlit café window", span: "" },
  { src: g6, alt: "Aura Café neon-lit storefront at dusk", span: "md:col-span-2" },
];

export const Gallery = () => {
  const [active, setActive] = useState<string | null>(null);
  const ref = useReveal();

  return (
    <section
      id="gallery"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-28 md:py-40 bg-gradient-dark"
    >
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="reveal text-xs uppercase tracking-[0.4em] text-primary mb-4">Gallery</p>
          <h2 className="reveal font-serif text-4xl md:text-6xl font-light">
            Step <span className="italic text-gradient-gold">inside</span>.
          </h2>
        </div>

        <div className="reveal grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
          {imgs.map((im, i) => (
            <button
              key={i}
              onClick={() => setActive(im.src)}
              className={`group relative overflow-hidden rounded-2xl shadow-card ${im.span}`}
            >
              <img
                src={im.src}
                alt={im.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-3 left-4 right-4 text-left translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                <div className="text-xs uppercase tracking-widest text-primary">View</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex items-center justify-center p-6 animate-fade-in"
        >
          <button
            onClick={() => setActive(null)}
            className="absolute top-6 right-6 p-3 rounded-full glass text-foreground hover:text-primary"
            aria-label="Close"
          >
            <X />
          </button>
          <img
            src={active}
            alt="Expanded gallery view"
            className="max-w-full max-h-[85vh] rounded-2xl shadow-elegant animate-scale-in object-contain"
          />
        </div>
      )}
    </section>
  );
};
