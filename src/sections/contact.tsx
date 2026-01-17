"use client";
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Copy, Check, Send, Instagram, Github, Linkedin, Twitter, Loader2, AlertTriangle, XCircle, CheckCircle2 } from "lucide-react";
import emailjs from "@emailjs/browser";

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error' | 'warning', message: string } | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  
  const showNotification = (type: 'success' | 'error' | 'warning', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("rajatbhati9559@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm({
          ...form,
          [e.target.name]: e.target.value
      });
  };

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      if (!form.name || !form.email || !form.message) {
          showNotification('warning', 'Please fill in all fields.');
          return;
      }

      setLoading(true);
      emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
          {
              from_name: form.name,
              from_email: form.email,
              message: `A message from ${form.name} (${form.email}): ${form.message}`,
          },
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""
      )
      .then(() => {
          setLoading(false);
          setSuccess(true);
          showNotification('success', 'Message sent successfully!');
          setForm({ name: "", email: "", message: "" });
          
          setTimeout(() => setSuccess(false), 3000); 
      }, (error) => {
          setLoading(false);
          console.error(error);
          showNotification('error', 'Something went wrong. Please check your config.');
      });
  };

  const socialLinks = [
    { name: "LinkedIn", url: "https://linkedin.com/in/rajatbhati", icon: Linkedin },
    { name: "Twitter", url: "https://x.com/RajatBhati_", icon: Twitter },
    { name: "GitHub", url: "https://github.com/Rajatt09", icon: Github },
    { name: "Insta", url: "https://www.instagram.com/rajat___.13?utm_source=qr&igsh=eXR4ZDRtN2Y0NnBi", icon: Instagram }
  ];

  return (
    <section id="contact" className="relative z-10 min-h-screen bg-[url('/noice-bg-sim.png')] text-white py-24 px-6 md:px-20 overflow-hidden flex flex-col justify-between">
      
      {/* Background Ambience */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="mb-10 md:mb-20">
        <motion.h2 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[8vw] md:text-[7vw] leading-[0.85] font-black font-display tracking-tighter uppercase mb-8 mix-blend-difference"
        >
            Let's <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-500 to-white">Connect !!</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        
        {/* Left: Contact Info */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-12">
            
            {/* Email Interaction */}
            <div className="group cursor-pointer" onClick={copyEmail}>
                <p className="text-sm font-mono text-neutral-500 mb-4 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"/> 
                    Drop a line
                </p>
                <div className="flex items-center gap-4 relative">
                    <h3 className="text-1xl md:text-2xl font-bold group-hover:text-amber-500 transition-colors">rajatbhati9559@gmail.com</h3>
                    <div className="relative">
                        <AnimatePresence mode='wait'>
                            {copied ? (
                                <motion.div 
                                    key="check"
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    className="p-2 bg-green-500 rounded-full text-black"
                                >
                                    <Check className="w-4 h-4" />
                                </motion.div>
                            ) : (
                                <motion.div 
                                    key="copy"
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    className="p-2 bg-white/10 rounded-full group-hover:bg-white group-hover:text-black transition-colors"
                                >
                                    <Copy className="w-4 h-4" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Redesigned Social Grid - Minimal */}
            <div>
                <p className="text-sm font-mono text-neutral-500 mb-8 uppercase tracking-widest">Socials</p>
                <div className="grid grid-cols-2 gap-x-8 gap-y-8">
                    {socialLinks.map((link, i) => (
                        <a 
                            key={i} 
                            href={link.url} 
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center gap-4 cursor-pointer"
                        >
                            <div className="p-3 rounded-full bg-white/5 group-hover:bg-white group-hover:text-black text-white transition-all duration-300">
                                <link.icon className="w-5 h-5" />
                            </div>
                            
                            <span className="text-lg font-bold text-neutral-400 group-hover:text-white transition-colors duration-300 uppercase tracking-widest">
                                {link.name}
                            </span>
                        </a>
                    ))}
                </div>
            </div>

            <div className="hidden lg:block">
                <p className="text-neutral-600 text-sm max-w-xs">
                    Good work starts with a conversation.
                </p>
            </div>
        </div>

        {/* Right: Minimal Form */}
        <div className="lg:col-span-8 relative">
            <form 
                ref={formRef} 
                className="space-y-12" 
                onSubmit={handleSubmit}
            >
                <div className="group relative">
                    <input 
                        type="text" 
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="What's your name?" 
                        className="w-full bg-transparent border-b border-white/20 py-6 text-2xl md:text-4xl placeholder:text-neutral-700 focus:outline-none focus:border-amber-500 transition-colors" 
                    />
                </div>
                
                <div className="group relative">
                    <input 
                        type="email" 
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Your email address" 
                        className="w-full bg-transparent border-b border-white/20 py-6 text-2xl md:text-4xl placeholder:text-neutral-700 focus:outline-none focus:border-amber-500 transition-colors" 
                    />
                </div>
                
                <div className="group relative">
                    <textarea 
                        name="message"
                        rows={1} 
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Write your message here" 
                        className="w-full bg-transparent border-b border-white/20 py-6 text-2xl md:text-4xl placeholder:text-neutral-700 focus:outline-none focus:border-amber-500 transition-colors resize-none" 
                    />
                </div>

                <div className="pt-8 flex justify-end">
                    <button 
                        type="submit"
                        disabled={loading}
                        className="group relative flex items-center gap-4 px-8 py-4 md:px-10 md:py-6 bg-white text-black rounded-full overflow-hidden hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <div className={`absolute inset-0 ${success ? "bg-green-500" : "bg-amber-500"} translate-y-full ${(!loading && !success) && "group-hover:translate-y-0"} transition-transform duration-300 ease-in-out`} />
                        
                        <span className="relative z-10 text-lg md:text-xl font-bold uppercase tracking-wider flex items-center gap-2">
                            {loading ? "Sending..." : success ? "Sent" : "Send Message"}
                        </span>
                        
                         {loading ? (
                            <Loader2 className="relative z-10 w-6 h-6 animate-spin" />
                        ) : success ? (
                            <Check className="relative z-10 w-6 h-6" />
                        ) : (
                            <Send className="relative z-10 w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        )}
                    </button>
                </div>

            </form>

            {/* Custom Notification Toast */}
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, x: "-50%" }}
                        animate={{ opacity: 1, y: 0, x: "-50%" }}
                        exit={{ opacity: 0, y: 50, x: "-50%" }}
                        className={`fixed bottom-20 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-full shadow-2xl backdrop-blur-md border border-white/10 ${
                            notification.type === 'success' ? 'bg-green-500/20 text-green-400' :
                            notification.type === 'error' ? 'bg-red-500/20 text-red-400' :
                            'bg-amber-500/20 text-amber-400'
                        }`}
                    >
                        {notification.type === 'success' && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                        {notification.type === 'error' && <XCircle className="w-5 h-5 shrink-0" />}
                        {notification.type === 'warning' && <AlertTriangle className="w-5 h-5 shrink-0" />}
                        <span className="font-medium text-sm md:text-base whitespace-nowrap">{notification.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

      </div>

    </section>
  );
};
