"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  FaReact, FaJs, FaPython, FaNodeJs, FaDocker, FaGitAlt, FaGithub, FaAndroid, FaUnity, 
  FaBootstrap, FaMobileAlt 
} from "react-icons/fa";
import { 
  SiTypescript, SiMaterialdesign, SiStyledcomponents, SiExpress, SiDjango, SiCplusplus, 
  SiC, SiSocketdotio, SiWebrtc, SiPostgresql, SiMongodb, SiRedis, SiSupabase, 
  SiGithubactions, SiGooglesheets, SiExpo, SiOllama, SiNextdotjs, SiTailwindcss
} from "react-icons/si";

// --- SKILL DATA CATEGORIZED ---
const SKILLS = {
  frontend: [
    { name: "React", icon: FaReact, color: "#61DAFB" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
    { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
    { name: "Tailwind", icon: SiTailwindcss, color: "#38B2AC" },
    { name: "Material UI", icon: SiMaterialdesign, color: "#007FFF" },
    { name: "Bootstrap", icon: FaBootstrap, color: "#7952B3" },
    { name: "Styled Components", icon: SiStyledcomponents, color: "#DB7093" },
  ],
  backend: [
    { name: "Node.js", icon: FaNodeJs, color: "#339933" },
    { name: "Express", icon: SiExpress, color: "#FFFFFF" },
    { name: "Python", icon: FaPython, color: "#3776AB" },
    { name: "Django", icon: SiDjango, color: "#092E20" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "Redis", icon: SiRedis, color: "#DC382D" },
    { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
    { name: "SQL", icon: SiPostgresql, color: "#4479A1" },
  ],
  apps: [
    { name: "React Native", icon: FaReact, color: "#61DAFB" },
    { name: "Expo", icon: SiExpo, color: "#FFFFFF" },
    { name: "Android Studio", icon: FaAndroid, color: "#3DDC84" },
    { name: "Unity", icon: FaUnity, color: "#FFFFFF" },
  ],
  core: [
    { name: "C++", icon: SiCplusplus, color: "#00599C" },
    { name: "C", icon: SiC, color: "#A8B9CC" },
    { name: "Git", icon: FaGitAlt, color: "#F05032" },
    { name: "GitHub", icon: FaGithub, color: "#FFFFFF" },
    { name: "Docker", icon: FaDocker, color: "#2496ED" },
    { name: "Actions", icon: SiGithubactions, color: "#2088FF" },
  ],
  advanced: [
    { name: "Socket.io", icon: SiSocketdotio, color: "#FFFFFF" },
    { name: "WebRTC", icon: SiWebrtc, color: "#333333" },
    { name: "Ollama", icon: SiOllama, color: "#FFFFFF" },
    { name: "Google Scripts", icon: SiGooglesheets, color: "#0F9D58" },
  ]
};

const BentoBox = ({ 
  title, 
  skills, 
  className, 
  delay 
}: { 
  title: string, 
  skills: any[], 
  className?: string, 
  delay: number 
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay }}
    className={`
      bg-[#111]/90 backdrop-blur-xl border border-white/10 p-6 rounded-3xl 
      hover:border-white/20 transition-colors group relative overflow-hidden flex flex-col h-full
      ${className}
    `}
  >
    {/* Grid Background Effect */}
    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
    
    <div className="relative z-10 mb-4 flex items-center gap-3">
        <div className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
        <h3 className="font-mono text-xs tracking-[0.2em] font-bold text-neutral-400 uppercase">{title}</h3>
    </div>

    {/* Flex Wrap for Dense Packing */}
    <div className="relative z-10 flex flex-wrap gap-2 content-start">
        {skills.map((skill, i) => (
            <div 
                key={i} 
                className="
                  flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5 
                  hover:bg-white/10 transition-all cursor-pointer group/item flex-grow-0 w-fit
                "
            >
                <skill.icon 
                    className="w-4 h-4 transition-colors duration-300 group-hover/item:text-[var(--hover-color)]" 
                    style={{ "--hover-color": skill.color, color: "#888" } as React.CSSProperties} 
                />
                <span className="text-[10px] md:text-xs font-bold text-neutral-300 group-hover/item:text-white transition-colors uppercase tracking-wider whitespace-nowrap">
                    {skill.name}
                </span>
            </div>
        ))}
    </div>
  </motion.div>
);

export const Skills = () => {
  return (
    <section id="skills" className="relative z-10 h-auto w-full bg-[url('/noice-bg.png')] pt-24 pb-10 overflow-hidden flex flex-col">
       
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
            
            {/* Section Header */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="mb-12 md:mb-16 md:ml-5"
            >
                <h2 className="text-[10vw] md:ml-20 md:text-[4vw] font-black font-display leading-[0.85] text-white tracking-tighter mb-6">
                    Tech &nbsp;
                    <span className="text-neutral-600">ARSENAL</span>
                </h2>
                <div className="flex md:ml-20 items-center gap-4 text-neutral-400 font-mono text-sm tracking-widest uppercase">
                    <div className="h-px w-12 bg-amber-600" />
                    Tech stack i've worked with...
                </div>
            </motion.div>

            {/* BENTO GRID LAYOUT */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full max-w-7xl mx-auto">
                
                {/* Row 1: Frontend (4) | Backend (4) | Realtime (4) */}
                <BentoBox 
                    title="Frontend Ecosystem" 
                    skills={SKILLS.frontend} 
                    className="md:col-span-4"
                    delay={0.1}
                />

                <BentoBox 
                    title="Backend & Data" 
                    skills={SKILLS.backend} 
                    className="md:col-span-4"
                    delay={0.2}
                />

                <BentoBox 
                    title="Core Systems" 
                    skills={SKILLS.core} 
                    className="md:col-span-4"
                    delay={0.3}
                />
                 <BentoBox 
                    title="Realtime & AI" 
                    skills={SKILLS.advanced} 
                    className="md:col-span-6" 
                    delay={0.4}
                />

                <BentoBox 
                    title="App Engineering" 
                    skills={SKILLS.apps} 
                    className="md:col-span-6"
                    delay={0.5}
                />

            </div>

        </div>
    </section>
  );
};
