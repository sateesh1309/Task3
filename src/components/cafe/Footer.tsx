import { Coffee, Instagram, Facebook, Twitter, Send } from "lucide-react";
import { useState } from "react";

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
    setEmail("");
    setTimeout(() => setDone(false), 4000);
  };

  return (
    <footer className="relative pt-20 pb-10 border-t border-border/40 bg-gradient-dark">
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <Coffee className="h-6 w-6 text-primary" />
              <span className="font-serif text-2xl">Aura<span className="text-gradient-gold"> Café</span></span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-6">
              A premium coffee house where craft, warmth, and design meet — one cup at a time.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-110 transition-all"
                  aria-label="social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-widest text-primary">Explore</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {["About","Menu","Gallery","Reservations","Contact"].map(l => (
                <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-primary transition">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-widest text-primary">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Seasonal menus, tasting events & secret drops.</p>
            <form onSubmit={submit} className="flex gap-2">
              <input
                required type="email" value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-4 py-2.5 rounded-full bg-input border border-border text-sm focus:outline-none focus:border-primary transition"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="w-11 h-11 shrink-0 rounded-full bg-gradient-gold text-primary-foreground flex items-center justify-center hover:scale-105 transition shadow-glow"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            {done && <p className="text-xs text-primary mt-2 animate-fade-in">Welcome aboard ✨</p>}
          </div>
        </div>

        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row gap-4 items-center justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Aura Café. Crafted with care.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition">Privacy</a>
            <a href="#" className="hover:text-primary transition">Terms</a>
            <a href="#" className="hover:text-primary transition">Careers</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
