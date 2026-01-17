"use client";
import React from "react";
import { motion } from "framer-motion";
import { Move } from "lucide-react";

const EXPERIENCES = [
  {
    role: "Tech Intern",
    company: "OLX India",
    period: "Upcoming Apr 2026",
    desc: "Incoming Software Engineering Intern. Ready to architect scalable solutions for high-traffic marketplaces.",
    rotate: -6,
    className: "-top-[0%] -left-[12%] md:top-[5%] md:left-[5%] bg-[#e8dfc8] text-neutral-900 w-72 md:w-80 aspect-[4/3]", // Darker Bone
    type: "tech"
  },
  {
    role: "Full Stack Intern",
    company: "Naapjhok Lifestyle",
    period: "Jun - Jul 2025",
    desc: "Developed full-stack web solutions. Optimized frontend performance and user experience for the lifestyle brand.",
    rotate: 8,
    className: "top-[22%] -right-[20%] md:top-[0%] md:right-[10%] bg-[#d4d4d4] text-neutral-900 w-64 md:w-64 aspect-square", // Darker Concrete
    type: "creative"
  },
  {
    role: "2nd Prize Winner",
    company: "Shiv Nadar Univ",
    period: "Mar 2025",
    desc: "HackData Hackathon (Shiv Nadar). Built an innovative data-driven solution under intense deadline pressure 🏆.",
    rotate: -6,
    className: "left-[-10%] top-[20%] md:top-[45%] md:left-[75%] bg-[#e8dfc8] text-neutral-900 w-60 md:w-72 aspect-[11/9] border-4 border-black/5", // Darker Bone
    type: "award"
  },
  {
    role: "3rd Prize Winner",
    company: "DSC JIIT",
    period: "Jan 2025",
    desc: "HackIn Winter Hackathon. Developed a winning utilitarian tool recognized for its impact and code quality 🥉.",
    rotate: 15,
    className: "bottom-[-5%] right-[10%] bg-[#d4d4d4] text-neutral-900 w-64 md:w-80 aspect-[12/10]", // Darker Concrete
    type: "award"
  },
  {
    role: "Web Master",
    company: "JIIT Optica",
    period: "Sep 2024 - May 2025",
    desc: "Led web initiatives for the chapter. Managed digital presence and mentored junior developers.",
    rotate: -8,
    className: "-right-[15%] bottom-[18%] md:bottom-[5%] md:left-[15%] bg-[#e8dfc8] text-neutral-900 w-64 md:w-72 aspect-square", // Darker Bone
    type: "design"
  },
  {
    role: "Freelance Dev",
    company: "Dulitfest",
    period: "Feb 2024",
    desc: "Delivered complete event website. Handled end-to-end development, deployment, and high-volume traffic management.",
    rotate: 12,
    className: "top-[68%] -left-[10%] md:top-[40%] md:left-[-2%] bg-[#d4d4d4] text-neutral-900 border border-black/5 w-64 md:w-80 aspect-[4/3]", // Darker Concrete
    type: "code"
  },
  {
    role: "Tech Member",
    company: "JIIT Optica",
    period: "Sep 2023 - Sep 2024",
    desc: "Core technical team member. Contributed to workshops, event management, and community growth.",
    rotate: -5,
    className: "-top-[10%] -right-[15%] md:top-[15%] md:left-[30%] bg-[#e8dfc8] text-neutral-900 w-64 aspect-[3/4]", // Darker Bone
    type: "edu"
  }
];

const DraggableCard = ({ item }: { item: typeof EXPERIENCES[0] }) => {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -5000, right: 5000, top: -5000, bottom: 5000 }} 
      dragMomentum={false} 
      initial={{ 
        rotate: item.rotate,
        x: Math.random() * 50 - 25, // Subtle randomness
      }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 100, cursor: "grab" }}
      whileDrag={{ scale: 1.1, zIndex: 100, cursor: "grabbing" }}
      className={`
        absolute p-6 rounded-[1.5rem] shadow-2xl flex flex-col justify-between select-none transition-shadow duration-300 hover:shadow-3xl 
        border border-black/5 overflow-hidden
        ${item.className}
      `}
    >
        {/* Noise Texture Overlay */}
        <div 
            className="absolute inset-0 opacity-[0.4] pointer-events-none z-0 mix-blend-multiply"
            style={{ 
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` 
            }}
        />

        {/* Decorative Tape specific to card type - Adjusted colors for Light Theme */}
        {item.type === 'tech' && <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-2 bg-black/10 z-10" />}
        {item.type === 'creative' && <div className="absolute -top-3 right-4 w-8 h-8 rounded-full bg-orange-500/10 backdrop-blur-md z-10" />}
        
        {/* Header - Time Only */}
        <div className="flex justify-between items-start mb-auto relative z-10 w-full">
            <span className="font-mono text-xs font-bold uppercase tracking-widest border border-black/20 px-3 py-1.5 rounded-full bg-white/40 text-neutral-900">
                {item.period}
            </span>
        </div>

        {/* Main Content - Role & Company */}
        <div className="relative z-10 flex flex-col gap-2 mb-auto mt-4">
            <h3 className="font-display font-black text-2xl md:text-3xl leading-none tracking-tight text-neutral-900">
                {item.role}
            </h3>
            <p className="font-serif italic text-base text-neutral-700">
                {item.company}
            </p>
        </div>

        {/* Footer Barcode */}
        <div className="relative z-10 mt-auto pt-4 border-t border-black/5 flex justify-between items-end opacity-30">
            <div className="h-4 w-24 bg-current" style={{ clipPath: 'polygon(0 0, 100% 0, 95% 100%, 0% 100%)', backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, currentColor 2px, currentColor 4px)' }}></div>
            <div className="font-mono text-[8px]">ID-{Math.floor(Math.random() * 999)}</div>
        </div>
    </motion.div>
  );
};

export const Experience = () => {
  return (
    <section id="experience" className="relative z-10 w-full h-[140vh] bg-[#ff5a2c] overflow-hidden flex items-center justify-center">
        
        {/* Background Patterns */}
        <div className="absolute inset-0 pointer-events-none opacity-20"
             style={{ 
                 backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', 
                 backgroundSize: '50px 50px' 
             }} 
        />

        {/* Layout Container */}
        <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Central Typography */}
            <div className="relative z-0 text-center pointer-events-none select-none mix-blend-overlay px-4">
                 <h2 className="text-[10vw] md:text-[10vw] font-black font-display text-white uppercase leading-[0.8] tracking-tighter mb-4">
                    My<br/>Journey
                 </h2>
                 <p className="max-w-2xl mx-auto text-white/90 text-xl md:text-2xl font-medium font-serif italic leading-relaxed mb-8">
                    "Every experience in my life is important & taught me a lot."
                 </p>
                 
                 <p className="text-white/90 text-xl md:text-2xl font-medium font-serif italic leading-relaxed mb-8">• Drag cards to move on Canvas • </p>
            </div>

            {/* Draggable Cards Layer */}
            {EXPERIENCES.map((item, i) => (
                 <DraggableCard key={i} item={item} />
            ))}

        </div>

    </section>
  );
};
