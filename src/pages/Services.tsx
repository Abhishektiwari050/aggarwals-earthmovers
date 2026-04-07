import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "01",
      title: "Precision Earthmoving",
      desc: "Total landscape engineering and topographical restructuring for heavy industrial zones. We utilize GPS-guided grading and 50T+ excavators to ensure millimeter precision on massive scales.",
      img: "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200&ixlib=rb-4.0.3"
    },
    {
      id: "02",
      title: "Structural Demolition",
      desc: "Safe, systematic removal of complex industrial structures. Our high-reach arms and hydro-fracturing techniques mitigate hazardous risks while maximizing material recovery.",
      img: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&q=80&w=1200&ixlib=rb-4.0.3"
    },
    {
      id: "03",
      title: "Bulk Logistics",
      desc: "Uninterrupted material flow for large-scale mining and commercial infrastructure projects. Our multi-axle fleet and real-time GPS tracking ensure materials arrive exactly when needed.",
      img: "/assets/images/dump_truck.png"
    },
    {
      id: "04",
      title: "Site Remediation",
      desc: "Environmental cleanup and soil stabilization. We prepare compromised land for new development, adhering to the simplest environmental compliance standards.",
      img: "/assets/images/bulldozer.png"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="py-20 px-4 max-w-7xl mx-auto"
    >
      <div className="mb-20">
        <h1 className="font-headline text-5xl sm:text-6xl md:text-[8rem] uppercase tracking-tighter leading-[0.85] glitch-hover mb-8">
          Our<br/>Services
        </h1>
        <p className="font-sans text-xl md:text-2xl font-medium max-w-2xl border-l-4 border-ink pl-6">
          Comprehensive heavy machinery solutions engineered for maximum efficiency, safety, and scale.
        </p>
      </div>

      <div className="flex flex-col gap-12">
        {services.map((service, idx) => (
          <div key={service.id} className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center`}>
            <div className="w-full md:w-1/2">
              <div className="bg-ink rounded-[24px] border-4 border-ink overflow-hidden aspect-video relative hard-shadow group">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-primary text-ink font-headline text-2xl px-4 py-2 rounded-full border-2 border-ink">
                  {service.id}
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 flex flex-col gap-6">
              <h2 className="font-headline text-3xl md:text-5xl uppercase tracking-tighter">{service.title}</h2>
              <p className="font-sans text-lg font-medium bg-paper p-4 border-2 border-ink rounded-[12px]">{service.desc}</p>
              <button className="bg-ink text-primary px-8 py-4 rounded-[12px] border-2 border-ink font-sans font-bold text-lg uppercase hard-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:hard-shadow-none active:translate-y-[4px] transition-all flex items-center gap-4 w-fit">
                Request Quote <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
