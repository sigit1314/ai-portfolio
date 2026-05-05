"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  {
    category: "AI & Machine Learning",
    icon: "🧠",
    items: [
      { name: "LLM Integration", level: 95 },
      { name: "AI Agents & Orchestration", level: 90 },
      { name: "NLP & Text Processing", level: 85 },
      { name: "Computer Vision", level: 80 },
    ],
  },
  {
    category: "Web Development",
    icon: "🌐",
    items: [
      { name: "Next.js / React", level: 95 },
      { name: "Node.js / Express", level: 90 },
      { name: "TypeScript", level: 90 },
      { name: "Three.js / WebGL", level: 80 },
    ],
  },
  {
    category: "Automation & Scraping",
    icon: "🤖",
    items: [
      { name: "Web Scraping", level: 98 },
      { name: "CAPTCHA Bypass", level: 95 },
      { name: "Browser Automation", level: 95 },
      { name: "API Integration", level: 90 },
    ],
  },
  {
    category: "DevOps & Infrastructure",
    icon: "⚙️",
    items: [
      { name: "Docker & Containers", level: 90 },
      { name: "Linux / VPS", level: 95 },
      { name: "CI/CD Pipelines", level: 85 },
      { name: "Database Design", level: 85 },
    ],
  },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm text-gray-300">{name}</span>
        <span className="text-sm text-indigo-400">{level}%</span>
      </div>
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              A comprehensive toolkit for building intelligent systems
            </p>
          </div>

          {/* Skills grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((category, catIdx) => (
              <motion.div
                key={catIdx}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: catIdx * 0.15 }}
                className="glass-card p-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="text-lg font-semibold">{category.category}</h3>
                </div>
                {category.items.map((skill, skillIdx) => (
                  <SkillBar
                    key={skillIdx}
                    name={skill.name}
                    level={skill.level}
                    delay={catIdx * 0.15 + skillIdx * 0.1}
                  />
                ))}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
