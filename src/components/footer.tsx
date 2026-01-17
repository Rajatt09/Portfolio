"use client";
import React from "react";
import { Link } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 bg-[#0A0A0A] bg-[url('/noice-bg-sim.png')] border-t border-white/5 text-center px-6 relative">
        <div className="flex flex-col md:flex-row justify-between items-center container mx-auto text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Rajat Bhati. All rights reserved.</p>
            <p className="mt-2 hidden md:block md:mt-0">Designed & Built with Next.js, Tailwind & Framer Motion.</p>
        </div>
    </footer>
  );
};
