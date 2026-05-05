"use client";

import dynamic from "next/dynamic";
import Navigation from "@/components/ui/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

const ParticleField = dynamic(() => import("@/components/3d/ParticleField"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="relative">
      {/* 3D Background */}
      <div className="fixed inset-0 z-0">
        <ParticleField />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
