"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Heart, Users, Gem } from "lucide-react";

const stats = [
  { icon: Users, value: "2,500+", label: "Happy Clients" },
  { icon: Award, value: "8+", label: "Years Experience" },
  { icon: Heart, value: "100%", label: "Satisfaction" },
  { icon: Gem, value: "50+", label: "Services" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-flora-black via-flora-black-soft to-flora-black" />

      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-flora-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-flora-gold/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block text-sm font-elegant tracking-[0.3em] text-flora-gold uppercase mb-4">
                Our Story
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-flora-cream mb-8 leading-tight">
                Crafting Beauty
                <span className="block text-gradient-gold">Since 2018</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-flora-cream/60 font-elegant text-lg leading-relaxed"
            >
              <p>
                At FLORA BEAUTY CARE, we believe that true beauty is an art form. 
                Our sanctuary of elegance combines traditional techniques with modern 
                innovation to create transformative experiences that leave you feeling 
                radiant and confident.
              </p>
              <p>
                Founded with a passion for excellence, our team of certified beauty 
                experts specializes in bridal makeup, skincare treatments, and luxury 
                hair services. Every client receives personalized attention in our 
                serene, upscale environment.
              </p>
              <p>
                We use only premium, cruelty-free products and stay ahead of global 
                beauty trends to ensure you receive world-class service that exceeds 
                expectations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10"
            >
              <a
                href="#contact"
                className="btn-outline-luxury inline-block rounded-sm"
              >
                Book Your Experience
              </a>
            </motion.div>
          </div>

          {/* Right - Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                className="glass-card glass-card-hover gold-border-glow rounded-2xl p-8 text-center group"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-flora-gold/10 flex items-center justify-center group-hover:bg-flora-gold/20 transition-colors duration-300">
                  <stat.icon size={28} className="text-flora-gold" />
                </div>
                <div className="font-display text-3xl sm:text-4xl text-gradient-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-elegant tracking-wider text-flora-cream/50 uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
