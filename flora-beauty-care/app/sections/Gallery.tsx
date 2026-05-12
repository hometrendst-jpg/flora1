"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    title: "Bridal Glamour",
    category: "Bridal",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&h=800&fit=crop",
    description: "Elegant bridal transformation with traditional elements",
  },
  {
    id: 2,
    title: "Evening Elegance",
    category: "Party",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=800&fit=crop",
    description: "Sophisticated evening look for special occasions",
  },
  {
    id: 3,
    title: "Hair Artistry",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=800&fit=crop",
    description: "Creative hairstyling and coloring expertise",
  },
  {
    id: 4,
    title: "Skin Rejuvenation",
    category: "Skincare",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=800&fit=crop",
    description: "Premium facial and skincare treatments",
  },
  {
    id: 5,
    title: "Traditional Bridal",
    category: "Bridal",
    image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=600&h=800&fit=crop",
    description: "Classic bridal makeup with cultural touches",
  },
  {
    id: 6,
    title: "Nail Masterpiece",
    category: "Nails",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=800&fit=crop",
    description: "Intricate nail art and extension designs",
  },
];

const categories = ["All", "Bridal", "Party", "Hair", "Skincare", "Nails"];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-flora-black via-flora-black-soft to-flora-black" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-flora-gold/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-elegant tracking-[0.3em] text-flora-gold uppercase mb-4">
            Portfolio
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-flora-cream mb-6">
            Our <span className="text-gradient-gold">Gallery</span>
          </h2>
          <p className="max-w-2xl mx-auto text-flora-cream/50 font-elegant text-lg">
            A glimpse into the magical transformations we create every day.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-elegant tracking-wider transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-flora-gold text-flora-black"
                  : "glass-card text-flora-cream/60 hover:text-flora-gold hover:border-flora-gold/30"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => setSelectedImage(item)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-flora-black/90 via-flora-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <span className="text-xs tracking-[0.2em] text-flora-gold uppercase mb-2">
                  {item.category}
                </span>
                <h3 className="font-display text-xl text-flora-cream mb-1">{item.title}</h3>
                <p className="text-sm text-flora-cream/60 font-elegant">{item.description}</p>
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-flora-gold/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                <ZoomIn size={18} className="text-flora-gold" />
              </div>

              {/* Border Glow */}
              <div className="absolute inset-0 rounded-2xl border border-flora-gold/0 group-hover:border-flora-gold/30 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-flora-black/95 backdrop-blur-xl flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full glass-card flex items-center justify-center text-flora-cream hover:text-flora-gold transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={24} />
          </button>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full rounded-2xl"
            />
            <div className="mt-6 text-center">
              <span className="text-sm tracking-[0.2em] text-flora-gold uppercase">
                {selectedImage.category}
              </span>
              <h3 className="font-display text-2xl text-flora-cream mt-2">
                {selectedImage.title}
              </h3>
              <p className="text-flora-cream/50 font-elegant mt-2">
                {selectedImage.description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
