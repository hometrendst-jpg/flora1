"use client";

import Navigation from "./components/Navigation";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import BeforeAfter from "./sections/BeforeAfter";
import Gallery from "./sections/Gallery";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import { useLenis } from "./hooks/useLenis";

export default function Home() {
  useLenis();

  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <BeforeAfter />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
