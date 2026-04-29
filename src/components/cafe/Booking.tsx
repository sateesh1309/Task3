import { useState } from "react";
import { Calendar, Users, Clock, CheckCircle2 } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

export const Booking = () => {
  const ref = useReveal();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", date: "", time: "19:00", guests: "2", notes: "" });

  const today = new Date().toISOString().split("T")[0];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: "", email: "", date: "", time: "19:00", guests: "2", notes: "" });
  };

  return (
    <section
      id="booking"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-28 md:py-40 bg-gradient-dark"
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="reveal text-xs uppercase tracking-[0.4em] text-primary mb-4">Reservations</p>
            <h2 className="reveal font-serif text-4xl md:text-6xl font-light leading-tight mb-6">
              Reserve your <span className="italic text-gradient-gold">moment</span>.
            </h2>
            <p className="reveal text-muted-foreground text-lg mb-10 max-w-md">
              Book a window seat, the lounge corner, or the chef's table. We'll confirm within minutes.
            </p>

            <div className="reveal space-y-4">
              {[
                { icon: Clock, t: "Open Daily", d: "7:00 AM — 11:00 PM" },
                { icon: Users, t: "Group Bookings", d: "Up to 30 guests, private events available" },
                { icon: CheckCircle2, t: "Free Cancellation", d: "Up to 2 hours before your reservation" },
              ].map((it) => (
                <div key={it.t} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
                    <it.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">{it.t}</div>
                    <div className="text-sm text-muted-foreground">{it.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={submit}
            className="reveal glass rounded-3xl p-8 md:p-10 shadow-elegant relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary/15 blur-3xl" />

            <div className="relative space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full Name" required>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="input-aura"
                  />
                </Field>
                <Field label="Email" required>
                  <input
                    required type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@email.com"
                    className="input-aura"
                  />
                </Field>
              </div>

              <div className="grid sm:grid-cols-3 gap-5">
                <Field label="Date" required>
                  <input
                    required type="date" min={today}
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="input-aura"
                  />
                </Field>
                <Field label="Time" required>
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="input-aura"
                  >
                    {["08:00","10:00","12:00","14:00","17:00","19:00","20:30"].map(t => <option key={t}>{t}</option>)}
                  </select>
                </Field>
                <Field label="Guests" required>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="input-aura"
                  >
                    {[1,2,3,4,5,6,8,10].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </Field>
              </div>

              <Field label="Special Requests">
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Anniversary, dietary needs, seating preference…"
                  className="input-aura resize-none"
                />
              </Field>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-gold text-primary-foreground font-semibold shadow-glow hover:scale-[1.02] transition-transform inline-flex items-center justify-center gap-2"
              >
                <Calendar className="h-4 w-4" />
                Confirm Reservation
              </button>

              {submitted && (
                <div className="flex items-center gap-2 text-primary text-sm animate-fade-in">
                  <CheckCircle2 className="h-4 w-4" /> Reservation received — check your email shortly.
                </div>
              )}
            </div>
          </form>
        </div>
      </div>

      <style>{`
        .input-aura {
          width: 100%;
          background: hsl(var(--input));
          border: 1px solid hsl(var(--border));
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          color: hsl(var(--foreground));
          font-size: 0.9rem;
          transition: all .25s ease;
        }
        .input-aura:focus {
          outline: none;
          border-color: hsl(var(--primary));
          box-shadow: 0 0 0 3px hsl(var(--primary) / 0.2);
        }
        .input-aura::placeholder { color: hsl(var(--muted-foreground)); }
      `}</style>
    </section>
  );
};

const Field = ({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) => (
  <label className="block">
    <span className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
      {label} {required && <span className="text-primary">*</span>}
    </span>
    {children}
  </label>
);
