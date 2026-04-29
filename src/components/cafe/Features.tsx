import { Award, Leaf, Users, Sparkles, Clock, Coffee } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const features = [
  { icon: Coffee, title: "Single Origin Beans", desc: "Sourced direct from ethical farms across Ethiopia, Colombia and Guatemala." },
  { icon: Award, title: "Award-Winning Baristas", desc: "World-class craft, every cup pulled to championship-grade standards." },
  { icon: Leaf, title: "Farm to Cup", desc: "Seasonal menu built from local, organic, and sustainable ingredients." },
  { icon: Sparkles, title: "Cinematic Ambience", desc: "Designed by award-winning architects — warmth meets modern luxury." },
  { icon: Users, title: "A Real Community", desc: "From morning regulars to weekend tastings, you belong here." },
  { icon: Clock, title: "Open Late", desc: "Daily 7am – 11pm. Mornings, meetings, dates, and quiet evenings." },
];

export const Features = () => {
  const ref = useReveal();
  return (
    <section
      id="features"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-28 md:py-40"
    >
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="reveal text-xs uppercase tracking-[0.4em] text-primary mb-4">Why Aura</p>
          <h2 className="reveal font-serif text-4xl md:text-6xl font-light">
            Six reasons guests keep <span className="italic text-gradient-gold">coming back</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <article
              key={f.title}
              className="reveal hover-lift relative p-8 rounded-3xl glass group overflow-hidden"
            >
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/25 transition-all" />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-gold flex items-center justify-center mb-6 shadow-glow">
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-serif text-2xl mb-3 group-hover:text-primary transition-colors">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
