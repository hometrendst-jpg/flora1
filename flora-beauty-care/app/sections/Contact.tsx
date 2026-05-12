"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Instagram,
  Send,
  Mail,
  CheckCircle,
} from "lucide-react";

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-flora-black via-flora-black-soft to-flora-black" />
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
            Get In Touch
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-flora-cream mb-6">
            Book Your <span className="text-gradient-gold">Appointment</span>
          </h2>
          <p className="max-w-2xl mx-auto text-flora-cream/50 font-elegant text-lg">
            Ready to transform? Reach out to us and let's create something beautiful together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-8">
              {/* Phone */}
              <div className="glass-card rounded-2xl p-6 flex items-start gap-5 group hover:border-flora-gold/30 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-flora-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-flora-gold/20 transition-colors">
                  <Phone size={24} className="text-flora-gold" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-flora-cream mb-1">Phone</h3>
                  <a
                    href="tel:+917826003056"
                    className="text-flora-cream/60 font-elegant hover:text-flora-gold transition-colors"
                  >
                    +91 78260 03056
                  </a>
                </div>
              </div>

              {/* Instagram */}
              <div className="glass-card rounded-2xl p-6 flex items-start gap-5 group hover:border-flora-gold/30 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-flora-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-flora-gold/20 transition-colors">
                  <Instagram size={24} className="text-flora-gold" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-flora-cream mb-1">Instagram</h3>
                  <a
                    href="https://www.instagram.com/flora_beauty_care05"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-flora-cream/60 font-elegant hover:text-flora-gold transition-colors"
                  >
                    @flora_beauty_care05
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="glass-card rounded-2xl p-6 flex items-start gap-5 group hover:border-flora-gold/30 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-flora-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-flora-gold/20 transition-colors">
                  <MapPin size={24} className="text-flora-gold" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-flora-cream mb-1">Location</h3>
                  <p className="text-flora-cream/60 font-elegant">
                    Visit us for a consultation and experience luxury beauty services.
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="glass-card rounded-2xl p-6 flex items-start gap-5 group hover:border-flora-gold/30 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-flora-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-flora-gold/20 transition-colors">
                  <Clock size={24} className="text-flora-gold" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-flora-cream mb-1">Working Hours</h3>
                  <div className="text-flora-cream/60 font-elegant space-y-1">
                    <p>Mon - Sat: 10:00 AM - 8:00 PM</p>
                    <p>Sunday: 11:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="glass-card rounded-2xl p-8 lg:p-10">
              <h3 className="font-display text-2xl text-flora-cream mb-2">
                Book an Appointment
              </h3>
              <p className="text-flora-cream/50 font-elegant mb-8">
                Fill in your details and we'll get back to you shortly.
              </p>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle size={64} className="text-flora-gold mb-4" />
                  <h4 className="font-display text-2xl text-flora-cream mb-2">
                    Thank You!
                  </h4>
                  <p className="text-flora-cream/60 font-elegant">
                    We've received your request. We'll contact you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-elegant text-flora-cream/60 mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-flora-black/50 border border-flora-gold/20 rounded-lg text-flora-cream font-elegant focus:outline-none focus:border-flora-gold/50 transition-colors placeholder:text-flora-cream/20"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-elegant text-flora-cream/60 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-flora-black/50 border border-flora-gold/20 rounded-lg text-flora-cream font-elegant focus:outline-none focus:border-flora-gold/50 transition-colors placeholder:text-flora-cream/20"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-elegant text-flora-cream/60 mb-2">
                        Service
                      </label>
                      <select
                        name="service"
                        value={formState.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-flora-black/50 border border-flora-gold/20 rounded-lg text-flora-cream font-elegant focus:outline-none focus:border-flora-gold/50 transition-colors appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-flora-black">Select a service</option>
                        <option value="bridal" className="bg-flora-black">Bridal Makeup</option>
                        <option value="party" className="bg-flora-black">Party Makeup</option>
                        <option value="hair" className="bg-flora-black">Hair Styling</option>
                        <option value="skincare" className="bg-flora-black">Skincare</option>
                        <option value="spa" className="bg-flora-black">Spa & Wellness</option>
                        <option value="nails" className="bg-flora-black">Nail Art</option>
                        <option value="mehndi" className="bg-flora-black">Mehndi Design</option>
                        <option value="waxing" className="bg-flora-black">Threading & Waxing</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-elegant text-flora-cream/60 mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formState.date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-flora-black/50 border border-flora-gold/20 rounded-lg text-flora-cream font-elegant focus:outline-none focus:border-flora-gold/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-elegant text-flora-cream/60 mb-2">
                      Message (Optional)
                    </label>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-flora-black/50 border border-flora-gold/20 rounded-lg text-flora-cream font-elegant focus:outline-none focus:border-flora-gold/50 transition-colors resize-none placeholder:text-flora-cream/20"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-luxury text-flora-black font-semibold rounded-lg flex items-center justify-center gap-2 py-4"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Send size={18} />
                      Book Appointment
                    </span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
