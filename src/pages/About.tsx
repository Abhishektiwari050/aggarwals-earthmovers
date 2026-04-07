import React from "react";
import { motion } from "motion/react";

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="py-20 px-4 max-w-7xl mx-auto"
    >
      <div className="mb-20">
        <h1 className="font-headline text-5xl sm:text-6xl md:text-[8rem] uppercase tracking-tighter leading-[0.85] glitch-hover mb-8">
          About<br/>Us
        </h1>
        <p className="font-sans text-xl md:text-2xl font-medium max-w-2xl border-l-4 border-ink pl-6">
          Founded in 2001, Agarwal Earthmoving Enterprises has grown from a single bulldozer to a tier-1 industrial fleet.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="bg-primary rounded-[24px] border-4 border-ink p-8 hard-shadow">
          <h2 className="font-headline text-3xl md:text-4xl uppercase tracking-tighter mb-6">Our Mission</h2>
          <p className="font-sans text-lg font-medium leading-relaxed">
            To provide unparalleled heavy machinery and earthmoving services that form the bedrock of tomorrow's infrastructure. We believe in precision, safety, and raw power applied intelligently.
          </p>
        </div>
        
        <div className="bg-ink text-paper rounded-[24px] border-4 border-ink p-8 hard-shadow-sm">
          <h2 className="font-headline text-3xl md:text-4xl uppercase tracking-tighter mb-6 text-primary">Safety First</h2>
          <p className="font-sans text-lg font-medium leading-relaxed">
            Zero LTI (Lost Time Incidents) is not just a goal; it's our standard. Every operator is rigorously trained, and every machine is meticulously maintained to ensure absolute safety on site.
          </p>
        </div>
      </div>

      <div className="mb-20">
        <h2 className="font-headline text-4xl md:text-5xl uppercase tracking-tighter mb-12 text-center">By The Numbers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Years Active", value: "25+" },
            { label: "Tons Moved", value: "1.2M" },
            { label: "Heavy Units", value: "150" },
            { label: "LTI Incidents", value: "0" }
          ].map((stat, i) => (
            <div key={i} className="bg-paper border-4 border-ink rounded-[24px] p-6 text-center hard-shadow hover:translate-x-[4px] hover:translate-y-[4px] hover:hard-shadow-none transition-all">
              <div className="font-headline text-4xl md:text-6xl text-primary mb-2 text-stroke-ink">{stat.value}</div>
              <div className="font-mono text-sm font-bold uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative rounded-[32px] border-4 border-ink overflow-hidden aspect-video bg-ink hard-shadow">
        <img 
          src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=1600&ixlib=rb-4.0.3" 
          alt="Team at work" 
          className="w-full h-full object-cover opacity-60 transition-all duration-700 hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h2 className="font-headline text-4xl md:text-8xl text-paper uppercase tracking-tighter mix-blend-overlay">The Crew</h2>
        </div>
      </div>
    </motion.div>
  );
}
