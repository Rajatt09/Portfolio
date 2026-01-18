"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const PROJECTS = [
  {
    title: "Collaber",
    category: "Real-time Collaboration Platform",
    description: "A platform where you can collaborate with video calls and chat features, whiteboard.",
    tags: ["React.js","Fabric.js", "WebRTC", "Socket.io", "Express.js",],
    image: "/projects/collaber.png",
    github: "https://github.com/Rajatt09/Collaber",
    live: "https://youtu.be/RXvFeirEVfc?feature=shared"
  },
  {
    title: "Bol-Hind",
    category: "Chrome Extension",
    description: "Voice-controlled Chrome browsing in Indian languages using AI4Bharat and Speech APIs.",
    tags: ["Typescript", "AI4Bharat Translation Models", "WebSockets", "Web Audio Api"],
    image: "/projects/bolhind.png",
    github: "https://github.com/Rajatt09/Bol-Hindi",
    live: "https://youtu.be/AJ2UfciH0CQ?si=983KkE1Km0v0QfdD"
  },
  {
    title: "BusBook", 
    category: "E-commerce",
    description: "Features real-time seat holding, secure booking, live updates via WebSockets, and email/PDF ticket confirmations.",
    tags: ["PostgreSQL (Supabase)", "Redis", "Docker", "React.js", "SendGrid"],
    image: "/projects/busbook.png",
    github: "https://github.com/Rajatt09/Bus-Ticket-Booking",
    live: "https://busbook-2lag.onrender.com/"
  },
  {
    title: "JSCOP",
    category: "Event Website",
    description: "This website is designed to communicate all details of jiit optica chapter annual flagship event-JSCOP 7.0.",
    tags: ["React.js", "Three.js", "Framer Motion"],
    image: "/projects/jscop.png",
    github: "https://github.com/Rajatt09/JSCOP-7.0-Frontend",
    live: "https://jscop-7-0-frontend.onrender.com/"
  }
];

const ProjectCard = ({ project }: { project: typeof PROJECTS[0] }) => {
  return (
    <div className="relative w-[85vw] md:w-[60vw] h-[60vh] flex-shrink-0 group overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-2xl">
        <Image 
            src={project.image} 
            alt={project.title} 
            fill 
            className="object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-700 scale-100 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-8 md:p-12 flex flex-col justify-end">
             <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-amber-500 font-mono text-xs tracking-widest uppercase mb-4 block">
                    {project.category}
                </span>
                <div className="flex justify-between items-start md:items-end gap-4 relative z-20">
                    <div className="max-w-[70%] md:max-w-full">
                         <h3 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
                            {project.title}
                         </h3>
                         <p className="text-neutral-300 max-w-md mb-6 line-clamp-2 md:line-clamp-2 text-sm md:text-base">
                             {project.description}
                         </p>
                         
                         {/* Desktop Tags */}
                         <div className="hidden md:flex gap-2">
                             {project.tags.map(tag => (
                                 <span key={tag} className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/90 backdrop-blur-md">
                                     {tag}
                                 </span>
                             ))}
                         </div>

                         {/* Mobile Marquee Tags */}
                         <div className="md:hidden w-[60vw] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
                            <motion.div 
                                className="flex gap-2 w-max"
                                animate={{ x: [0, -100] }}
                                transition={{ 
                                    duration: 10, 
                                    repeat: Infinity, 
                                    ease: "linear",
                                    repeatType: "loop"
                                }}
                            >
                                {[...project.tags, ...project.tags, ...project.tags].map((tag, i) => (
                                    <span key={`${tag}-${i}`} className="px-2 py-1 bg-white/10 rounded-full text-[10px] text-white/90 backdrop-blur-md whitespace-nowrap">
                                        {tag}
                                    </span>
                                ))}
                            </motion.div>
                         </div>
                    </div>
                    
                    {/* Action Buttons - Horizontal Pill Design */}
                    <div className="flex -ml-10 md:ml-0 items-center gap-4">
                        <a 
                            href={project.live} 
                            target="_blank" 
                            className="
                                px-3 md:px-6 py-3 rounded-full bg-white text-black font-bold text-xs tracking-wider uppercase 
                                flex items-center gap-2 hover:bg-neutral-200 transition-colors group/btn
                            "
                        >
                            <span className="md:block hidden">Visit</span>
                            <ArrowUpRight className="w-4 h-4 group-hover/btn:rotate-45 transition-transform" />
                        </a>
                        <a 
                            href={project.github} 
                            target="_blank" 
                            className="
                                px-3 md:px-6 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white 
                                font-bold text-xs tracking-wider uppercase flex items-center gap-2 
                                hover:bg-white hover:text-black transition-all group/git
                            "
                        >
                            <span className="md:block hidden">Code</span>
                            <FaGithub className="w-4 h-4" />
                        </a>
                    </div>

                </div>
             </div>
        </div>
    </div>
  );
};

export const Projects = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"] // Track scrolling of the tall container
  });

  // Transform vertical scroll into horizontal movement
  // We want to move from 0 to -100% (or similar) of the content width
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section 
        ref={targetRef} 
        id="projects" 
        className="relative h-[300vh] bg-[#080808] " // Slightly lighter background
    >
        {/* Sticky Viewport */}
        <div className="sticky top-0 h-screen overflow-hidden flex items-center border-t border-white/10"> {/* Added Top Border */}
            
            {/* Spotlight behind text */}
            <div className="absolute top-1/2 left-20 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none bg-gradient-to-b from-amber-500/20 via-amber-500/10 to-transparent" />

            {/* Horizontal Content Container */}
            <motion.div 
                style={{ x }}
                className="flex flex-nowrap gap-20 md:gap-48 px-10 md:px-20 items-center" // Increased Gap & Fixed Wrap
            >
                {/* 1. Section Title (Moves with the cards) */}
                <div className="flex-shrink-0 w-[80vw] md:w-[40vw] flex flex-col justify-center relative z-10">
                     <div className="flex items-center gap-4 text-amber-500 font-mono text-xs tracking-[0.3em] uppercase mb-6">
                        <div className="h-px w-10 bg-amber-500" />
                        Selected Works
                     </div>
                     <h2 className="text-[12vw] md:text-[7vw] font-black font-display leading-[0.9] text-white tracking-tighter">
                        WORK <br />
                        <span className="text-neutral-600">LOG</span>
                     </h2>
                     <p className="mt-8 text-neutral-400 max-w-full text-lg leading-relaxed">
                        A curated selection of full-stack projects focused on backend logic, data handling, and clean web interfaces.
                     </p>
                </div>

                {/* 2. Project Cards */}
                {PROJECTS.map((project, i) => (
                    <ProjectCard key={i} project={project} />
                ))}

                {/* 3. "See More" End Card */}
                <div className="relative w-[40vw] md:w-[20vw] h-[60vh] flex-shrink-0 flex items-center justify-center border-l border-white/10">
                    <a href="https://github.com/Rajatt09" target="_blank" className="group flex flex-col items-center gap-4 text-white">
                        <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                             <ArrowUpRight className="w-8 h-8" />
                        </div>
                        <span className="font-mono text-xs tracking-widest uppercase">More on GitHub</span>
                    </a>
                </div>

            </motion.div>
        </div>
        
        {/* Background Gradient */}
        {/* <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] pointer-events-none" /> */}
    </section>
  );
};
