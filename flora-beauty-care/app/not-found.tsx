"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-flora-black px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <div className="font-display text-[150px] leading-none text-gradient-gold mb-4">404</div>
        <h1 className="font-display text-3xl text-flora-cream mb-4">Page Not Found</h1>
        <p className="text-flora-cream/50 font-elegant mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist. Let us help you find your way back to beauty.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 btn-outline-luxury rounded-lg"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
