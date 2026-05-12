"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Instagram } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Stories" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-flora-black/80 backdrop-blur-xl border-b border-flora-gold/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                <span className="font-display text-flora-black font-bold text-lg">F</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-display text-lg tracking-wider text-flora-cream">
                  FLORA
                </h1>
                <p className="text-[10px] tracking-[0.3em] text-flora-gold uppercase">
                  Beauty Care
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative font-elegant text-sm tracking-[0.15em] text-flora-cream/70 hover:text-flora-gold transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-flora-gold transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <a
                href="tel:+917826003056"
                className="hidden md:flex items-center gap-2 text-sm text-flora-gold hover:text-flora-gold-light transition-colors"
              >
                <Phone size={16} />
                <span className="font-elegant tracking-wider">+91 78260 03056</span>
              </a>
              <a
                href="https://www.instagram.com/flora_beauty_care05"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-flora-gold/30 text-flora-gold hover:bg-flora-gold/10 transition-all duration-300"
              >
                <Instagram size={18} />
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden w-10 h-10 flex items-center justify-center text-flora-cream"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-flora-black/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-display text-3xl text-flora-cream hover:text-flora-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-8 flex flex-col items-center gap-4"
              >
                <a
                  href="tel:+917826003056"
                  className="flex items-center gap-2 text-flora-gold"
                >
                  <Phone size={20} />
                  <span className="font-elegant">+91 78260 03056</span>
                </a>
                <a
                  href="https://www.instagram.com/flora_beauty_care05"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-flora-gold"
                >
                  <Instagram size={20} />
                  <span className="font-elegant">@flora_beauty_care05</span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
