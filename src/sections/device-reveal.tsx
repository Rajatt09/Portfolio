"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const DeviceReveal = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Device rotates from 45deg to 0deg as it scrolls in
    const rotateX = useTransform(scrollYProgress, [0, 0.5], [45, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.3], [0.5, 1]);

    return (
        <section ref={containerRef} className="relative z-10 py-32 bg-background flex flex-col items-center justify-center perspective-[2000px]">
            <motion.div style={{ opacity }} className="text-center mb-16">
                 <h2 className="text-sm font-medium tracking-widest text-accent uppercase mb-4">Engineering</h2>
                 <h3 className="text-4xl md:text-5xl font-display font-bold">Built for Performance</h3>
            </motion.div>

            <motion.div 
                style={{ rotateX, scale, opacity }}
                className="relative w-[90vw] md:w-[70vw] aspect-video bg-neutral-900 rounded-xl border border-white/10 shadow-2xl overflow-hidden"
            >
                {/* Simulated Browser Bar */}
                <div className="absolute top-0 left-0 right-0 h-8 bg-neutral-800 flex items-center px-4 gap-2 border-b border-white/5 z-10">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                
                {/* Screen Content - could be an image or code */}
                <div className="absolute inset-0 pt-8 bg-black/50 p-8 font-mono text-sm text-green-400 overflow-hidden">
                    <div className="opacity-50">
                        &gt; npm run build<br/>
                        &gt; Optimizing production build...<br/>
                        &gt; Verified 100% Core Web Vitals<br/>
                        &gt; Deploying to edge...<br/>
                        &gt; Success.<br/>
                    </div>
                </div>
                
                {/* Reflection/Sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
            </motion.div>
        </section>
    );
};
