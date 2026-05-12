"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Sparkles } from "lucide-react";

const transformations = [
  {
    id: 1,
    title: "Bridal Transformation",
    before: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=400&fit=crop",
    after: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&h=400&fit=crop",
    description: "Complete bridal makeover with HD makeup and hairstyling",
  },
  {
    id: 2,
    title: "Party Glam",
    before: "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=600&h=400&fit=crop",
    after: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop",
    description: "Evening party look with smokey eyes and bold lips",
  },
  {
    id: 3,
    title: "Hair Color Magic",
    before: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=400&fit=crop",
    after: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop",
    description: "Global hair coloring with balayage technique",
  },
];

function BeforeAfterSlider({ item, index }: { item: typeof transformations[0]; index: number }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.2 }}
      className="glass-card rounded-2xl overflow-hidden"
    >
      {/* Image Container */}
      <div
        ref={containerRef}
        className="relative aspect-[3/2] cursor-ew-resize select-none overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
      >
        {/* After Image (Background) */}
        <img
          src={item.after}
          alt="After"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={item.before}
            alt="Before"
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute top-4 left-4 px-3 py-1 bg-flora-black/70 backdrop-blur-sm rounded-full">
            <span className="text-xs font-elegant tracking-wider text-flora-cream uppercase">Before</span>
          </div>
        </div>

        {/* After Label */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-flora-gold/80 backdrop-blur-sm rounded-full">
          <span className="text-xs font-elegant tracking-wider text-flora-black uppercase">After</span>
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-flora-gold cursor-ew-resize z-10"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-flora-gold flex items-center justify-center shadow-lg shadow-flora-gold/30">
            <div className="flex gap-0.5">
              <div className="w-0.5 h-4 bg-flora-black/50" />
              <div className="w-0.5 h-4 bg-flora-black/50" />
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={16} className="text-flora-gold" />
          <h3 className="font-display text-xl text-flora-cream">{item.title}</h3>
        </div>
        <p className="text-flora-cream/50 font-elegant">{item.description}</p>
      </div>
    </motion.div>
  );
}

export default function BeforeAfter() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 overflow-hidden">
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
            Transformations
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-flora-cream mb-6">
            Before & <span className="text-gradient-gold">After</span>
          </h2>
          <p className="max-w-2xl mx-auto text-flora-cream/50 font-elegant text-lg">
            Drag the slider to see the incredible transformations we create.
          </p>
        </motion.div>

        {/* Transformations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {transformations.map((item, index) => (
            <BeforeAfterSlider key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
