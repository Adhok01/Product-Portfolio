"use client";

import { motion } from "framer-motion";

const skills = [
  "Product Management", "SQL", "Python", "Machine Learning", 
  "UI/UX", "Analytics", "Figma", "A/B Testing", 
  "Data Visualization", "AI Tools", "System Design",
  "Agile", "Jira", "Mixpanel", "Generative AI"
];

export default function Skills() {
  // Duplicate array for seamless marquee loop
  const duplicatedSkills = [...skills, ...skills, ...skills];

  return (
    <section id="skills" className="py-20 overflow-hidden bg-muted/20">
      <div className="container mx-auto px-6 max-w-6xl mb-10 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-foreground">Core Competencies</h2>
      </div>

      <div className="relative flex overflow-x-hidden w-full group">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

        <motion.div
          className="flex whitespace-nowrap gap-4 py-2"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{
            ease: "linear",
            duration: 20,
            repeat: Infinity,
          }}
        >
          {duplicatedSkills.map((skill, index) => (
            <div
              key={index}
              className="px-6 py-3 glass rounded-full font-medium text-sm border border-border shadow-sm flex-shrink-0 hover:bg-muted transition-colors cursor-default"
            >
              {skill}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
