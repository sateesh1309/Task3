import { useState } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

export const Contact = () => {
  const ref = useReveal();
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-28 md:py-40"
    >
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="reveal text-xs uppercase tracking-[0.4em] text-primary mb-4">Visit Us</p>
          <h2 className="reveal font-serif text-4xl md:text-6xl font-light">
            Let's <span className="italic text-gradient-gold">connect</span>.
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="reveal space-y-5">
            <div className="rounded-3xl overflow-hidden shadow-elegant aspect-[4/3] border border-border">
              <iframe
                title="Aura Café location"
                src="https://www.google.com/maps?q=Brooklyn+Bridge+New+York&output=embed"
                className="w-full h-full grayscale-[60%] contrast-110"
                loading="lazy"
              />
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              <Info icon={MapPin} title="Address" lines={["221 Brew Lane", "Brooklyn, NY 11201"]} />
              <Info icon={Phone} title="Call" lines={["+1 (555) 248 7100", "Daily 7am – 11pm"]} />
              <Info icon={Mail} title="Email" lines={["hello@auracafe.com", "press@auracafe.com"]} />
            </div>
          </div>

          <form onSubmit={submit} className="reveal glass rounded-3xl p-8 md:p-10 shadow-elegant space-y-5">
            <h3 className="font-serif text-3xl mb-2">Send a message</h3>
            <p className="text-sm text-muted-foreground mb-4">We reply to every inquiry within 24 hours.</p>

            <input required placeholder="Your name" className="input-aura" />
            <input required type="email" placeholder="Email address" className="input-aura" />
            <input placeholder="Subject" className="input-aura" />
            <textarea required rows={5} placeholder="Tell us how we can help…" className="input-aura resize-none" />

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-gold text-primary-foreground font-semibold shadow-glow hover:scale-[1.02] transition-transform inline-flex items-center justify-center gap-2"
            >
              <Send className="h-4 w-4" /> Send Message
            </button>

            {sent && (
              <div className="flex items-center gap-2 text-primary text-sm animate-fade-in">
                <CheckCircle2 className="h-4 w-4" /> Message sent. We'll be in touch shortly.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

const Info = ({ icon: Icon, title, lines }: { icon: any; title: string; lines: string[] }) => (
  <div className="glass rounded-2xl p-5">
    <Icon className="h-5 w-5 text-primary mb-3" />
    <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{title}</div>
    {lines.map((l) => (
      <div key={l} className="text-sm text-foreground">{l}</div>
    ))}
  </div>
);
