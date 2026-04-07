import React, { useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="pt-16 pb-20 px-4 min-h-[90vh] flex items-center relative">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 relative z-10">
          <div className="absolute -top-12 left-0 bg-primary text-ink font-bold px-4 py-1 rounded-full -rotate-2 border-2 border-ink text-sm uppercase">
            Industrial Grade
          </div>
          <h1 className="font-headline text-5xl sm:text-6xl md:text-[8rem] leading-[0.85] uppercase tracking-tighter mb-8 glitch-hover">
            Earth<br/>Movers
          </h1>
          <p className="font-sans text-xl md:text-2xl font-medium max-w-lg mb-10 border-l-4 border-ink pl-6">
            Heavy-duty infrastructure and topographical restructuring. We move the earth so you can build on it.
          </p>
          <Link to="/projects" className="bg-ink text-primary px-8 py-4 rounded-[12px] border-2 border-ink font-sans font-bold text-xl uppercase hard-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:hard-shadow-none active:translate-y-[4px] transition-all flex items-center gap-4 w-fit">
            Start Project <ArrowRight className="w-6 h-6" />
          </Link>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative z-0 rounded-[32px] border-4 border-ink overflow-hidden aspect-[4/5] bg-ink">
            <img 
              src="/assets/images/hero.png" 
              alt="Heavy machinery" 
              className="w-full h-full object-cover opacity-80 contrast-125 transition-transform duration-700 hover:scale-105"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-primary border-4 border-ink p-6 rounded-[16px] hard-shadow animate-float z-10 w-64 hidden md:block">
            <div className="font-headline text-4xl mb-2">50T+</div>
            <div className="font-sans font-bold uppercase text-sm">Excavation Capacity</div>
            <div className="mt-4 h-2 bg-ink w-full rounded-full overflow-hidden border-2 border-ink">
              <div className="h-full bg-paper w-3/4 border-r-2 border-ink"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Marquee = () => {
  return (
    <div className="w-full bg-primary border-y-4 border-ink py-4 marquee-container flex">
      <div className="marquee-content font-headline text-4xl uppercase tracking-tighter flex gap-8">
        <span>Heavy Machinery</span><span>•</span>
        <span>Precision Engineering</span><span>•</span>
        <span>Structural Demolition</span><span>•</span>
        <span>Bulk Logistics</span><span>•</span>
        <span>Heavy Machinery</span><span>•</span>
        <span>Precision Engineering</span><span>•</span>
        <span>Structural Demolition</span><span>•</span>
        <span>Bulk Logistics</span><span>•</span>
      </div>
    </div>
  );
};

const BentoGrid = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-headline text-4xl md:text-7xl uppercase tracking-tighter glitch-hover">Capabilities</h2>
          <Link to="/services" className="hidden md:flex items-center gap-2 font-sans font-bold uppercase hover:text-primary transition-colors">
            View All Services <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto md:auto-rows-[300px]">
          <Link to="/services" className="md:col-span-2 md:row-span-2 bg-ink rounded-[24px] border-4 border-ink p-8 relative overflow-hidden group hover:translate-x-[4px] hover:-translate-y-[4px] transition-transform min-h-[400px] md:min-h-0 block">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200&ixlib=rb-4.0.3')] bg-cover bg-center opacity-40 mix-blend-overlay transition-all duration-500"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="bg-primary text-ink font-bold px-4 py-1 rounded-full w-fit border-2 border-ink uppercase text-sm">Primary Service</div>
              <div>
                <h3 className="font-headline text-4xl md:text-5xl text-paper uppercase tracking-tighter mb-4">Precision<br/>Earthmoving</h3>
                <p className="font-sans text-paper/80 text-lg max-w-md">Total landscape engineering and topographical restructuring for heavy industrial zones.</p>
              </div>
            </div>
          </Link>

          <Link to="/services" className="bg-paper rounded-[24px] border-4 border-ink p-8 hard-shadow bg-dots hover:scale-[1.02] hover:translate-x-[4px] hover:translate-y-[4px] hover:hard-shadow-none transition-all flex flex-col justify-between min-h-[300px] md:min-h-0 block">
            <div className="w-12 h-12 bg-ink rounded-full flex items-center justify-center text-primary font-headline text-xl border-2 border-ink">02</div>
            <div>
              <h3 className="font-headline text-2xl uppercase tracking-tighter mb-2 bg-paper inline-block px-2 border-2 border-ink">Demolition</h3>
              <p className="font-sans font-medium text-sm bg-paper p-2 border-2 border-ink mt-2">Safe, systematic removal of complex industrial structures.</p>
            </div>
          </Link>

          <Link to="/services" className="bg-primary rounded-[24px] border-4 border-ink p-8 hard-shadow hover:scale-[1.02] hover:translate-x-[4px] hover:translate-y-[4px] hover:hard-shadow-none transition-all flex flex-col justify-between min-h-[300px] md:min-h-0 block">
            <div className="w-12 h-12 bg-ink rounded-full flex items-center justify-center text-primary font-headline text-xl border-2 border-ink">03</div>
            <div>
              <h3 className="font-headline text-2xl uppercase tracking-tighter mb-2">Logistics</h3>
              <p className="font-sans font-medium text-sm">Uninterrupted material flow for large-scale mining projects.</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

const EquipmentGrid = () => {
  const items = [
    { title: "Excavators", desc: "50T to 100T class for heavy digging.", img: "/assets/images/hero.png" },
    { title: "Bulldozers", desc: "D8 to D11 equivalents for grading.", img: "/assets/images/bulldozer.png" },
    { title: "Dump Trucks", desc: "Articulated & Rigid haulers.", img: "/assets/images/dump_truck.png" },
    { title: "Loaders", desc: "High capacity front-end loaders.", img: "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=600&ixlib=rb-4.0.3" },
  ];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="font-headline text-4xl md:text-7xl uppercase tracking-tighter glitch-hover">Our Fleet</h2>
        <p className="font-sans text-xl font-medium mt-4 border-l-4 border-ink pl-4">Hover to interact with our heavy machinery lineup.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 0.95 }}
            className="relative group block p-2 h-full w-full cursor-none"
          >
            <div className="absolute inset-0 bg-primary rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-4 border-ink"></div>
            <div className="relative bg-paper border-4 border-ink rounded-[24px] p-6 h-full flex flex-col items-center text-center hard-shadow group-hover:hard-shadow-none transition-all">
              <div className="w-32 h-32 rounded-full border-4 border-ink mb-6 overflow-hidden bg-ink">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" loading="lazy" />
              </div>
              <h3 className="font-headline text-2xl uppercase mb-2">{item.title}</h3>
              <p className="font-sans font-medium text-sm">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const MissionReveal = () => {
  return (
    <section className="py-32 px-4 bg-primary border-y-4 border-ink relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-10"></div>
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-headline text-4xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-[0.9]"
        >
          We don't just move earth. <br/>
          <span className="text-paper text-stroke-ink block mt-4">We shape the future.</span>
        </motion.h2>
      </div>
    </section>
  );
};

