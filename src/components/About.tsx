"use client";

import { motion } from "framer-motion";
import { Code2, BarChart3, Brain, Target } from "lucide-react";

export default function About() {
  const pillars = [
    {
      icon: <Target className="text-primary" size={24} />,
      title: "Product Strategy",
      description: "Translating business goals into user-centric product roadmaps.",
    },
    {
      icon: <Brain className="text-blue-500" size={24} />,
      title: "AI Systems",
      description: "Designing intelligent features powered by LLMs and ML models.",
    },
    {
      icon: <BarChart3 className="text-green-500" size={24} />,
      title: "Data Analytics",
      description: "Making data-driven decisions through rigorous A/B testing.",
    },
    {
      icon: <Code2 className="text-purple-500" size={24} />,
      title: "Technical Foundation",
      description: "CS background enabling seamless collaboration with engineering.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <div className="w-full md:w-1/2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 text-foreground"
            >
              About Me
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-4 text-muted-foreground text-lg"
            >
              <p>
                I am a technical product manager with a strong foundation in Computer Science and Data Science. My passion lies at the intersection of artificial intelligence and user experience.
              </p>
              <p>
                Having built systems ranging from RAG architectures to complex web applications, I bring a unique perspective to product management. I understand the technical constraints while ruthlessly prioritizing the user&apos;s needs.
              </p>
            </motion.div>
          </div>

          <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-2xl hover:-translate-y-1 transition-transform"
              >
                <div className="bg-background w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  {pillar.icon}
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">{pillar.title}</h3>
                <p className="text-sm text-muted-foreground">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
