import { useEffect, useState } from "react";
import { Menu, X, Coffee, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#features", label: "Why Us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#booking", label: "Reserve" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, toggle } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "py-3 glass" : "py-6 bg-transparent"
      )}
    >
      <nav className="container flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <Coffee className="h-6 w-6 text-primary transition-transform group-hover:rotate-12" />
          <span className="font-serif text-2xl font-semibold tracking-wide">
            Aura<span className="text-gradient-gold"> Café</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-px after:bg-primary after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="relative w-11 h-11 rounded-full glass flex items-center justify-center hover:text-primary transition-colors group"
            aria-label="Open cart"
          >
            <ShoppingBag className="w-4 h-4 transition-transform group-hover:scale-110" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-gradient-gold text-primary-foreground text-[10px] font-bold flex items-center justify-center shadow-glow animate-scale-in">
                {count}
              </span>
            )}
          </button>

          <a
            href="#booking"
            className="hidden lg:inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-gold text-primary-foreground text-sm font-semibold shadow-glow hover:scale-105 transition-transform"
          >
            Book a Table
          </a>

          <button
            className="lg:hidden text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden glass mt-3 mx-4 rounded-2xl p-6 animate-fade-in">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-foreground hover:text-primary transition"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center px-5 py-2.5 rounded-full bg-gradient-gold text-primary-foreground font-semibold"
            >
              Book a Table
            </a>
          </ul>
        </div>
      )}
    </header>
  );
};