const HorizontalScroll = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -340 : 340;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const projects = [
    { id: 1, title: "Sector 7 Site Prep", status: "Active", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600" },
    { id: 2, title: "Highway Expansion", status: "Active", img: "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=600" },
    { id: 3, title: "Urban Demolition", status: "Completed", img: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&q=80&w=600" },
    { id: 4, title: "Quarry Operations", status: "Completed", img: "https://images.unsplash.com/photo-1580982327559-c1202864eb05?auto=format&fit=crop&q=80&w=600" },
  ];

  return (
    <section className="py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <h2 className="font-headline text-4xl md:text-7xl uppercase tracking-tighter glitch-hover">New Drops</h2>
          <div className="flex gap-4">
            <button onClick={() => scroll('left')} aria-label="Scroll left" className="w-12 h-12 bg-paper border-2 border-ink rounded-full flex items-center justify-center hard-shadow-nav hover:bg-primary hover:translate-x-[2px] hover:translate-y-[2px] hover:hard-shadow-none transition-all">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button onClick={() => scroll('right')} aria-label="Scroll right" className="w-12 h-12 bg-paper border-2 border-ink rounded-full flex items-center justify-center hard-shadow-nav hover:bg-primary hover:translate-x-[2px] hover:translate-y-[2px] hover:hard-shadow-none transition-all">
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar"
        >
          {projects.map((project) => (
            <div key={project.id} className="min-w-[320px] snap-start">
              <div className="bg-paper border-2 border-ink p-4 rounded-[16px] hard-shadow flex flex-col gap-4">
                <div className={`aspect-square rounded-[8px] border-2 border-ink overflow-hidden relative ${project.status === 'Completed' ? 'opacity-60' : ''}`}>
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                  {project.status === 'Completed' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-ink text-paper font-headline text-2xl uppercase px-4 py-2 -rotate-12 border-2 border-paper">Sold Out</div>
                    </div>
                  )}
                </div>
                <div>
                  <div className="font-mono text-xs font-bold mb-1 uppercase">{project.status}</div>
                  <h3 className="font-headline text-2xl uppercase tracking-tighter">{project.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { quote: "Agarwal Earthmoving transformed our site prep timeline. Unmatched precision.", author: "Sarah Jenkins", role: "Chief Engineer, BuildCo" },
    { quote: "Their fleet is top-tier. We didn't experience a single day of downtime.", author: "Marcus Thorne", role: "Project Manager, Apex Infra" },
    { quote: "The demolition phase was handled with incredible safety and speed.", author: "David Chen", role: "Director, Urban Renewal" },
    { quote: "True professionals. They moved mountains for our highway expansion.", author: "Elena Rodriguez", role: "State Transit Authority" },
  ];

  return (
    <section className="py-20 bg-ink text-paper border-y-4 border-ink overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <h2 className="font-headline text-4xl md:text-7xl uppercase tracking-tighter text-primary glitch-hover">Client Feedback</h2>
      </div>
      
      <div className="marquee-infinite-container bg-ink py-4">
        <div className="marquee-infinite-content gap-6 px-3">
          {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="min-w-[350px] md:min-w-[450px] bg-paper text-ink border-4 border-primary p-8 rounded-[24px] hard-shadow-sm flex flex-col justify-between">
              <p className="font-sans text-lg md:text-xl font-bold mb-8">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full border-2 border-ink flex items-center justify-center font-headline text-xl">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="font-headline uppercase text-sm">{t.author}</div>
                  <div className="font-mono text-xs opacity-70">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <Marquee />
      <BentoGrid />
      <EquipmentGrid />
      <MissionReveal />
      <HorizontalScroll />
      <Testimonials />
    </motion.div>
  );
}
