"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Marquee Animation
  const marqueeVariants = {
    animate: {
      x: [0, -1000],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          ease: "linear",
        },
      },
    },
  };

  return (
    <section id="about" className="sticky top-0 z-0 min-h-screen w-full bg-[#E3E3E3] text-black overflow-hidden flex flex-col">
      
      {/* 1. TOP MARQUEE STRIP */}
      <div className="w-full bg-amber-600 py-3 overflow-hidden whitespace-nowrap z-20 border-b border-black">
        <motion.div 
          className="inline-flex gap-8 items-center"
          variants={marqueeVariants}
          animate="animate"
        >
           {/* Duplicate text enough times to fill width + loop buffer */}
           {[...Array(10)].map((_, i) => (
             <React.Fragment key={i}>
                <span className="text-xl md:text-2xl font-black font-mono tracking-tighter uppercase text-black">
                  CODE IT • REFINE IT • SHIP IT • 
                </span>
                <span className="text-xl md:text-2xl font-black font-mono tracking-tighter uppercase text-white/90">
                  2025 WRAP •
                </span>
             </React.Fragment>
           ))}
        </motion.div>
      </div>

      {/* 2. MAIN CONTENT GRID */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 h-full">
        
        {/* LEFT PANEL: BIG TYPOGRAPHY */}
        <div className="lg:col-span-7 flex flex-col justify-center p-8 md:p-16 lg:p-24 border-b lg:border-b-0 lg:border-r border-black/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
                <div className="flex items-center gap-4 mb-6">
                   <div className="h-px w-8 bg-amber-600" />
                   <span className="text-sm font-bold font-mono uppercase tracking-[0.2em] text-amber-600">About Me</span>
                </div>
                
                <h2 className="text-[9vw] md:text-[5vw]  leading-[0.85] font-black font-display tracking-tighter mb-8 text-black">
                  SOFTWARE<br />
                  <span className="text-amber-600">ENGINEER</span>
                </h2>
                <h4 className="lg:text-[1vw] -mt-5 mb-8 font-black font-bold"> In Progress :) </h4>
                
                <div className="text-xl md:text-2xl font-medium tracking-tight text-neutral-600 max-w-xl">
                     <div className="md:hidden">
                      <div className="space-y-2">
                         <p className="text-xl md:text-2xl font-bold text-amber-600">Incoming Intern @ OLX India</p>
                          <p className="text-xl md:text-2xl font-bold text-neutral-400">Web Developer & Freelancer</p>
                          <p className="text-xl md:text-2xl font-bold text-black">Final-Year Student @ JIIT</p>
                         
                      </div>
                     </div>
                     <br />
              
                   
                    Turning concepts into code. <br />
                    I build interactive web applications engineered for <span className="text-amber-600 font-bold">performance, maintainability,</span> and <span className="text-black font-bold">optimization</span>.
                 </div>
                
                <div className="mt-12">
                   <Link href={`${process.env.NEXT_PUBLIC_RESUME}`} target="_blank" className="group w-fit relative px-8 py-4 bg-black text-white rounded-full overflow-hidden flex items-center gap-2 hover:pr-6 transition-all">
                       <span className="relative z-10 font-bold tracking-wide">My Resume</span>
                       <ArrowUpRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                       <div className="absolute inset-0 bg-amber-600 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                   </Link>
                </div>
            </motion.div>
        </div>

        {/* RIGHT PANEL: CONTENT & IMAGE */}
        <div className="lg:col-span-5 bg-[#0A0A0A] text-[#E3E3E3] flex flex-col relative">
             <div className="absolute -top-8 right-0 md:top-0 md:right-0 p-8 opacity-20 hover:opacity-100 transition-opacity duration-500 z-20">
                <ArrowUpRight className="w-24 h-24 stroke-1 text-white" />
             </div>

             {/* Top Half: Image/Visual */}
             <div className="h-[50%] w-full relative hidden md:block overflow-hidden border-b border-white/10 group">
                 <Image 
                    src="/me4.jpeg" 
                    alt="my-image" 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" 
                 />
                 <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />
                 
                 {/* Full Image Overlay for Current Status */}
                 <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-12 z-10">
                      <p className="font-mono text-amber-500 mb-4 tracking-widest text-sm uppercase">Current Status</p>
                      <div className="space-y-2">
                          <p className="text-xl md:text-2xl font-bold text-white">Final-Year Student @ JIIT</p>
                          <p className="text-xl md:text-2xl font-bold text-neutral-400">Web Developer & Freelancer</p>
                          <p className="text-xl md:text-2xl font-bold text-white">Incoming Intern @ OLX India</p>
                      </div>
                 </div>
             </div>

             {/* Bottom Half: Content */}
             <div className="md:h-[50%] p-8 md:p-12 flex flex-col justify-center">
                 <h3 className="text-2xl font-bold font-display mb-6 text-white">2025 WRAP</h3>
                 <p className="text-neutral-400 leading-relaxed mb-6">
                   A year spent strengthening data structure & algorithms and core programming fundamentals while building full-stack web applications. From backend logic and databases to real-time systems and modern web interfaces, the focus has been on efficiency, scalability, and clean execution. But the goal remained same:
                 </p>
                 <ul className="space-y-4 font-mono text-sm text-neutral-300">
                     <li className="flex items-center gap-3">
                         <span className="w-2 h-2 bg-amber-600 rounded-full animate-pulse" />
                         CODE IT. ensuring robust & scalable architecture.
                     </li>
                     <li className="flex items-center gap-3">
                         <span className="w-2 h-2 bg-amber-600 rounded-full animate-pulse delay-75" />
                         REFINE IT. performance, accessibility matter.
                     </li>
                     <li className="flex items-center gap-3">
                         <span className="w-2 h-2 bg-amber-600 rounded-full animate-pulse delay-150" />
                         SHIP IT. Deploying products that matter.
                     </li>  
                 </ul>
             </div>
        </div>
      </div>

    </section>
  );
};
