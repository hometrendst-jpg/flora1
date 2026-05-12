"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Bride",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "FLORA made my wedding day absolutely magical. The bridal makeup was flawless and lasted the entire day. I felt like a princess!",
    date: "March 2026",
  },
  {
    id: 2,
    name: "Ananya Patel",
    role: "Regular Client",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "The best beauty parlour I've ever visited. The ambiance is so luxurious and the staff is incredibly professional. My go-to place for all beauty needs.",
    date: "February 2026",
  },
  {
    id: 3,
    name: "Riya Gupta",
    role: "Party Client",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "Got my party makeup done here and received so many compliments! The artist understood exactly what I wanted. Highly recommend!",
    date: "January 2026",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    role: "Bride",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "From pre-bridal skincare to the final makeup, everything was perfect. The team went above and beyond to make me feel special.",
    date: "December 2025",
  },
  {
    id: 5,
    name: "Meera Iyer",
    role: "Regular Client",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "The hair spa treatment here is heavenly. My hair has never looked better. The products they use are top-notch and the service is impeccable.",
    date: "November 2025",
  },
  {
    id: 6,
    name: "Kavya Nair",
    role: "Party Client",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "Booked a full makeover for my sister's wedding. The nail art was stunning and the makeup was picture-perfect. Thank you FLORA team!",
    date: "October 2025",
  },
];

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card glass-card-hover gold-border-glow rounded-2xl p-8 relative group"
    >
      {/* Quote Icon */}
      <div className="absolute top-6 right-6 text-flora-gold/10 group-hover:text-flora-gold/20 transition-colors">
        <Quote size={48} />
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-6">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={16} className="text-flora-gold fill-flora-gold" />
        ))}
      </div>

      {/* Text */}
      <p className="text-flora-cream/70 font-elegant text-lg leading-relaxed mb-8 relative z-10">
        "{testimonial.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-flora-gold/30">
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h4 className="font-display text-flora-cream">{testimonial.name}</h4>
          <p className="text-sm text-flora-gold/60 font-elegant">{testimonial.role}</p>
        </div>
        <span className="ml-auto text-xs text-flora-cream/30 font-elegant">{testimonial.date}</span>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-flora-black" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-flora-gold/20 to-transparent" />

      {/* Decorative */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-flora-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-flora-gold/3 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-elegant tracking-[0.3em] text-flora-gold uppercase mb-4">
            Client Love
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-flora-cream mb-6">
            Client <span className="text-gradient-gold">Stories</span>
          </h2>
          <p className="max-w-2xl mx-auto text-flora-cream/50 font-elegant text-lg">
            Hear from our beautiful clients about their transformative experiences at FLORA.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
