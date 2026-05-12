"use client";

import { motion } from "framer-motion";
import { Phone, Instagram, MapPin, Heart, ArrowUp } from "lucide-react";
import Link from "next/link";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const services = [
  "Bridal Makeup",
  "Party Makeup",
  "Hair Styling",
  "Skincare",
  "Spa & Wellness",
  "Nail Art",
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-flora-black-soft border-t border-flora-gold/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center">
                <span className="font-display text-flora-black font-bold text-xl">F</span>
              </div>
              <div>
                <h3 className="font-display text-xl text-flora-cream">FLORA</h3>
                <p className="text-[10px] tracking-[0.3em] text-flora-gold uppercase">
                  Beauty Care
                </p>
              </div>
            </div>
            <p className="text-flora-cream/50 font-elegant leading-relaxed mb-6">
              Where elegance meets transformation. Premium beauty services for 
              the modern woman.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/flora_beauty_care05"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-flora-gold hover:bg-flora-gold/20 transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="tel:+917826003056"
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-flora-gold hover:bg-flora-gold/20 transition-all duration-300"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-flora-cream mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-flora-cream/50 font-elegant hover:text-flora-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg text-flora-cream mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-flora-cream/50 font-elegant">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg text-flora-cream mb-6">Contact</h4>
            <div className="space-y-4">
              <a
                href="tel:+917826003056"
                className="flex items-center gap-3 text-flora-cream/50 hover:text-flora-gold transition-colors"
              >
                <Phone size={18} className="text-flora-gold/60" />
                <span className="font-elegant">+91 78260 03056</span>
              </a>
              <a
                href="https://www.instagram.com/flora_beauty_care05"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-flora-cream/50 hover:text-flora-gold transition-colors"
              >
                <Instagram size={18} className="text-flora-gold/60" />
                <span className="font-elegant">@flora_beauty_care05</span>
              </a>
              <div className="flex items-start gap-3 text-flora-cream/50">
                <MapPin size={18} className="text-flora-gold/60 flex-shrink-0 mt-1" />
                <span className="font-elegant">Visit us for luxury beauty services</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-flora-gold/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-flora-cream/30 font-elegant flex items-center gap-1">
            Made with <Heart size={14} className="text-flora-gold" /> by FLORA Beauty Care
          </p>
          <p className="text-sm text-flora-cream/30 font-elegant">
            © 2026 FLORA Beauty Care. All rights reserved.
          </p>
        </div>
      </div>

      {/* Scroll to Top */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-flora-gold text-flora-black flex items-center justify-center shadow-lg shadow-flora-gold/20 hover:shadow-flora-gold/40 transition-shadow z-40"
      >
        <ArrowUp size={20} />
      </motion.button>
    </footer>
  );
}
