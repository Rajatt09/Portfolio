"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/smooth-scroll";
import { Menu, X } from "lucide-react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useSmoothScroll();

  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
    { name: "Resume", href: `${process.env.NEXT_PUBLIC_RESUME}`, download: true },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    if (lenis) {
        lenis.scrollTo(href);
    } else {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      setIsOpen(false);
      if (lenis) {
          lenis.scrollTo(0);
      } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
      }
  };

  return (
    <>
      {/* 1. Logo - Glass Circle (Mobile & Desktop) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed z-[110] top-6 left-6 md:top-8 md:left-12 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/10 shadow-lg hover:scale-110 transition-transform cursor-pointer"
      >
        <Link href="/" onClick={handleLogoClick} className="text-xl font-bold font-display tracking-tight text-white">
          R.
        </Link>
      </motion.div>

      {/* 2. Desktop Navigation - Floating Glass Pill */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:flex fixed top-8 left-1/2 -translate-x-1/2 z-50"
      >
        <div className="flex items-center gap-1 rounded-full p-2 bg-black/50 backdrop-blur-md border border-white/10 shadow-2xl">
           {links.map((link) => (
            link.download ? (
            <Link key={link.name} href={link.href} target="_blank" className="relative px-5 py-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors rounded-full group overflow-hidden" >
             <span className="relative z-10">{link.name}</span>
        <div className="absolute inset-0 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300" />
             </Link>
          )
            : (<Link
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative px-5 py-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors rounded-full group overflow-hidden"
            >
              <span className="relative z-10">{link.name}</span>
              {/* Subtle Hover Glow */}
              <div className="absolute inset-0 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300" />
            </Link>)
          ))}

        </div>
      </motion.nav>

      {/* 3. Mobile Toggle - Glass Circle & Stylish Art */}
      <button 
          onClick={() => setIsOpen(!isOpen)}
          className="fixed top-6 right-6 z-[110] w-12 h-12 md:hidden rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex flex-col justify-center items-center gap-1.5 shadow-lg group"
      >
         {/* Top Line - Short & Offset Left */}
         <motion.span 
            animate={isOpen ? { rotate: 45, y: 7, width: 24 } : { rotate: 0, y: 0, width: 16, x: -4 }} 
            className="h-0.5 bg-white origin-center transition-all duration-300 ease-out rounded-full" 
         />
         {/* Middle Line - Full */}
         <motion.span 
            animate={isOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }} 
            className="w-6 h-0.5 bg-white transition-all duration-300 ease-out rounded-full" 
         />
         {/* Bottom Line - Short & Offset Right */}
         <motion.span 
            animate={isOpen ? { rotate: -45, y: -7, width: 24 } : { rotate: 0, y: 0, width: 16, x: 4 }} 
            className="h-0.5 bg-white origin-center transition-all duration-300 ease-out rounded-full" 
         />
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
            <motion.div
                initial={{ opacity: 0, clipPath: "circle(0% at 95% 5%)" }}
                animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
                exit={{ opacity: 0, clipPath: "circle(0% at 95% 5%)" }}
                transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }} 
                className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center md:hidden"
            >
                <div className="flex flex-col gap-8 text-center">
                    {links.map((link, i) => (
  <motion.div
    key={link.name}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 20 }}
    transition={{ delay: 0.1 + i * 0.1 }}
  >
    {link.download ? (
      <Link
        href={link.href}
        target="_blank"
        className="text-4xl font-display font-bold text-neutral-400 hover:text-white transition-colors tracking-tight"
        onClick={() => setIsOpen(false)}
      >
        {link.name}
      </Link>
    ) : (
      <Link
        href={link.href}
        onClick={(e) => handleNavClick(e, link.href)}
        className="text-4xl font-display font-bold text-neutral-400 hover:text-white transition-colors tracking-tight"
      >
        {link.name}
      </Link>
    )}
  </motion.div>
))}

                </div>
                
                {/* Decorative Bottom */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute bottom-10 left-0 right-0 text-center"
                >
                     <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Designed & Developed by Rajat Bhati</p>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
