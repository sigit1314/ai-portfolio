"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "AI Agent Orchestrator",
    description: "Multi-agent system that coordinates 8+ AI sub-agents for complex task automation. Handles parallel workstreams with intelligent routing.",
    tags: ["Python", "LLM", "Multi-Agent", "Automation"],
    gradient: "from-indigo-500 to-blue-600",
    icon: "🤖",
  },
  {
    title: "Smart Web Scraper",
    description: "Enterprise-grade scraping platform with anti-detection, CAPTCHA bypass, and rotating proxies. Handles millions of requests daily.",
    tags: ["Node.js", "Puppeteer", "Anti-Detection", "CAPTCHA"],
    gradient: "from-purple-500 to-pink-600",
    icon: "🕷️",
  },
  {
    title: "Neural Dashboard",
    description: "Real-time analytics dashboard with 3D data visualization, AI-powered insights, and predictive modeling for business intelligence.",
    tags: ["Next.js", "Three.js", "TensorFlow", "D3.js"],
    gradient: "from-cyan-500 to-teal-600",
    icon: "📊",
  },
  {
    title: "Crypto Trading Bot",
    description: "Automated trading system using ML models for market prediction. Features risk management, backtesting, and multi-exchange support.",
    tags: ["Python", "ML", "WebSocket", "Trading"],
    gradient: "from-orange-500 to-red-600",
    icon: "📈",
  },
  {
    title: "Voice AI Assistant",
    description: "Custom voice-enabled AI assistant with natural language understanding, task execution, and multi-platform integration.",
    tags: ["Whisper", "TTS", "NLU", "API"],
    gradient: "from-green-500 to-emerald-600",
    icon: "🎙️",
  },
  {
    title: "Automated CI/CD Pipeline",
    description: "Self-healing deployment system with AI-powered error detection, automatic rollbacks, and intelligent scaling decisions.",
    tags: ["Docker", "GitHub Actions", "Kubernetes", "AI"],
    gradient: "from-yellow-500 to-amber-600",
    icon: "🚀",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              A selection of AI-powered solutions I&apos;ve built
            </p>
          </div>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-card p-6 group cursor-pointer"
              >
                {/* Icon with gradient bg */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                  {project.icon}
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="text-xs px-2 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover arrow */}
                <div className="mt-4 flex items-center gap-2 text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm">View Details</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
