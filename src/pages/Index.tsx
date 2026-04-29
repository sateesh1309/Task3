import { Navbar } from "@/components/cafe/Navbar";
import { Hero } from "@/components/cafe/Hero";
import { CartProvider } from "@/context/CartContext";
import { CartSidebar } from "@/components/cafe/CartSidebar";
import { About } from "@/components/cafe/About";
import { Menu } from "@/components/cafe/Menu";
import { Features } from "@/components/cafe/Features";
import { Gallery } from "@/components/cafe/Gallery";
import { Testimonials } from "@/components/cafe/Testimonials";
import { Booking } from "@/components/cafe/Booking";
import { Growth } from "@/components/cafe/Growth";
import { Contact } from "@/components/cafe/Contact";
import { Footer } from "@/components/cafe/Footer";

const Index = () => {
  return (
    <CartProvider>
      <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Navbar />
        <Hero />
        <About />
        <Menu />
        <Features />
        <Gallery />
        <Testimonials />
        <Booking />
        <Growth />
        <Contact />
        <Footer />
        <CartSidebar />
      </main>
    </CartProvider>
  );
};

export default Index;
