"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import Image from "next/image";
import { FaReact, FaCode } from "react-icons/fa";
import { ArrowDown } from "lucide-react";

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Mouse move effect - ONLY used for floating elements, not the container
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }
  
  // Smooth mouse motion with "luxury" weight
  const smoothX = useSpring(mouseX, { stiffness: 30, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 30, damping: 20 });
  
  // Parallax transforms 
  const p1x = useTransform(smoothX, [-0.5, 0.5], ["-30px", "30px"]);
  const p1y = useTransform(smoothY, [-0.5, 0.5], ["-30px", "30px"]);
  
  const p2x = useTransform(smoothX, [-0.5, 0.5], ["40px", "-40px"]);
  const p2y = useTransform(smoothY, [-0.5, 0.5], ["40px", "-40px"]);

  const p3x = useTransform(smoothX, [-0.5, 0.5], ["-50px", "50px"]);
  const p3y = useTransform(smoothY, [-0.5, 0.5], ["-20px", "20px"]);

  return (
    <section 
        ref={containerRef} 
        onMouseMove={handleMouseMove}
        className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-[#0A0A0A] selection:bg-orange-500 selection:text-white perspective-1000"
    style={{
    backgroundImage: "url('https://framerusercontent.com/images/EAhU8BVUtR38UQjszRm0II6p03U.png?width=1440&height=1024')",
  }}
    >
      {/* Top Label */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute top-24 left-0 right-0 text-center z-10 mix-blend-difference"
      >
          <span className="font-display italic text-amber-600/80 text-lg tracking-widest">Web Developer & Tech Enthusiast</span>
          <div className="h-[1px] w-24 bg-amber-600/30 mx-auto mt-2" />
      </motion.div>

      {/* LAYER 1: Filled Base Text (Foreground with Difference) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none z-40 select-none pointer-events-none mix-blend-difference">
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[17vw] md:text-[18vw] font-display font-black text-white tracking-tighter"
          >
              RAJAT
          </motion.h1>
          <motion.h1 
             initial={{ y: 100, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
             className="text-[17vw] md:text-[18vw] font-display font-black text-white tracking-tighter -mt-[4vw]"
          >
              BHATI
          </motion.h1>
          <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
               className="font-display italic text-amber-600 text-xl md:text-4xl z-40 bg-black/50 backdrop-blur-sm px-4 py-2"
          >
              — Upcoming Tech Intern @ OLX
          </motion.p>
      </div>

      {/* LAYER 2: Floating Images (Middle) */}
      
      {/* Tape-style Connector Line */}
      <div className="absolute top-[40%] left-[20%] w-[60%] h-[1px] bg-white/10 -rotate-12 z-10 pointer-events-none hidden md:block" />

      {/* Floating Image 1 (Far Left) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        style={{ x: p1x, y: p1y }}
        className="absolute top-[15%] left-[8%] md:top-[15%] md:left-[10%] z-20 w-32 md:w-64 aspect-[3/4] cursor-pointer"
      >
          <motion.div
             initial={{ scale: 1, opacity: 0 }}
             animate={{ scale: 1, opacity: 1, y: [0, -15, 0], rotate: -12 }}
             transition={{ 
              opacity: { duration: 1.5 },
                scale: { type: "spring", stiffness: 260, damping: 20 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 0 }
             }}
             className="w-full h-full p-2 md:p-3 bg-white shadow-2xl hover:scale-105 hover:rotate-[-5deg] transition-transform duration-500 will-change-transform group"
          >
              <div className="relative w-full h-full bg-neutral-900 overflow-hidden">
                   <Image src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop" alt="Coding" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-gray-200/50 backdrop-blur rounded-full shadow-sm z-30" /> 
          </motion.div>
      </motion.div>

      {/* Floating Image 2 (Right Side) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        style={{ x: p2x, y: p2y }}
        className="absolute bottom-[42%] right-[2%] md:bottom-[30%] md:right-[10%] z-20 w-40 md:w-80 aspect-square cursor-pointer"
      >
           <motion.div
             initial={{ scale: 1, opacity: 0 }}
             animate={{ scale: 1, opacity: 1, y: [0, -20, 0], rotate: 6 }}
             transition={{ 
              opacity: { duration: 1.5 },
                scale: { type: "tween", stiffness: 260, damping: 20, delay: 0.05 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 },
                rotate: { duration: 0 }
             }}
             className="w-full h-full p-2 md:p-3 bg-white shadow-2xl hover:scale-105 hover:rotate-[0deg] transition-transform duration-500 will-change-transform group"
           >
                <div className="relative w-full h-full bg-neutral-800 overflow-hidden flex items-center justify-center">
                        <Image src="/hero-bg2.jpg" alt="UI Design" fill className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute -top-4 inset-x-0 mx-auto w-16 h-6 bg-white/30 backdrop-blur z-30 rotate-1" />
           </motion.div>
      </motion.div>

      {/* Floating Image 3 (Bottom Left - less obtrusive) */}
      <motion.div 
      initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        style={{ x: p3x, y: p3y }}
        className="absolute bottom-[20%] left-[10%] md:bottom-[30%] md:left-[35%] z-20 w-48 md:w-72 aspect-video cursor-pointer"
      >
           <motion.div
             initial={{ scale: 1, opacity: 0 }}
             animate={{ scale: 1, opacity: 1, y: [0, -12, 0], rotate: -8 }}
             transition={{ 
              opacity: { duration: 1.5 },
                scale: { type: "spring", stiffness: 260, damping: 20, delay: 0.1 },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 },
                rotate: { duration: 0 }
             }}
             className="w-full h-full p-2 md:p-3 bg-white shadow-2xl hover:scale-105 hover:rotate-[-2deg] transition-transform duration-500 will-change-transform group"
           >
               <div className="relative w-full h-full bg-black overflow-hidden group">
                       <Image 
                          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop" 
                          alt="Code logic" 
                          fill 
                          className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" 
                       />
               </div>
           </motion.div>
      </motion.div>

      {/* Bottom Status Bar */}
      <div className="absolute bottom-8 left-6 md:left-12 flex items-center gap-3">
           <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
           <span className="font-mono text-xs md:text-sm text-neutral-400 tracking-widest uppercase">Desktop viewport improves visual flow.</span>
      </div>

       {/* Circular Action Button */}
       <motion.div 
         initial={{ opacity: 0, rotate: 180 }}
         animate={{ opacity: 1, rotate: 0 }}
         transition={{ delay: 1.5, duration: 1 }}
         className="absolute bottom-14 right-5 md:bottom-8 md:right-12"
       >
            <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center group cursor-pointer">
                  {/* Rotating Text Ring */}
                 <div className="absolute inset-0 animate-[spin_10s_linear_infinite]">
                      <svg viewBox="0 0 100 100" className="w-full h-full fill-neutral-500 text-[10px] tracking-widest uppercase font-mono">
                           <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                           <text>
                               <textPath href="#circlePath" startOffset="0%">
                                   Scroll Down • Scroll Down • Scroll Down •
                               </textPath>
                           </text>
                      </svg>
                 </div>
                 {/* Center Button */}
                 <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <ArrowDown className="text-black w-6 h-6 md:w-8 md:h-8 -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                 </div>
            </div>
       </motion.div>

    </section>
  );
};
