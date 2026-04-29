import { useEffect, useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const reviews = [
  { name: "Sophia Lin", role: "Food Critic, Bon Vivant", quote: "Aura isn't just coffee — it's a complete sensory experience. The cortado is the best I've had outside of Madrid." },
  { name: "Marcus Reid", role: "Regular since 2016", quote: "I've worked from this café for years. The staff feels like family and the espresso is a religion. Nowhere else compares." },
  { name: "Elena Vasquez", role: "Travel Writer", quote: "I plan my trips around cities just to revisit Aura. The ambience is cinematic — every visit feels like a small holiday." },
  { name: "James Okafor", role: "Architect", quote: "Beautifully designed space, impeccable details, and a menu that respects the craft. A rare find in the city." },
];

export const Testimonials = () => {
  const [i, setI] = useState(0);
  const ref = useReveal();

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % reviews.length), 6000);
    return () => clearInterval(id);
  }, []);

  const prev = () => setI((p) => (p - 1 + reviews.length) % reviews.length);
  const next = () => setI((p) => (p + 1) % reviews.length);
  const r = reviews[i];

  return (
    <section
      id="testimonials"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-28 md:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="reveal text-xs uppercase tracking-[0.4em] text-primary mb-4">Loved By</p>
          <h2 className="reveal font-serif text-4xl md:text-6xl font-light">
            Words from <span className="italic text-gradient-gold">our guests</span>.
          </h2>
        </div>

        <div className="reveal max-w-3xl mx-auto glass rounded-3xl p-10 md:p-14 relative shadow-elegant">
          <Quote className="absolute -top-6 left-10 h-14 w-14 text-primary/30" />

          <div key={i} className="animate-fade-in">
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="font-serif text-2xl md:text-3xl text-center leading-relaxed mb-8 italic">
              “{r.quote}”
            </p>
            <div className="text-center">
              <div className="font-semibold text-foreground">{r.name}</div>
              <div className="text-sm text-muted-foreground">{r.role}</div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={prev}
              aria-label="Previous review"
              className="p-3 rounded-full glass hover:text-primary transition"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  aria-label={`Review ${k + 1}`}
                  className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-primary" : "w-3 bg-border"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next review"
              className="p-3 rounded-full glass hover:text-primary transition"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
