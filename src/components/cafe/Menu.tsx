import { useState } from "react";
import { Coffee, UtensilsCrossed, Cake, Star, Flame, Leaf, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import coffeeImg from "@/assets/menu-coffee.jpg";
import foodImg from "@/assets/menu-food.jpg";
import dessertImg from "@/assets/menu-dessert.jpg";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

type Item = {
  name: string;
  desc: string;
  price: string;
  tag?: string;
  badge?: "signature" | "popular" | "new" | "vegan" | "spicy";
  calories?: string;
};

type Category = {
  img: string;
  icon: typeof Coffee;
  tagline: string;
  description: string;
  items: Item[];
};

const data: Record<string, Category> = {
  Coffee: {
    img: coffeeImg,
    icon: Coffee,
    tagline: "The Art of Brewing",
    description: "Single-origin beans, roasted in-house weekly, brewed to perfection by award-winning baristas.",
    items: [
      { name: "Aura Signature Latte", desc: "House blend, velvet steamed milk, hint of Madagascar vanilla", price: "6.50", badge: "signature", calories: "180 kcal" },
      { name: "Single Origin Pour Over", desc: "Rotating beans, hand-brewed Chemex, bright citrus notes", price: "7.20", calories: "5 kcal" },
      { name: "Spanish Cortado", desc: "Double ristretto, equal warm milk, silky balance", price: "5.40", calories: "90 kcal" },
      { name: "Iced Brown Sugar Oat", desc: "Cold brew, brown sugar syrup, creamy oat milk", price: "6.80", badge: "popular", calories: "220 kcal" },
      { name: "Nitro Cold Brew", desc: "12-hour steeped, infused with nitrogen, cascading foam", price: "6.90", badge: "new", calories: "15 kcal" },
      { name: "Honey Lavender Latte", desc: "Local raw honey, organic lavender, espresso", price: "6.70", calories: "210 kcal" },
    ],
  },
  Snacks: {
    img: foodImg,
    icon: UtensilsCrossed,
    tagline: "Savory & Wholesome",
    description: "Farm-to-table ingredients, sourced from local growers, prepared fresh every morning.",
    items: [
      { name: "Avocado Sourdough", desc: "Smashed avo, poached egg, microgreens, chili oil", price: "12.00", badge: "popular", calories: "420 kcal" },
      { name: "Truffle Mushroom Toast", desc: "Wild mushrooms, black truffle cream, aged parmesan", price: "13.50", badge: "signature", calories: "510 kcal" },
      { name: "Smoked Salmon Bagel", desc: "House cream cheese, capers, dill, red onion", price: "14.00", calories: "480 kcal" },
      { name: "Burrata & Heirloom", desc: "Heirloom tomatoes, basil oil, sea salt flakes", price: "13.00", badge: "vegan", calories: "390 kcal" },
      { name: "Spicy Shakshuka", desc: "Baked eggs, harissa tomato, feta, warm pita", price: "12.80", badge: "spicy", calories: "440 kcal" },
      { name: "Quinoa Power Bowl", desc: "Roasted veg, tahini, pomegranate, toasted seeds", price: "13.20", badge: "vegan", calories: "460 kcal" },
    ],
  },
  Desserts: {
    img: dessertImg,
    icon: Cake,
    tagline: "Sweet Indulgence",
    description: "Handcrafted by our pastry chef using French techniques and the finest seasonal ingredients.",
    items: [
      { name: "Dark Chocolate Fondant", desc: "Molten 70% Valrhona, raspberry coulis, edible gold leaf", price: "9.50", badge: "signature", calories: "520 kcal" },
      { name: "Tiramisu Classico", desc: "Espresso-soaked ladyfingers, mascarpone, cocoa dust", price: "8.50", badge: "popular", calories: "440 kcal" },
      { name: "Pistachio Crème Brûlée", desc: "Caramelized sugar crust, Sicilian pistachio cream", price: "8.80", calories: "380 kcal" },
      { name: "Almond Croissant", desc: "Buttery, flaky pastry filled with almond frangipane", price: "5.20", calories: "340 kcal" },
      { name: "Matcha Basque Cheesecake", desc: "Burnt-top, ceremonial matcha, white chocolate", price: "9.20", badge: "new", calories: "470 kcal" },
      { name: "Salted Caramel Tart", desc: "Dark chocolate ganache, fleur de sel, hazelnut crust", price: "8.40", calories: "490 kcal" },
    ],
  },
};

const badgeStyles: Record<string, { label: string; icon: typeof Star; classes: string }> = {
  signature: { label: "Signature", icon: Star, classes: "bg-primary/15 text-primary border-primary/30" },
  popular: { label: "Popular", icon: Flame, classes: "bg-accent/15 text-accent border-accent/30" },
  new: { label: "New", icon: Star, classes: "bg-gradient-gold text-primary-foreground border-transparent" },
  vegan: { label: "Vegan", icon: Leaf, classes: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
  spicy: { label: "Spicy", icon: Flame, classes: "bg-red-500/15 text-red-400 border-red-500/30" },
};

export const Menu = () => {
  const [tab, setTab] = useState<keyof typeof data>("Coffee");
  const ref = useReveal();
  const cats = Object.keys(data) as (keyof typeof data)[];
  const active = data[tab];
  const { add } = useCart();

  return (
    <section
      id="menu"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-28 md:py-40 bg-gradient-dark overflow-hidden"
    >
      {/* Decorative glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

      <div className="container relative">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="reveal text-xs uppercase tracking-[0.4em] text-primary mb-4">— The Menu —</p>
          <h2 className="reveal font-serif text-4xl md:text-6xl font-light mb-5">
            Crafted with <span className="italic text-gradient-gold">intention</span>.
          </h2>
          <div className="reveal gold-divider" />
          <p className="reveal text-muted-foreground mt-4">
            Seasonal ingredients, single-origin beans, and recipes refined over a decade of obsession.
          </p>
        </div>

        {/* Premium Tab Switcher */}
        <div className="reveal flex justify-center mb-14">
          <div className="glass rounded-full p-1.5 inline-flex gap-1 shadow-card">
            {cats.map((c) => {
              const Icon = data[c].icon;
              const isActive = tab === c;
              return (
                <button
                  key={c}
                  onClick={() => setTab(c)}
                  className={cn(
                    "relative px-5 md:px-8 py-3 rounded-full text-sm font-medium transition-all duration-500 flex items-center gap-2",
                    isActive
                      ? "bg-gradient-gold text-primary-foreground shadow-glow"
                      : "text-muted-foreground hover:text-primary"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{c}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Image + Tagline */}
        <div className="grid lg:grid-cols-12 gap-10 mb-12 items-stretch">
          <div className="lg:col-span-5 reveal">
            <div className="relative overflow-hidden rounded-3xl aspect-[4/5] shadow-elegant group">
              <img
                key={tab}
                src={active.img}
                alt={`${tab} signature at Aura Café`}
                width={1024}
                height={1280}
                loading="lazy"
                className="w-full h-full object-cover animate-scale-in transition-transform duration-[2000ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

              {/* Floating badge */}
              <div className="absolute top-6 left-6 glass rounded-full px-4 py-2 flex items-center gap-2">
                <active.icon className="w-4 h-4 text-primary" />
                <span className="text-xs uppercase tracking-widest text-foreground">{tab}</span>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="text-xs uppercase tracking-[0.3em] text-primary mb-2">Featured</div>
                <h3 className="font-serif text-3xl md:text-4xl mb-3 leading-tight">{active.tagline}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{active.description}</p>
              </div>
            </div>
          </div>

          {/* Items Grid */}
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-4">
              {active.items.map((it, i) => {
                const badge = it.badge ? badgeStyles[it.badge] : null;
                return (
                  <article
                    key={`${tab}-${it.name}`}
                    className="reveal group relative p-6 rounded-2xl glass hover:border-primary/40 hover-lift transition-all duration-500 flex flex-col"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    {/* Top row: badge + price */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      {badge ? (
                        <span className={cn(
                          "inline-flex items-center gap-1 text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border",
                          badge.classes
                        )}>
                          <badge.icon className="w-3 h-3" />
                          {badge.label}
                        </span>
                      ) : <span />}
                      <div className="text-right">
                        <div className="font-serif text-2xl text-gradient-gold leading-none">
                          <span className="text-sm align-top mr-0.5">$</span>{it.price}
                        </div>
                      </div>
                    </div>

                    {/* Name */}
                    <h3 className="font-serif text-xl md:text-2xl text-foreground group-hover:text-primary transition-colors mb-2 leading-snug">
                      {it.name}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {it.desc}
                    </p>

                    {/* Footer meta + Add to cart */}
                    <div className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between gap-3">
                      <span className="text-[11px] uppercase tracking-widest text-muted-foreground/70">
                        {it.calories ?? ""}
                      </span>
                      <button
                        onClick={() =>
                          add({
                            id: `${tab}-${it.name}`,
                            name: it.name,
                            price: parseFloat(it.price),
                            category: tab,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-gold text-primary-foreground text-xs font-semibold uppercase tracking-wider shadow-glow opacity-90 hover:opacity-100 hover:scale-105 transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA strip */}
        <div className="reveal mt-16 glass rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shimmer-border">
          <div className="text-center md:text-left">
            <h4 className="font-serif text-2xl md:text-3xl mb-1">View our complete menu</h4>
            <p className="text-sm text-muted-foreground">Over 60+ handcrafted items, updated seasonally.</p>
          </div>
          <div className="flex gap-3">
            <a
              href="#booking"
              className="px-6 py-3 rounded-full bg-gradient-gold text-primary-foreground text-sm font-medium shadow-glow hover:scale-105 transition-transform"
            >
              Reserve Table
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full glass text-foreground text-sm font-medium hover:text-primary transition-colors"
            >
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
