"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const allProjects = [
  {
    id: 1,
    title: "AI Meeting Summarizer",
    description: "A tool that transcribes and summarizes product meetings, extracting action items and decisions automatically.",
    tech: ["Next.js", "OpenAI Whisper", "GPT-4", "Tailwind"],
    category: "AI",
    github: "#",
    live: "#",
  },
  {
    id: 2,
    title: "Product Analytics Dashboard",
    description: "Internal dashboard for tracking KPI metrics, user retention, and feature engagement.",
    tech: ["React", "Tremor", "Supabase", "SQL"],
    category: "Data Science",
    github: "#",
    live: "#",
  },
  {
    id: 3,
    title: "SaaS Pricing Optimizer",
    description: "A/B testing platform specifically designed for pricing pages with statistical significance calculators.",
    tech: ["Vue.js", "Python", "FastAPI"],
    category: "Product",
    github: "#",
    live: "#",
  },
  {
    id: 4,
    title: "DevRel Community Portal",
    description: "Web application for managing developer community contributions and leaderboards.",
    tech: ["Next.js", "Prisma", "Tailwind"],
    category: "Web Apps",
    github: "#",
    live: "#",
  },
];

const categories = ["All", "AI", "Product", "Data Science", "Web Apps"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = allProjects.filter(project => 
    activeCategory === "All" || project.category === activeCategory
  );

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-foreground"
          >
            Other Projects
          </motion.h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-foreground text-background shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="glass rounded-2xl p-6 border border-border/50 hover:border-border transition-colors flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-extrabold text-foreground">{project.title}</h3>
                  <div className="flex gap-2 text-muted-foreground">
                    <a href={project.github} className="hover:text-foreground transition-colors"><FaGithub size={20} /></a>
                    <a href={project.live} className="hover:text-foreground transition-colors"><ExternalLink size={20} /></a>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 bg-muted/50 rounded text-muted-foreground border border-border/50">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
