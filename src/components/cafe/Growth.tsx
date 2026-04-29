import { TrendingUp, Globe, Smartphone, Heart } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const items = [
  { icon: Globe, stat: "+72%", t: "Online Discoverability", d: "A premium web presence puts your café in front of new customers searching daily." },
  { icon: TrendingUp, stat: "+38%", t: "Revenue from Bookings", d: "Frictionless online reservations turn casual visitors into paying tables." },
  { icon: Heart, stat: "2.4×", t: "Brand Trust", d: "A polished site signals quality and consistency — guests pay more for the experience." },
  { icon: Smartphone, stat: "100%", t: "Mobile-First Reach", d: "Most diners search on phones. A responsive site converts them on the spot." },
];

export const Growth = () => {
  const ref = useReveal();
  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-28 md:py-36"
    >
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="reveal text-xs uppercase tracking-[0.4em] text-primary mb-4">Business Impact</p>
          <h2 className="reveal font-serif text-4xl md:text-6xl font-light">
            How this site helps the brand <span className="italic text-gradient-gold">grow</span>.
          </h2>
          <p className="reveal text-muted-foreground mt-6">
            A premium digital presence isn't just decoration — it's a measurable growth engine.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it) => (
            <div key={it.t} className="reveal hover-lift glass rounded-3xl p-7 relative overflow-hidden">
              <it.icon className="h-7 w-7 text-primary mb-5" />
              <div className="font-serif text-4xl text-gradient-gold mb-2">{it.stat}</div>
              <div className="font-semibold mb-2">{it.t}</div>
              <p className="text-sm text-muted-foreground">{it.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
