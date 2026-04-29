import { ArrowRight, Calendar } from "lucide-react";
import heroImg from "@/assets/hero-cafe.jpg";

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with slow zoom */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt="Aura Café luxurious dark interior with warm pendant lights and a steaming espresso"
          width={1920}
          height={1080}
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Glow accents */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl" />

      <div className="container relative z-10 text-center px-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs uppercase tracking-[0.3em] text-primary mb-8 animate-fade-in">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          Est. 2014 · Single Origin
        </div>

        <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-light leading-[1.05] mb-6 animate-fade-in-up">
          Where every sip
          <br />
          <span className="italic text-gradient-gold">tells a story.</span>
        </h1>

        <p
          className="max-w-xl mx-auto text-lg text-muted-foreground mb-10 animate-fade-in-up"
          style={{ animationDelay: "0.2s", opacity: 0 }}
        >
          A premium coffee house crafting artisan brews, fresh pastries, and
          unforgettable moments — in an atmosphere unlike any other.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
          style={{ animationDelay: "0.4s", opacity: 0 }}
        >
          <a
            href="#menu"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-gold text-primary-foreground font-semibold shadow-glow hover:scale-105 transition-all"
          >
            Explore Menu
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#booking"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full glass text-foreground font-semibold hover:border-primary transition-all"
          >
            <Calendar className="h-4 w-4" />
            Reserve a Table
          </a>
        </div>

        {/* Stats strip */}
        <div
          className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-20 pt-10 border-t border-border/40 animate-fade-in"
          style={{ animationDelay: "0.7s", opacity: 0 }}
        >
          {[
            { n: "12+", l: "Years Brewing" },
            { n: "40k", l: "Happy Guests" },
            { n: "4.9★", l: "Rated Online" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-serif text-3xl md:text-4xl text-gradient-gold">
                {s.n}
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border border-primary/50 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
};
