import React, { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const CustomCursor = () => {
  const cursorRef = React.useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let animationFrameId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const updatePosition = () => {
      // Intentionally using a slightly slower lerp for a premium feel
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;
      
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX - 16}px, ${currentY - 16}px, 0) scale(${isHovering ? 2.5 : 1})`;
      }
      animationFrameId = requestAnimationFrame(updatePosition);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'a' || 
        target.tagName.toLowerCase() === 'button' || 
        target.closest('a') || 
        target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    updatePosition();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isHovering]);

  return (
    <div 
      ref={cursorRef}
      className="fixed top-0 left-0 w-8 h-8 bg-white rounded-full pointer-events-none z-[100] mix-blend-difference transition-transform duration-300 ease-out will-change-transform hidden md:block"
    />
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="fixed top-0 w-full z-50 px-4 pt-4">
      <header className="max-w-7xl mx-auto bg-paper/90 backdrop-blur-[24px] border-2 border-ink rounded-[12px] px-4 md:px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-headline text-lg md:text-2xl tracking-tighter uppercase truncate max-w-[200px] md:max-w-none hover:text-primary transition-colors">
          Agarwal Earthmoving Enterprises
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 font-sans font-bold">
          <Link to="/services" className="hover:text-primary transition-colors uppercase">Services</Link>
          <Link to="/projects" className="hover:text-primary transition-colors uppercase">Projects</Link>
          <Link to="/about" className="hover:text-primary transition-colors uppercase">About</Link>
        </nav>

        <div className="hidden md:block">
          <Link to="/contact" className="bg-ink text-primary px-6 py-2 rounded-[12px] border-2 border-ink font-sans font-bold uppercase hard-shadow-nav hover:bg-primary hover:text-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:hard-shadow-none active:translate-y-[4px] transition-all inline-block">
            Contact
          </Link>
        </div>

        <button 
          className="md:hidden bg-paper border-2 border-ink p-2 rounded-[8px] hard-shadow-nav active:translate-y-[2px] active:hard-shadow-none transition-all"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-[80px] left-4 right-4 bg-paper border-2 border-ink rounded-[12px] p-4 flex flex-col gap-4 hard-shadow md:hidden"
          >
            <Link to="/services" className="font-headline text-2xl uppercase border-b-2 border-ink/10 pb-2">Services</Link>
            <Link to="/projects" className="font-headline text-2xl uppercase border-b-2 border-ink/10 pb-2">Projects</Link>
            <Link to="/about" className="font-headline text-2xl uppercase border-b-2 border-ink/10 pb-2">About</Link>
            <Link to="/contact" className="bg-ink text-primary px-6 py-3 rounded-[12px] border-2 border-ink font-sans font-bold uppercase text-center mt-2">
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-ink text-paper pt-20 pb-10 px-4 border-t-4 border-ink">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
        <div className="md:col-span-6">
          <h2 className="font-headline text-4xl md:text-6xl lg:text-7xl uppercase tracking-tighter mb-6 text-primary">Agarwal Earthmoving<br/>Enterprises</h2>
          <p className="font-sans text-lg max-w-sm mb-8">Industrial earthmoving and infrastructure services portfolio.</p>
          
          <div className="flex flex-col gap-2 max-w-sm">
            <label className="font-mono text-xs uppercase tracking-widest text-paper/60">Newsletter</label>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="ENTER EMAIL" 
                className="bg-transparent border-2 border-paper rounded-[8px] px-4 py-3 flex-1 font-sans text-paper placeholder:text-paper/40 focus:outline-none focus:border-primary"
              />
              <button className="bg-primary text-ink px-6 py-3 rounded-[8px] font-headline uppercase hover:bg-white transition-colors border-2 border-primary hover:border-white">
                Submit
              </button>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col gap-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-paper/60 mb-2">Store</h3>
          <Link to="/equipment" className="font-sans font-bold uppercase tracking-wide hover:text-primary transition-colors">Equipment</Link>
          <Link to="/merch" className="font-sans font-bold uppercase tracking-wide hover:text-primary transition-colors">Merch</Link>
          <Link to="/parts" className="font-sans font-bold uppercase tracking-wide hover:text-primary transition-colors">Parts</Link>
        </div>

        <div className="md:col-span-2 flex flex-col gap-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-paper/60 mb-2">Info</h3>
          <Link to="/about" className="font-sans font-bold uppercase tracking-wide hover:text-primary transition-colors">About Us</Link>
          <Link to="/careers" className="font-sans font-bold uppercase tracking-wide hover:text-primary transition-colors">Careers</Link>
          <Link to="/contact" className="font-sans font-bold uppercase tracking-wide hover:text-primary transition-colors">Contact</Link>
        </div>

        <div className="md:col-span-2 flex flex-col gap-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-paper/60 mb-2">Social</h3>
          <a href="#" className="font-sans font-bold uppercase tracking-wide hover:text-primary transition-colors">Instagram</a>
          <a href="#" className="font-sans font-bold uppercase tracking-wide hover:text-primary transition-colors">Twitter</a>
          <a href="#" className="font-sans font-bold uppercase tracking-wide hover:text-primary transition-colors">LinkedIn</a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-paper/20 font-mono text-xs text-paper/60">
        <p>© 2026 Agarwal Earthmoving Enterprises. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="relative min-h-screen bg-paper text-ink selection:bg-primary selection:text-ink">
      <div className="fixed inset-0 bg-noise z-50 pointer-events-none"></div>
      <CustomCursor />
      <Navbar />
      <main className="pt-24">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
