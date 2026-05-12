"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Sparkles,
  Crown,
  Scissors,
  Palette,
  Heart,
  Flower2,
  Gem,
  Droplets,
} from "lucide-react";

const services = [
  {
    icon: Crown,
    title: "Bridal Makeup",
    description:
      "Transform into a radiant bride with our signature bridal packages. Includes HD makeup, hairstyling, draping, and pre-bridal skincare.",
    price: "Starting ₹15,000",
    features: ["HD/ Airbrush Makeup", "Hairstyling & Draping", "Pre-Bridal Glow", "Touch-up Kit"],
    color: "#C9A96E",
  },
  {
    icon: Palette,
    title: "Party Makeup",
    description:
      "Glamorous looks for every occasion. From cocktail parties to festive celebrations, we create stunning transformations.",
    price: "Starting ₹3,500",
    features: ["Custom Look Design", "Long-lasting Products", "Lash Application", "Setting Spray"],
    color: "#E8D5A3",
  },
  {
    icon: Scissors,
    title: "Hair Styling",
    description:
      "Expert cuts, colors, and treatments using premium products. From classic styles to trendy transformations.",
    price: "Starting ₹800",
    features: ["Precision Cuts", "Global Coloring", "Keratin Treatment", "Hair Spa"],
    color: "#F5E6E0",
  },
  {
    icon: Heart,
    title: "Skincare",
    description:
      "Rejuvenating facials and treatments for glowing, healthy skin. Customized for your unique skin type and concerns.",
    price: "Starting ₹1,500",
    features: ["Deep Cleansing", "Anti-Aging", "Hydration Boost", "Acne Care"],
    color: "#E8C4C4",
  },
  {
    icon: Droplets,
    title: "Spa & Wellness",
    description:
      "Indulge in luxurious spa treatments designed to relax, rejuvenate, and restore your natural glow from within.",
    price: "Starting ₹2,000",
    features: ["Full Body Massage", "Aromatherapy", "Body Polish", "Steam & Sauna"],
    color: "#C9A96E",
  },
  {
    icon: Gem,
    title: "Nail Art",
    description:
      "Exquisite nail art and extensions. From minimalist elegance to intricate designs, your nails become a canvas.",
    price: "Starting ₹500",
    features: ["Gel Extensions", "Nail Art Design", "Manicure/Pedicure", "Nail Care"],
    color: "#E8D5A3",
  },
  {
    icon: Flower2,
    title: "Mehndi Design",
    description:
      "Beautiful henna designs for all occasions. Traditional, Arabic, and contemporary styles by skilled artists.",
    price: "Starting ₹300",
    features: ["Bridal Mehndi", "Arabic Style", "Contemporary", "Glitter Mehndi"],
    color: "#F5E6E0",
  },
  {
    icon: Sparkles,
    title: "Threading & Waxing",
    description:
      "Gentle, precise hair removal services using premium products for smooth, irritation-free results.",
    price: "Starting ₹100",
    features: ["Eyebrow Threading", "Full Body Wax", "Face Threading", "Rica Wax"],
    color: "#E8C4C4",
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, rotateX: 15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1000"
    >
      <motion.div
        onClick={() => setIsExpanded(!isExpanded)}
        className={`glass-card gold-border-glow rounded-2xl p-8 cursor-pointer transition-all duration-500 ${
          isExpanded ? "bg-flora-gold/5 border-flora-gold/30" : ""
        }`}
        whileHover={{ scale: 1.02, rotateY: 2 }}
        transition={{ duration: 0.3 }}
      >
        {/* Icon */}
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300"
          style={{
            background: `linear-gradient(135deg, ${service.color}20, ${service.color}10)`,
            boxShadow: `0 0 30px ${service.color}20`,
          }}
        >
          <service.icon size={32} style={{ color: service.color }} />
        </div>

        {/* Title & Price */}
        <h3 className="font-display text-2xl text-flora-cream mb-2">{service.title}</h3>
        <p className="text-flora-gold font-elegant text-sm tracking-wider mb-4">{service.price}</p>

        {/* Description */}
        <p className="text-flora-cream/50 font-elegant leading-relaxed mb-4">
          {service.description}
        </p>

        {/* Expandable Features */}
        <motion.div
          initial={false}
          animate={{
            height: isExpanded ? "auto" : 0,
            opacity: isExpanded ? 1 : 0,
          }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="pt-4 border-t border-flora-gold/10">
            <p className="text-xs tracking-[0.2em] text-flora-gold/60 uppercase mb-3">Includes</p>
            <div className="grid grid-cols-2 gap-2">
              {service.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-sm text-flora-cream/60"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-flora-gold/60" />
                  <span className="font-elegant">{feature}</span>
                </div>
              ))}
            </div>
            <a
              href="#contact"
              className="mt-6 inline-block btn-luxury text-flora-black text-xs py-3 px-6 rounded-sm"
            >
              <span className="relative z-10">Book This Service</span>
            </a>
          </div>
        </motion.div>

        {/* Expand Indicator */}
        <div className="mt-4 flex items-center justify-center">
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-flora-gold/40"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-flora-black" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-flora-gold/20 to-transparent" />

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
            What We Offer
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-flora-cream mb-6">
            Our <span className="text-gradient-gold">Services</span>
          </h2>
          <p className="max-w-2xl mx-auto text-flora-cream/50 font-elegant text-lg">
            Discover our comprehensive range of luxury beauty treatments designed 
            to enhance your natural beauty and elevate your confidence.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
