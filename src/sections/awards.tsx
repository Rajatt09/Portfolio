"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { FaTrophy, FaGithub } from "react-icons/fa";
import { SiCodeforces, SiLeetcode } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";

const AWARDS = [
  {
    id: 1,
    title: "Hack Data Hackathon-2025",
    rank: "2nd PLACE",
    sub: "OUT OF 200+ TEAMS",
    description: "Developed a revolutionary healthcare diagnostic app powered by fine-tuned Large Language Models.",
    stack: "GenAI • Python • Expo",
    color: "#F59E0B", // Amber/Gold
    glow: "rgba(245, 158, 11, 0.4)"
  },
  {
    id: 2,
    title: "Hack-in Winter",
    rank: "3rd PLACE",
    sub: "INNOVATION AWARD",
    description: "Engineered a voice-controlled browser extension improving web accessibility for motor-impaired users.",
    stack: "Python • Speech API • Chrome Extension",
    color: "#E5E7EB", // Silver/White
    glow: "rgba(229, 231, 235, 0.4)"
  },
  {
    id: 3,
    title: "Problem Solving",
    rank: "700+",
    sub: "PROBLEMS SOLVED",
    description: "Mastered Data Structures & Algorithms with consistent performance across top competitive platforms.",
    stack: "CodeForces • LeetCode",
    color: "#3B82F6", // Blue
    glow: "rgba(59, 130, 246, 0.4)"
  }
];

const AwardCard = ({ item, index }: { item: typeof AWARDS[0], index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="group relative w-full md:h-[280px] bg-neutral-900/50 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:bg-neutral-900/80 transition-all duration-500"
        >
            {/* Hover Gradient Effect */}
            <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,var(--glow),transparent_60%)]"
                style={{ "--glow": item.glow } as React.CSSProperties}
            />

            <div className="relative z-10 p-8 h-full flex flex-col md:flex-row gap-8 items-start md:items-center">
                
                {/* Visual Rank/Icon Section */}
                <div className="flex-shrink-0 relative">
                     <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                         {item.id === 3 ? (
                             <div className="flex gap-1 text-white/50 group-hover:text-white transition-colors">
                                 <SiLeetcode className="w-8 h-8" />
                             </div>
                         ) : (
                             <FaTrophy className="w-10 h-10 text-white/50 group-hover:text-[var(--text-color)] transition-colors duration-500" style={{ "--text-color": item.color } as React.CSSProperties} />
                         )}
                     </div>
                     <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-black border border-white/20 rounded-full text-[10px] font-mono font-bold whitespace-nowrap text-white uppercase tracking-widest">
                         {item.rank}
                     </div>
                </div>

                {/* Content */}
                <div className="flex-grow space-y-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-3xl md:text-4xl font-display font-bold text-white group-hover:text-[var(--text-color)] transition-colors duration-300" style={{ "--text-color": item.color } as React.CSSProperties}>
                                {item.title}
                            </h3>
                            <p className="text-xs font-mono text-neutral-500 tracking-[0.2em] uppercase mt-2 group-hover:text-white/60 transition-colors">
                                {item.sub}
                            </p>
                        </div>
                        <ArrowUpRight className="text-neutral-600 group-hover:text-white transition-colors w-8 h-8 group-hover:-translate-y-1 group-hover:translate-x-1 duration-300" />
                    </div>
                    
                    <p className="text-neutral-400 leading-relaxed max-w-2xl group-hover:text-neutral-300 transition-colors">
                        {item.description}
                    </p>
                    
                    <div className="pt-2">
                        <span className="px-4 py-2 rounded-full bg-white/5 text-xs font-mono text-neutral-400 border border-white/5 group-hover:border-[var(--text-color)] group-hover:text-[var(--text-color)] transition-all duration-300" style={{ "--text-color": item.color } as React.CSSProperties}>
                            {item.stack}
                        </span>
                    </div>
                </div>

            </div>
        </motion.div>
    )
}

export const Awards = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative z-10 py-20 bg-[#050505] overflow-hidden">
        
        {/* Cinematic Background Lines */}
        <div className="absolute inset-0 z-0">
             <div className="absolute w-full h-full bg-[linear-gradient(to_right,#222_1px,transparent_1px),linear-gradient(to_bottom,#222_1px,transparent_1px)] bg-[size:6rem_6rem] opacity-20 mask-image:linear-gradient(to_bottom,transparent,black,transparent)" />
        </div>

        {/* Ambient Spotlight */}
        <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-amber-500/10 blur-[150px] rounded-full pointer-events-none" />

        {/* KINETIC BACKGROUND STRIPS - MULTIPLE LAYERS */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex flex-col justify-center">
            
            {[
                { text: "HONORS • AWARDS • VICTORY • GLORY •", rot: -5, y: "-45vh", opacity: 0.6, duration: 20 },
                { text: "HALL OF FAME • TOP RATED • CHAMPION •", rot: 5, y: "-1vh", opacity: 0.5, duration: 25 },
                { text: "WINNER • ACHIEVEMENTS • BEST IN CLASS •", rot: -6, y: "50vh", opacity: 0.6, duration: 22 },
            ].map((strip, i) => (
                <div 
                    key={i}
                    className="absolute w-[150%] left-[-25%] py-4 overflow-hidden flex blur-[2px]"
                    style={{ 
                        transform: `rotate(${strip.rot}deg) translateY(${strip.y})`,
                        opacity: strip.opacity,
                        backgroundColor: i % 2 === 0 ? 'rgba(245, 158, 11, 0.05)' : 'rgba(255, 255, 255, 0.05)'
                    }}
                >
                    <motion.div 
                        className="flex whitespace-nowrap gap-8"
                        animate={{ x: i % 2 === 0 ? "-50%" : ["-50%", "0%"] }}
                        transition={{ ease: "linear", duration: strip.duration, repeat: Infinity }}
                    >
                        {[...Array(8)].map((_, j) => (
                             <span key={j} className={`text-[8vw] font-black font-display tracking-tighter uppercase italic ${i % 2 === 0 ? "text-amber-500/20" : "text-white/20"}`}>
                                {strip.text}
                             </span>
                        ))}
                    </motion.div>
                </div>
            ))}
        </div>

        <div className="container mx-auto px-6 relative z-10">
            <motion.div 
                style={{ opacity, y }} // Parallax on the whole content block
                className="max-w-5xl mx-auto"
            >
                {/* Header */}
                <div className="mb-20 text-center md:text-left">
                     <h2 className="text-sm font-mono font-bold text-amber-500 tracking-[0.3em] uppercase mb-4">
                        Hall of Fame
                     </h2>
                     <h3 className="text-3xl md:text-7xl font-display font-black text-white tracking-tighter">
                        Achievements & <span className="text-neutral-700">AWARDS</span>
                     </h3>
                </div>

                {/* Awards List */}
                <div className="flex flex-col gap-6">
                    {AWARDS.map((award, i) => (
                        <AwardCard key={i} item={award} index={i} />
                    ))}
                </div>

            </motion.div>
        </div>
    </section>
  );
};
