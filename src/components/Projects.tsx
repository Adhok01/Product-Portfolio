"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

const allProjects = [
  {
    id: 1,
    slug: "ai-chatbot",
    title: "AI ChatBot (LLM Powered)",
    description: "An advanced chatbot powered by Large Language Models, designed for interactive and intelligent conversations.",
    tech: ["HTML", "JavaScript", "OpenAI", "CSS"],
    category: "AI",
    github: "https://github.com/Adhok01/AI-ChatBot-LLM-Powered-",
    live: "https://github.com/Adhok01/AI-ChatBot-LLM-Powered-",
  },
  {
    id: 2,
    slug: "phishing-detection",
    title: "Phishing Domain Detection",
    description: "Machine learning based approach to detect and classify phishing domains using Python algorithms.",
    tech: ["Python", "Machine Learning", "Data Science", "HTML"],
    category: "Data Science",
    github: "https://github.com/Adhok01/phishing_domain_detection",
    live: "https://github.com/Adhok01/phishing_domain_detection",
  },
  {
    id: 3,
    slug: "burger-king-clone",
    title: "Burger King Website Clone",
    description: "A high-fidelity clone of the Burger King website, focusing on responsive design and modern UI/UX.",
    tech: ["TypeScript", "Next.js", "React", "Tailwind"],
    category: "Web Apps",
    github: "https://github.com/Adhok01/Burger-King-Website-",
    live: "https://github.com/Adhok01/Burger-King-Website-",
  },
  {
    id: 4,
    slug: "product-portfolio",
    title: "Modern Product Portfolio",
    description: "A premium, SaaS-inspired product portfolio built with Next.js and Framer Motion.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    category: "Web Apps",
    github: "https://github.com/Adhok01/Product-Portfolio",
    live: "https://github.com/Adhok01/Product-Portfolio",
  },
  {
    id: 5,
    slug: "portfolio-v1",
    title: "Personal Portfolio v1",
    description: "A clean and professional personal portfolio showcasing projects and skills.",
    tech: ["JavaScript", "HTML", "CSS", "React"],
    category: "Web Apps",
    github: "https://github.com/Adhok01/Portfolio",
    live: "https://github.com/Adhok01/Portfolio",
  },
  {
    id: 6,
    slug: "legacy-portfolio",
    title: "Legacy Portfolio",
    description: "An earlier iteration of my personal portfolio, focusing on foundational web development techniques.",
    tech: ["JavaScript", "React", "Tailwind"],
    category: "Web Apps",
    github: "https://github.com/Adhok01/my-portfolio",
    live: "https://github.com/Adhok01/my-portfolio",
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
            AI Products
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
                  <h3 className="text-xl font-extrabold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2 text-muted-foreground">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors"><FaGithub size={20} /></a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors"><ExternalLink size={20} /></a>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 2).map((t) => (
                      <span key={t} className="text-[10px] px-2 py-0.5 bg-muted/50 rounded text-muted-foreground border border-border/50">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link 
                    href={`/ai-products/${project.slug}`}
                    className="flex items-center gap-1 text-xs font-bold text-primary hover:gap-2 transition-all"
                  >
                    View Details <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
