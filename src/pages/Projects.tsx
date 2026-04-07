import React from "react";
import { motion } from "motion/react";

export default function Projects() {
  const projects = [
    { id: 1, title: "Sector 7 Site Prep", status: "Active", span: "col-span-1 md:col-span-2 row-span-2", img: "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200&ixlib=rb-4.0.3" },
    { id: 2, title: "Highway Expansion", status: "Active", span: "col-span-1 row-span-1", img: "https://images.unsplash.com/photo-1579412690850-bd41cd0af397?auto=format&fit=crop&q=80&w=600&ixlib=rb-4.0.3" },
    { id: 3, title: "Urban Demolition", status: "Completed", span: "col-span-1 row-span-1", img: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&q=80&w=600&ixlib=rb-4.0.3" },
    { id: 4, title: "Quarry Operations", status: "Completed", span: "col-span-1 row-span-2", img: "https://images.unsplash.com/photo-1580982327559-c1202864eb05?auto=format&fit=crop&q=80&w=600&ixlib=rb-4.0.3" },
    { id: 5, title: "Bridge Foundation", status: "Active", span: "col-span-1 md:col-span-2 row-span-1", img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1200&ixlib=rb-4.0.3" },
    { id: 6, title: "Dam Reinforcement", status: "Completed", span: "col-span-1 md:col-span-3 row-span-2", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1600&ixlib=rb-4.0.3" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="py-20 px-4 max-w-7xl mx-auto"
    >
      <div className="mb-12">
        <h1 className="font-headline text-5xl sm:text-6xl md:text-[8rem] uppercase tracking-tighter leading-[0.85] glitch-hover mb-8">
          Project<br/>Archive
        </h1>
        <p className="font-sans text-xl md:text-2xl font-medium max-w-2xl border-l-4 border-ink pl-6">
          A showcase of our most demanding topographical and structural challenges.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[250px] gap-6">
        {projects.map((project) => (
          <div key={project.id} className={`relative bg-ink rounded-[24px] border-4 border-ink overflow-hidden group hard-shadow hover:translate-x-[4px] hover:translate-y-[4px] hover:hard-shadow-none transition-all ${project.span}`}>
            <img 
              src={project.img} 
              alt={project.title} 
              className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${project.status === 'Completed' ? 'opacity-60 group-hover:opacity-100' : 'opacity-80 group-hover:opacity-100'}`}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent"></div>
            
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
              <div>
                <h3 className="font-headline text-2xl md:text-3xl text-paper uppercase tracking-tighter">{project.title}</h3>
              </div>
              <div className={`font-mono text-xs font-bold uppercase px-3 py-1 rounded-full border-2 ${project.status === 'Active' ? 'bg-primary text-ink border-ink' : 'bg-ink text-paper border-paper'}`}>
                {project.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
