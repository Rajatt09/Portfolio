"use client";
import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Rocket } from "lucide-react";

export const RocketGuide = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Calculate rotation based on velocity or position (simplification: rotate as we go down)
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  
  // Rocket position interpolation
  // It starts at top-left/center and moves towards center-bottom
  // We can make it "orbit" the screen edges or stay central.
  // Let's make it follow a vertical path on the right side for clear visibility
  const y = useTransform(scrollYProgress, [0, 1], ["5vh", "90vh"]);
  
  return (
    <>
      {/* Progress Bar at top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-white origin-left z-50"
        style={{ scaleX }}
      />
      
      {/* The Rocket Ship */}
      <motion.div
        className="fixed right-4 md:right-12 z-50 pointer-events-none"
        style={{ top: y, rotate }}
      >
        <div className="relative">
             <div className="absolute -inset-4 bg-accent/20 blur-xl rounded-full" />
             <Rocket className="w-8 h-8 md:w-12 md:h-12 text-white fill-white shadow-2xl drop-shadow-lg" />
             
             {/* Engine trail */}
             <div className="absolute top-full left-1/2 -translate-x-1/2 w-1 h-12 bg-gradient-to-b from-orange-500 to-transparent opacity-80 blur-[2px]" />
        </div>
      </motion.div>
    </>
  );
};
