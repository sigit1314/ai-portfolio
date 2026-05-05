"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "50+", label: "Projects Completed" },
  { value: "30+", label: "Happy Clients" },
  { value: "99%", label: "Success Rate" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Passionate about leveraging AI to solve real-world problems
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left - AI Brain Visual */}
            <div className="relative">
              <div className="w-full aspect-square max-w-md mx-auto relative">
                {/* Orbiting rings */}
                <div className="absolute inset-0 rounded-full border border-indigo-500/20 animate-spin" style={{ animationDuration: "20s" }} />
                <div className="absolute inset-4 rounded-full border border-purple-500/20 animate-spin" style={{ animationDuration: "15s", animationDirection: "reverse" }} />
                <div className="absolute inset-8 rounded-full border border-pink-500/20 animate-spin" style={{ animationDuration: "10s" }} />

                {/* Center brain icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
                    <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                    </svg>
                  </div>
                </div>

                {/* Floating nodes */}
                {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                  <div
                    key={i}
                    className="absolute w-4 h-4 rounded-full bg-indigo-400/60 animate-float"
                    style={{
                      top: `${50 + 40 * Math.sin((deg * Math.PI) / 180)}%`,
                      left: `${50 + 40 * Math.cos((deg * Math.PI) / 180)}%`,
                      animationDelay: `${i * 0.5}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Right - Text */}
            <div>
              <h3 className="text-2xl font-bold mb-4">
                Crafting AI-Powered Solutions
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                I&apos;m a full-stack developer with deep expertise in artificial intelligence,
                web automation, and building scalable systems. I specialize in creating
                intelligent tools that automate complex workflows, bypass limitations,
                and deliver results at scale.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed">
                From building AI agents that orchestrate multiple sub-processes to
                developing sophisticated web scrapers that handle any challenge,
                I bring a unique blend of creativity and technical precision to every project.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    className="glass-card p-4 text-center"
                  >
                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
