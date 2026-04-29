import aboutImg from "@/assets/about-coffee.jpg";
import { useReveal } from "@/hooks/useReveal";

export const About = () => {
  const ref = useReveal();
  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-28 md:py-40"
    >
      <div className="container grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative reveal">
          <div className="absolute -inset-6 bg-gradient-gold opacity-20 blur-3xl rounded-full" />
          <div className="relative overflow-hidden rounded-3xl shadow-elegant shimmer-border">
            <img
              src={aboutImg}
              alt="Aerial view of fresh roasted coffee beans, brass scoop and a latte with rosetta art"
              width={1024}
              height={1024}
              loading="lazy"
              className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 md:-right-8 glass rounded-2xl p-6 max-w-[220px] shadow-card">
            <div className="font-serif text-4xl text-gradient-gold">12+</div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
              Years of crafting<br/>perfect cups
            </p>
          </div>
        </div>

        <div>
          <p className="reveal text-xs uppercase tracking-[0.4em] text-primary mb-4">
            Our Story
          </p>
          <h2 className="reveal font-serif text-4xl md:text-6xl font-light leading-tight mb-6">
            Born from a love of <span className="italic text-gradient-gold">coffee</span> & community.
          </h2>
          <p className="reveal text-muted-foreground text-lg leading-relaxed mb-6">
            Aura Café began as a small roastery in 2014 with a simple mission —
            to craft coffee that wakes the soul, in a space that feels like home.
            A decade later, we're still obsessed with the same details:
            single-origin beans, slow roasts, and every cup poured with care.
          </p>
          <p className="reveal text-muted-foreground leading-relaxed mb-10">
            Whether you're catching up with friends, escaping with a book, or
            falling in love over our signature blend, every visit is designed to
            be remembered.
          </p>

          <div className="reveal grid grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-5">
              <div className="text-sm uppercase tracking-widest text-primary mb-2">Mission</div>
              <p className="text-sm text-muted-foreground">Elevate the everyday cup into a moment worth savoring.</p>
            </div>
            <div className="glass rounded-2xl p-5">
              <div className="text-sm uppercase tracking-widest text-primary mb-2">Vision</div>
              <p className="text-sm text-muted-foreground">A global home for coffee lovers, rooted in craft & warmth.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
