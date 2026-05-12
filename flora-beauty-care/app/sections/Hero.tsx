"use client";

import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";

const Scene3D = dynamic(() => import("../components/Scene3D"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-16 h-16 border-2 border-flora-gold/30 border-t-flora-gold rounded-full animate-spin" />
    </div>
  ),
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Background */}
      <Scene3D />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-flora-black/30 via-transparent to-flora-black z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-flora-black/50 via-transparent to-flora-black/50 z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
        >
          <Sparkles size={16} className="text-flora-gold" />
          <span className="text-sm font-elegant tracking-[0.2em] text-flora-gold uppercase">
            Luxury Beauty Experience
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-flora-cream mb-6 leading-none"
        >
          <span className="block">FLORA</span>
          <span className="block text-gradient-gold mt-2">BEAUTY CARE</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-elegant text-lg sm:text-xl md:text-2xl text-flora-cream/60 tracking-wider mb-4"
        >
          Where Elegance Meets Transformation
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-sm sm:text-base text-flora-gold/70 tracking-[0.3em] uppercase mb-12"
        >
          Premium Bridal Makeup & Beauty Services
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <a
            href="#contact"
            className="btn-luxury text-flora-black font-semibold rounded-sm"
          >
            <span className="relative z-10">Book Appointment</span>
          </a>
          <a
            href="#services"
            className="btn-outline-luxury rounded-sm"
          >
            Explore Services
          </a>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 text-flora-cream/40 text-sm"
        >
          <span className="font-elegant tracking-wider">+91 78260 03056</span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-flora-gold/40" />
          <span className="font-elegant tracking-wider">@flora_beauty_care05</span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] text-flora-cream/40 uppercase">
            Scroll
          </span>
          <ChevronDown size={20} className="text-flora-gold/60" />
        </motion.div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-flora-gold/10 rounded-full animate-pulse" />
      <div className="absolute bottom-20 right-10 w-48 h-48 border border-flora-gold/5 rounded-full" />
      <div className="absolute top-1/3 right-20 w-2 h-2 bg-flora-gold/30 rounded-full animate-float" />
      <div className="absolute bottom-1/3 left-20 w-3 h-3 bg-flora-gold/20 rounded-full animate-float" style={{ animationDelay: "1s" }} />
    </section>
  );
}
