import { X, Minus, Plus, Trash2, ShoppingBag, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export const CartSidebar = () => {
  const { items, isOpen, close, inc, dec, remove, clear, total, count } = useCart();
  const { toast } = useToast();

  const placeOrder = () => {
    toast({
      title: "Order placed successfully ✨",
      description: `${count} item${count > 1 ? "s" : ""} • $${total.toFixed(2)} — we'll have it ready shortly.`,
    });
    clear();
    close();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={close}
        className={cn(
          "fixed inset-0 z-[90] bg-background/70 backdrop-blur-sm transition-opacity duration-500",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
      />

      {/* Panel */}
      <aside
        aria-hidden={!isOpen}
        className={cn(
          "fixed top-0 right-0 z-[100] h-full w-full sm:w-[420px] bg-gradient-dark border-l border-border/60 shadow-elegant",
          "transition-transform duration-500 ease-out flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center shadow-glow">
              <ShoppingBag className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-serif text-xl">Your Order</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">{count} items</p>
            </div>
          </div>
          <button
            onClick={close}
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-primary transition-colors"
            aria-label="Close cart"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-20 h-20 rounded-full glass flex items-center justify-center mb-5">
                <Sparkles className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-serif text-2xl mb-2">Your cart is empty</h4>
              <p className="text-sm text-muted-foreground max-w-[260px]">
                Browse our menu and add a few signature items to begin your order.
              </p>
            </div>
          ) : (
            items.map((it) => (
              <div
                key={it.id}
                className="glass rounded-2xl p-4 flex items-start gap-4 animate-fade-in"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-primary mb-1">{it.category}</div>
                  <h4 className="font-serif text-base leading-tight truncate">{it.name}</h4>
                  <div className="text-sm text-muted-foreground mt-1">
                    ${it.price.toFixed(2)} each
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() => dec(it.id)}
                      className="w-7 h-7 rounded-full glass flex items-center justify-center hover:text-primary transition-colors"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-medium w-6 text-center">{it.qty}</span>
                    <button
                      onClick={() => inc(it.id)}
                      className="w-7 h-7 rounded-full glass flex items-center justify-center hover:text-primary transition-colors"
                      aria-label="Increase"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => remove(it.id)}
                      className="ml-auto w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-red-400 transition-colors"
                      aria-label="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="font-serif text-lg text-gradient-gold whitespace-nowrap">
                  ${(it.price * it.qty).toFixed(2)}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border/40 p-6 space-y-4 bg-background/40">
            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Subtotal</span>
              <span className="font-serif text-3xl text-gradient-gold">${total.toFixed(2)}</span>
            </div>
            <p className="text-[11px] text-muted-foreground/70">
              Taxes & service calculated at checkout. Free pickup on orders over $25.
            </p>
            <button
              onClick={placeOrder}
              className="w-full py-4 rounded-full bg-gradient-gold text-primary-foreground text-sm font-medium tracking-wider uppercase shadow-glow hover:scale-[1.02] transition-transform"
            >
              Place Order →
            </button>
            <button
              onClick={clear}
              className="w-full text-xs uppercase tracking-widest text-muted-foreground hover:text-red-400 transition-colors"
            >
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </>
  );
};
